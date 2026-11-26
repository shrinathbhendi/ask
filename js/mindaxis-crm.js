/**
 * Central MindAxis CRM API Configuration & Client
 * Integrates website enquiries, WhatsApp enquiries, and interaction tracking
 * with the MindAxis ASP.NET Core CRM backend.
 */
(function (global) {
    'use strict';

    const MINDAXIS_CONFIG = {
        baseUrl: 'https://api.mindaxissoftware.com/api',
        companyCode: 'CMP#130',
        timeoutMs: 15000,
        maxMessageLength: 2000,
        businessWhatsAppNumber: '919960000228',
        endpoints: {
            websiteEnquiries: '/website-enquiries',
            whatsappEnquiries: '/whatsapp-enquiries',
            websiteInteractions: '/website-interactions'
        }
    };

    const _lastInteractionAt = Object.create(null);

    /**
     * Constructs a full endpoint URL without duplicating '/api'.
     * @param {string} endpoint
     * @returns {string}
     */
    function buildUrl(endpoint) {
        const base = MINDAXIS_CONFIG.baseUrl.replace(/\/+$/, '');
        const cleanEndpoint = String(endpoint || '').replace(/^\/+/, '');
        const normalized = cleanEndpoint.replace(/^api\//i, '');
        return `${base}/${normalized}`;
    }

    /**
     * Formats an individual field value into a readable string.
     * Preserves numeric 0 and converts arrays/booleans cleanly.
     * @param {*} value
     * @returns {string}
     */
    function formatFieldValue(value) {
        if (value === null || value === undefined) return '';
        if (typeof value === 'boolean') return value ? 'Yes' : 'No';
        if (typeof value === 'number') return Number.isNaN(value) ? '' : String(value);
        if (Array.isArray(value)) {
            return value
                .map((item) => formatFieldValue(item))
                .filter((item) => item !== '')
                .join(', ');
        }
        return String(value).trim();
    }

    /**
     * Builds a readable message string combining the customer's primary message
     * and any additional form fields as "Label: Value" lines.
     * @param {string} baseMessage
     * @param {Array<{label: string, value: *}>} extraFields
     * @param {string} [fallbackDescription]
     * @returns {{ message: string, exceedsLimit: boolean }}
     */
    function buildEnquiryMessage(baseMessage, extraFields, fallbackDescription) {
        const lines = [];
        const trimmedBase = typeof baseMessage === 'string' ? baseMessage.trim() : '';

        if (trimmedBase) {
            lines.push(`Message: ${trimmedBase}`);
        }

        if (Array.isArray(extraFields)) {
            extraFields.forEach((field) => {
                if (!field || !field.label) return;
                const label = String(field.label).trim();
                const formatted = formatFieldValue(field.value);
                if (label && formatted !== '') {
                    lines.push(`${label}: ${formatted}`);
                }
            });
        }

        if (lines.length === 0 && fallbackDescription) {
            lines.push(String(fallbackDescription).trim());
        }

        const finalMessage = lines.join('\n');
        return {
            message: finalMessage,
            exceedsLimit: finalMessage.length > MINDAXIS_CONFIG.maxMessageLength
        };
    }

    /**
     * Performs a JSON POST request with timeout and structured error handling.
     * @param {string} endpoint
     * @param {object} payload
     * @param {{ keepalive?: boolean, timeoutMs?: number }} [options]
     * @returns {Promise<any>}
     */
    async function postJson(endpoint, payload, options = {}) {
        const url = buildUrl(endpoint);
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timeoutMs = options.timeoutMs || MINDAXIS_CONFIG.timeoutMs;
        let timeoutId = null;

        if (controller) {
            timeoutId = setTimeout(() => controller.abort(), timeoutMs);
        }

        try {
            const fetchOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload),
                keepalive: Boolean(options.keepalive)
            };
            if (controller) {
                fetchOptions.signal = controller.signal;
            }

            const response = await fetch(url, fetchOptions);
            const contentType = response.headers.get('content-type') || '';
            let responseData = null;

            if (contentType.includes('application/json')) {
                responseData = await response.json().catch(() => null);
            } else {
                const text = await response.text().catch(() => '');
                responseData = text ? { message: text } : null;
            }

            if (!response.ok) {
                const errMsg =
                    (responseData && (responseData.message || responseData.title || responseData.error)) ||
                    `Request failed with status ${response.status}`;
                const error = new Error(errMsg);
                error.status = response.status;
                error.data = responseData;
                throw error;
            }

            return responseData || { success: true };
        } catch (err) {
            if (err && err.name === 'AbortError') {
                const timeoutErr = new Error('Request timed out. Please try again.');
                timeoutErr.isTimeout = true;
                throw timeoutErr;
            }
            throw err;
        } finally {
            if (timeoutId) clearTimeout(timeoutId);
        }
    }

    /**
     * Submits a website contact/enquiry form to MindAxis CRM.
     * Strictly maps only to WebsiteEnquiryCreateDto properties:
     * companyCode, name, phoneNumber, email, message.
     */
    async function submitWebsiteEnquiry({ name, phoneNumber, email, message, extraFields, fallbackDescription }) {
        const built = buildEnquiryMessage(message, extraFields, fallbackDescription);
        if (built.exceedsLimit) {
            throw new Error(`Your message exceeds the maximum allowed length of ${MINDAXIS_CONFIG.maxMessageLength} characters. Please shorten your message.`);
        }
        if (!built.message) {
            throw new Error('Please enter your enquiry message.');
        }

        const payload = {
            companyCode: MINDAXIS_CONFIG.companyCode,
            name: String(name || '').trim(),
            phoneNumber: String(phoneNumber || '').trim(),
            email: email ? String(email).trim() : null,
            message: built.message
        };

        return postJson(MINDAXIS_CONFIG.endpoints.websiteEnquiries, payload);
    }

    /**
     * Submits a WhatsApp enquiry to MindAxis CRM.
     * Strictly maps only to WhatsAppEnquiryCreateDto properties:
     * companyCode, name, phoneNumber, service.
     */
    async function submitWhatsAppEnquiry({ name, phoneNumber, service }) {
        const payload = {
            companyCode: MINDAXIS_CONFIG.companyCode,
            name: String(name || '').trim(),
            phoneNumber: String(phoneNumber || '').trim(),
            service: String(service || '').trim()
        };

        return postJson(MINDAXIS_CONFIG.endpoints.whatsappEnquiries, payload);
    }

    /**
     * Tracks a supported website interaction (WhatsAppClick, CallClick, EmailClick).
     * Deduplicates rapid duplicate clicks within 600ms and uses keepalive so
     * navigation/tel/mailto links are never blocked or delayed.
     */
    function trackInteraction(interactionType) {
        if (!interactionType) return Promise.resolve(null);

        const now = Date.now();
        const last = _lastInteractionAt[interactionType] || 0;
        if (now - last < 600) {
            return Promise.resolve(null);
        }
        _lastInteractionAt[interactionType] = now;

        const payload = {
            companyCode: MINDAXIS_CONFIG.companyCode,
            interactionType: String(interactionType).trim()
        };

        return postJson(MINDAXIS_CONFIG.endpoints.websiteInteractions, payload, { keepalive: true })
            .catch(() => null);
    }

    global.MINDAXIS_CONFIG = MINDAXIS_CONFIG;
    global.MindAxisCRM = {
        config: MINDAXIS_CONFIG,
        buildUrl,
        buildEnquiryMessage,
        submitWebsiteEnquiry,
        submitWhatsAppEnquiry,
        trackInteraction
    };
})(window);

