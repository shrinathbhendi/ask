;/**
 * ASK ELEVATORS - MAIN JS
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. SCROLL REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Automatically add reveal class to all sections for animation
    document.querySelectorAll('section').forEach(sec => {
        if (sec.classList.contains('products-section') ||
            sec.classList.contains('product-details-section') ||
            sec.classList.contains('products')) {
            sec.classList.add('active');
            return;
        }
        if (!sec.classList.contains('reveal')) {
            sec.classList.add('reveal');
            revealOnScroll.observe(sec);
        }
    });

    // --- 3. MOBILE MENU TOGGLE (RIGHT SIDE DRAWER) ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navBtn = document.querySelector('.navbar .btn');

    if (mobileToggle && navMenu) {
        // Create backdrop overlay if it doesn't exist
        let overlay = document.querySelector('.mobile-menu-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'mobile-menu-overlay';
            document.body.appendChild(overlay);
        }

        // Inject drawer close button if not present
        if (!navMenu.querySelector('.drawer-close-btn')) {
            const drawerHeader = document.createElement('div');
            drawerHeader.className = 'drawer-header';
            drawerHeader.innerHTML = `
                <span class="drawer-title">Menu</span>
                <button class="drawer-close-btn" aria-label="Close menu">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            navMenu.insertBefore(drawerHeader, navMenu.firstChild);

            const closeBtn = drawerHeader.querySelector('.drawer-close-btn');
            closeBtn.addEventListener('click', closeMobileMenu);
        }

        function openMobileMenu() {
            mobileToggle.classList.add('active');
            navMenu.classList.add('active');
            if (overlay) overlay.classList.add('active');
            document.body.classList.add('mobile-drawer-open');
        }

        function closeMobileMenu() {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            document.body.classList.remove('mobile-drawer-open');
        }

        mobileToggle.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        if (overlay) {
            overlay.addEventListener('click', closeMobileMenu);
        }

        // Close menu when clicking regular nav links (allow dropdown toggle on mobile)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.classList.contains('nav-dropdown-toggle') && window.innerWidth <= 991) {
                    e.preventDefault();
                    link.closest('.nav-item-dropdown').classList.toggle('mobile-open');
                    return;
                }
                closeMobileMenu();
            });
        });
    }

    // --- 3.1 NAVBAR DROPDOWN INTERACTIONS (DESKTOP & MOBILE) ---
    const dropdownContainers = document.querySelectorAll('.nav-item-dropdown');
    dropdownContainers.forEach(container => {
        // When mouse leaves dropdown container, blur any active element so it never stays open
        container.addEventListener('mouseleave', () => {
            if (document.activeElement && container.contains(document.activeElement)) {
                document.activeElement.blur();
            }
        });
    });

    // Close and immediately hide dropdown when clicking any item inside it
    document.querySelectorAll('.nav-dropdown-menu a').forEach(dropLink => {
        dropLink.addEventListener('click', () => {
            dropLink.blur();
            if (document.activeElement) document.activeElement.blur();

            const menu = dropLink.closest('.nav-dropdown-menu');
            const parentDropdown = dropLink.closest('.nav-item-dropdown');
            if (menu) {
                menu.classList.add('dropdown-force-hide');
                setTimeout(() => {
                    menu.classList.remove('dropdown-force-hide');
                }, 350);
            }
            if (parentDropdown) {
                parentDropdown.classList.remove('mobile-open');
            }
        });
    });

    // Close any focused nav link if clicking anywhere outside the navbar dropdown
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item-dropdown')) {
            if (document.activeElement && document.activeElement.closest('.nav-item-dropdown')) {
                document.activeElement.blur();
            }
        }
    });

    // --- 4. FORM VALIDATION & POPUP ---
    const enquiryForm = document.getElementById('enquiry-form');

    function closeSuccessPopup() {
        const popup = document.getElementById('submitSuccessPopup');
        if (popup) {
            popup.classList.remove('active');
            popup.setAttribute('aria-hidden', 'true');
        }
    }

    function showSuccessPopup() {
        let popup = document.getElementById('submitSuccessPopup');
        if (!popup) {
            popup = document.createElement('div');
            popup.className = 'submit-success-popup-backdrop';
            popup.id = 'submitSuccessPopup';
            popup.setAttribute('role', 'dialog');
            popup.setAttribute('aria-modal', 'true');
            popup.setAttribute('aria-labelledby', 'submitSuccessTitle');
            popup.innerHTML = `
                <div class="submit-success-popup-box">
                    <button type="button" class="submit-popup-close-btn" id="submitPopupCloseBtn" aria-label="Close popup">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                    <div class="submit-popup-icon-wrap">
                        <div class="submit-popup-icon-circle">
                            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                    </div>
                    <h3 class="submit-popup-title" id="submitSuccessTitle">Submit successfully</h3>
                    <p class="submit-popup-desc">Thank you! Your message has been sent successfully. Our team will contact you shortly.</p>
                    <button type="button" class="submit-popup-ok-btn" id="submitPopupOkBtn">OK</button>
                </div>
            `;
            document.body.appendChild(popup);
        }

        popup.classList.add('active');
        popup.setAttribute('aria-hidden', 'false');

        // Bind events if not already bound
        const closeBtn = popup.querySelector('#submitPopupCloseBtn');
        const okBtn = popup.querySelector('#submitPopupOkBtn');
        if (closeBtn && !closeBtn.dataset.bound) {
            closeBtn.dataset.bound = 'true';
            closeBtn.addEventListener('click', closeSuccessPopup);
        }
        if (okBtn && !okBtn.dataset.bound) {
            okBtn.dataset.bound = 'true';
            okBtn.addEventListener('click', closeSuccessPopup);
        }
        if (!popup.dataset.bound) {
            popup.dataset.bound = 'true';
            popup.addEventListener('click', (e) => {
                if (e.target === popup) closeSuccessPopup();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && popup.classList.contains('active')) {
                    closeSuccessPopup();
                }
            });
        }

        // Auto close after 5 seconds
        setTimeout(() => {
            if (popup.classList.contains('active')) {
                closeSuccessPopup();
            }
        }, 5000);
    }

    if (enquiryForm) {
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const emailInput = document.getElementById('email');
        const reqSelect = document.getElementById('requirement');
        const msgTextarea = document.getElementById('message');

        const nameError = document.getElementById('nameError');
        const phoneError = document.getElementById('phoneError');
        const emailError = document.getElementById('emailError');
        const reqError = document.getElementById('requirementError');
        const msgError = document.getElementById('messageError');

        function setFieldError(input, errorEl, message) {
            if (!input) return;
            input.classList.add('input-error');
            if (errorEl) {
                const textSpan = errorEl.querySelector('.error-text') || errorEl;
                if (message) textSpan.textContent = message;
                errorEl.classList.add('visible');
            }
        }

        function clearFieldError(input, errorEl) {
            if (!input) return;
            input.classList.remove('input-error', 'input-shake');
            if (errorEl) {
                errorEl.classList.remove('visible');
            }
        }

        function shakeField(input) {
            if (!input) return;
            input.classList.remove('input-shake');
            void input.offsetWidth; // trigger reflow
            input.classList.add('input-shake');
        }

        function validateName(isLive = false) {
            if (!nameInput) return true;
            const rawVal = nameInput.value;
            const trimmed = rawVal.trim();

            if (!trimmed) {
                if (!isLive) {
                    setFieldError(nameInput, nameError, 'Please enter your Full Name.');
                    shakeField(nameInput);
                    return false;
                }
                clearFieldError(nameInput, nameError);
                return false;
            }

            // Strictly check for letters and spaces only: reject numbers or special characters
            const hasNumbers = /[0-9]/.test(rawVal);
            const hasSpecialChars = /[^A-Za-z\s'.-]/.test(rawVal);

            if (hasNumbers || hasSpecialChars) {
                let msg = 'Please enter letters only. Numbers and special characters are not allowed.';
                if (hasNumbers && !hasSpecialChars) {
                    msg = 'Numbers are not allowed in Full Name. Please use letters only.';
                } else if (hasSpecialChars && !hasNumbers) {
                    msg = 'Special characters are not allowed in Full Name. Please use letters only.';
                }
                setFieldError(nameInput, nameError, msg);
                shakeField(nameInput);
                return false;
            }

            if (trimmed.length < 2) {
                if (!isLive) {
                    setFieldError(nameInput, nameError, 'Name must be at least 2 characters.');
                    shakeField(nameInput);
                    return false;
                }
                return false;
            }

            clearFieldError(nameInput, nameError);
            return true;
        }

        function validatePhone(isLive = false) {
            if (!phoneInput) return true;
            const rawVal = phoneInput.value;
            const digitsOnly = rawVal.replace(/\D/g, '').slice(0, 10);

            // If raw input contained non-digits (words, letters, symbols)
            if (/\D/.test(rawVal)) {
                phoneInput.value = digitsOnly;
                setFieldError(phoneInput, phoneError, 'Words and symbols are not allowed. Please enter 10 numbers only.');
                shakeField(phoneInput);
                return false;
            }

            if (!digitsOnly) {
                if (!isLive) {
                    setFieldError(phoneInput, phoneError, 'Please enter your 10-digit phone number.');
                    shakeField(phoneInput);
                    return false;
                }
                clearFieldError(phoneInput, phoneError);
                return false;
            }

            if (digitsOnly.length !== 10) {
                if (!isLive) {
                    setFieldError(phoneInput, phoneError, 'Phone number must be exactly 10 digits.');
                    shakeField(phoneInput);
                    return false;
                }
                return false;
            }

            clearFieldError(phoneInput, phoneError);
            return true;
        }

        function validateEmail(isLive = false) {
            if (!emailInput) return true;
            const val = emailInput.value.trim();
            if (!val) {
                if (!isLive) {
                    setFieldError(emailInput, emailError, 'Please enter your Email Address.');
                    shakeField(emailInput);
                    return false;
                }
                clearFieldError(emailInput, emailError);
                return false;
            }

            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailRegex.test(val)) {
                if (!isLive) {
                    let msg = 'Please enter a valid email address (e.g. name@example.com).';
                    if (!val.includes('@')) {
                        msg = 'Email must contain an "@" symbol (e.g. name@gmail.com).';
                    } else if (!val.includes('.') || val.endsWith('.')) {
                        msg = 'Email must contain a valid domain (e.g. name@gmail.com).';
                    }
                    setFieldError(emailInput, emailError, msg);
                    shakeField(emailInput);
                    return false;
                }
                return false;
            }

            clearFieldError(emailInput, emailError);
            return true;
        }

        function validateRequirement(isLive = false) {
            if (!reqSelect) return true;
            if (!reqSelect.value) {
                if (!isLive) {
                    setFieldError(reqSelect, reqError, 'Please select a requirement or service.');
                    shakeField(reqSelect);
                    return false;
                }
                return false;
            }
            clearFieldError(reqSelect, reqError);
            return true;
        }

        function validateMessage(isLive = false) {
            if (!msgTextarea) return true;
            if (!msgTextarea.value.trim()) {
                if (!isLive) {
                    setFieldError(msgTextarea, msgError, 'Please describe your requirement in the message.');
                    shakeField(msgTextarea);
                    return false;
                }
                clearFieldError(msgTextarea, msgError);
                return false;
            }
            clearFieldError(msgTextarea, msgError);
            return true;
        }

        // Live input & paste listeners for immediate feedback
        if (nameInput) {
            nameInput.addEventListener('input', () => validateName(true));
            nameInput.addEventListener('paste', () => setTimeout(() => validateName(true), 15));
            nameInput.addEventListener('blur', () => {
                if (nameInput.value.trim()) validateName(false);
            });
        }

        if (phoneInput) {
            phoneInput.addEventListener('input', () => {
                const raw = phoneInput.value;
                const digits = raw.replace(/\D/g, '').slice(0, 10);
                if (raw !== digits) {
                    phoneInput.value = digits;
                    setFieldError(phoneInput, phoneError, 'Words and symbols are not allowed. Please enter 10 numbers only.');
                    shakeField(phoneInput);
                    return;
                }
                if (digits.length === 10) {
                    clearFieldError(phoneInput, phoneError);
                } else if (phoneError && phoneError.classList.contains('visible')) {
                    setFieldError(phoneInput, phoneError, `Phone number must be exactly 10 digits (${digits.length}/10 entered).`);
                }
            });

            phoneInput.addEventListener('paste', () => {
                setTimeout(() => {
                    const raw = phoneInput.value;
                    const digits = raw.replace(/\D/g, '').slice(0, 10);
                    if (raw !== digits) {
                        phoneInput.value = digits;
                        setFieldError(phoneInput, phoneError, 'Words and symbols were removed. Please enter 10 numbers only.');
                        shakeField(phoneInput);
                    } else if (digits.length === 10) {
                        clearFieldError(phoneInput, phoneError);
                    } else {
                        setFieldError(phoneInput, phoneError, 'Phone number must be exactly 10 digits.');
                        shakeField(phoneInput);
                    }
                }, 15);
            });

            phoneInput.addEventListener('blur', () => {
                if (phoneInput.value.trim()) {
                    validatePhone(false);
                }
            });
        }

        if (emailInput) {
            emailInput.addEventListener('input', () => {
                const val = emailInput.value.trim();
                const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                if (emailError && emailError.classList.contains('visible')) {
                    if (emailRegex.test(val)) {
                        clearFieldError(emailInput, emailError);
                    }
                }
            });

            emailInput.addEventListener('paste', () => {
                setTimeout(() => {
                    validateEmail(false);
                }, 15);
            });

            emailInput.addEventListener('blur', () => {
                if (emailInput.value.trim()) {
                    validateEmail(false);
                }
            });
        }

        if (reqSelect) {
            reqSelect.addEventListener('change', () => validateRequirement(true));
        }

        if (msgTextarea) {
            msgTextarea.addEventListener('input', () => {
                if (msgError && msgError.classList.contains('visible')) validateMessage(true);
            });
        }

        let isEnquirySubmitting = false;

        function showEnquiryErrorBanner(msg) {
            let banner = document.getElementById('enquiryFormErrorBanner');
            if (!banner) {
                banner = document.createElement('div');
                banner.id = 'enquiryFormErrorBanner';
                banner.className = 'crm-error-banner';
                banner.setAttribute('role', 'alert');
                const submitBtn = enquiryForm.querySelector('button[type="submit"]');
                if (submitBtn && submitBtn.parentNode) {
                    submitBtn.parentNode.insertBefore(banner, submitBtn);
                } else {
                    enquiryForm.appendChild(banner);
                }
            }
            banner.textContent = msg;
            banner.classList.add('visible');
        }

        function hideEnquiryErrorBanner() {
            const banner = document.getElementById('enquiryFormErrorBanner');
            if (banner) {
                banner.classList.remove('visible');
                banner.textContent = '';
            }
        }

        enquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (isEnquirySubmitting) return;
            hideEnquiryErrorBanner();

            const isNameValid = validateName(false);
            const isPhoneValid = validatePhone(false);
            const isEmailValid = validateEmail(false);
            const isReqValid = validateRequirement(false);
            const isMsgValid = validateMessage(false);

            if (!isNameValid) {
                nameInput.focus();
                return;
            }
            if (!isPhoneValid) {
                phoneInput.focus();
                return;
            }
            if (!isEmailValid) {
                emailInput.focus();
                return;
            }
            if (!isReqValid) {
                reqSelect.focus();
                return;
            }
            if (!isMsgValid) {
                msgTextarea.focus();
                return;
            }

            if (!window.MindAxisCRM) {
                showEnquiryErrorBanner('Unable to submit your enquiry at the moment. Please try again.');
                return;
            }

            const btn = enquiryForm.querySelector('button[type="submit"]');
            const originalHTML = btn ? btn.innerHTML : '';
            isEnquirySubmitting = true;
            if (btn) {
                btn.innerHTML = '<span>Submitting...</span>';
                btn.disabled = true;
            }

            const selectedOption = reqSelect && reqSelect.options[reqSelect.selectedIndex];
            const requirementLabel = selectedOption ? selectedOption.textContent.trim() : (reqSelect ? reqSelect.value : '');

            try {
                await window.MindAxisCRM.submitWebsiteEnquiry({
                    name: nameInput.value.trim(),
                    phoneNumber: phoneInput.value.trim(),
                    email: emailInput.value.trim(),
                    message: msgTextarea.value.trim(),
                    extraFields: [
                        { label: 'Requirement / Service', value: requirementLabel }
                    ]
                });

                enquiryForm.reset();
                clearFieldError(nameInput, nameError);
                clearFieldError(phoneInput, phoneError);
                clearFieldError(emailInput, emailError);
                clearFieldError(reqSelect, reqError);
                clearFieldError(msgTextarea, msgError);

                const popupDesc = document.querySelector('#submitSuccessPopup .submit-popup-desc');
                if (popupDesc) {
                    popupDesc.textContent = 'Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.';
                }
                showSuccessPopup();
            } catch (err) {
                showEnquiryErrorBanner('Unable to submit your enquiry at the moment. Please try again.');
            } finally {
                isEnquirySubmitting = false;
                if (btn) {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    btn.disabled = false;
                }
            }
        });
    }

    // --- 5. FIXED ACTION BUTTONS ---
    const actionBtnsHTML = `
        <div class="fixed-action-btns">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sbhalerao6728@gmail.com" target="_blank" rel="noopener noreferrer" class="action-btn mail-btn" title="Email Us">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </a>
            <a href="tel:+919960000228" class="action-btn call-btn" title="Call Us">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </a>
            <a href="https://wa.me/919960000228" target="_blank" rel="noopener noreferrer" class="action-btn whatsapp-btn" title="Chat on WhatsApp">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" title="Chat with ASK Elevators on WhatsApp" style="width: 26px; height: 26px;">
            </a>
        </div>
        <button id="scrollToTop" class="action-btn top-btn" title="Scroll to Top">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
        </button>
    `;
    document.body.insertAdjacentHTML('beforeend', actionBtnsHTML);

    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- 6. HERO BACKGROUND SLIDESHOW ---
    const bgSlides = document.querySelectorAll('.hero-bg-slide');
    const bgDots = document.querySelectorAll('.hero-dot');
    let currentBgSlide = 0;
    let bgSlideInterval;

    if (bgSlides.length > 0) {
        function showBgSlide(index) {
            bgSlides.forEach((slide, idx) => {
                slide.classList.toggle('active', idx === index);
            });
            bgDots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === index);
            });
            currentBgSlide = index;
        }

        function nextBgSlide() {
            const nextIdx = (currentBgSlide + 1) % bgSlides.length;
            showBgSlide(nextIdx);
        }

        function resetBgInterval() {
            clearInterval(bgSlideInterval);
            bgSlideInterval = setInterval(nextBgSlide, 2000); // Change photo every 2 seconds
        }

        bgDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                showBgSlide(idx);
                resetBgInterval();
            });
        });

        resetBgInterval();
    }

    // --- 7. PRODUCT CAROUSEL (2-CARDS STEP SLIDER) ---
    const carouselTrack = document.getElementById('carouselTrack');
    const carouselPrev = document.getElementById('carousel-prev');
    const carouselNext = document.getElementById('carousel-next');

    if (carouselTrack) {
        const productCards = Array.from(carouselTrack.children);
        const totalProducts = productCards.length;
        let currentProdIndex = 0;

        function getProdCardsPerView() {
            if (window.innerWidth <= 600) return 1;
            if (window.innerWidth <= 992) return 2;
            return 3;
        }

        function updateProdSlider() {
            const cardsPerView = getProdCardsPerView();
            const maxIndex = Math.max(0, totalProducts - cardsPerView);
            if (currentProdIndex > maxIndex) currentProdIndex = maxIndex;
            if (currentProdIndex < 0) currentProdIndex = 0;

            const firstCard = productCards[0];
            if (!firstCard) return;
            const cardWidth = firstCard.getBoundingClientRect().width;
            const gap = parseInt(window.getComputedStyle(carouselTrack).gap) || 24;

            const moveAmount = (cardWidth + gap) * currentProdIndex;
            carouselTrack.style.transform = `translateX(-${moveAmount}px)`;
            carouselTrack.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
        }

        function nextProdSlide() {
            const step = 2; // Shift 2 cards at a time!
            const cardsPerView = getProdCardsPerView();
            const maxIndex = totalProducts - cardsPerView;
            if (currentProdIndex >= maxIndex) {
                currentProdIndex = 0;
            } else {
                currentProdIndex += step;
                if (currentProdIndex > maxIndex) currentProdIndex = maxIndex;
            }
            updateProdSlider();
        }

        function prevProdSlide() {
            const step = 2; // Shift 2 cards back at a time!
            const cardsPerView = getProdCardsPerView();
            const maxIndex = totalProducts - cardsPerView;
            if (currentProdIndex <= 0) {
                currentProdIndex = maxIndex > 0 ? maxIndex : 0;
            } else {
                currentProdIndex -= step;
                if (currentProdIndex < 0) currentProdIndex = 0;
            }
            updateProdSlider();
        }

        if (carouselNext) {
            carouselNext.style.display = 'flex';
            carouselNext.addEventListener('click', () => {
                nextProdSlide();
                resetProdAutoSlide();
            });
        }
        if (carouselPrev) {
            carouselPrev.style.display = 'flex';
            carouselPrev.addEventListener('click', () => {
                prevProdSlide();
                resetProdAutoSlide();
            });
        }

        let prodInterval;
        function resetProdAutoSlide() {
            clearInterval(prodInterval);
            prodInterval = setInterval(nextProdSlide, 5000);
        }

        updateProdSlider();
        resetProdAutoSlide();

        window.addEventListener('resize', updateProdSlider);
    }

    // --- 8. TESTIMONIALS (2-CARDS STEP SLIDER) ---
    const testiTrack = document.getElementById('testiTrack');
    const testiPrev = document.getElementById('testi-prev');
    const testiNext = document.getElementById('testi-next');
    const testiDotsContainer = document.getElementById('testiDots');

    if (testiTrack) {
        const testiCards = Array.from(testiTrack.children);
        const totalCards = testiCards.length;
        let currentTestiIndex = 0;

        function getTestiCardsPerView() {
            return window.innerWidth <= 768 ? 1 : 2;
        }

        function updateTestiSlider() {
            const cardsPerView = getTestiCardsPerView();
            const maxIndex = Math.max(0, totalCards - cardsPerView);
            if (currentTestiIndex > maxIndex) currentTestiIndex = maxIndex;
            if (currentTestiIndex < 0) currentTestiIndex = 0;

            const firstCard = testiCards[0];
            if (!firstCard) return;
            const cardWidth = firstCard.getBoundingClientRect().width;
            const gap = parseInt(window.getComputedStyle(testiTrack).gap) || 24;

            const moveAmount = (cardWidth + gap) * currentTestiIndex;
            testiTrack.style.transform = `translateX(-${moveAmount}px)`;
            testiTrack.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';

            if (testiDotsContainer) {
                const activeDotIndex = Math.floor(currentTestiIndex / cardsPerView);
                Array.from(testiDotsContainer.children).forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === activeDotIndex);
                });
            }
        }

        function createTestiDots() {
            if (!testiDotsContainer) return;
            testiDotsContainer.innerHTML = '';
            const cardsPerView = getTestiCardsPerView();
            const totalDots = Math.ceil(totalCards / cardsPerView);

            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('button');
                dot.classList.add('testi-dot');
                if (i === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
                dot.addEventListener('click', () => {
                    currentTestiIndex = i * cardsPerView;
                    updateTestiSlider();
                    resetTestiAutoSlide();
                });
                testiDotsContainer.appendChild(dot);
            }
        }

        function nextTestiSlide() {
            const cardsPerView = getTestiCardsPerView();
            const maxIndex = totalCards - cardsPerView;
            if (currentTestiIndex >= maxIndex) {
                currentTestiIndex = 0;
            } else {
                currentTestiIndex += cardsPerView; // shift 2 cards at a time!
                if (currentTestiIndex > maxIndex) currentTestiIndex = maxIndex;
            }
            updateTestiSlider();
        }

        function prevTestiSlide() {
            const cardsPerView = getTestiCardsPerView();
            const maxIndex = totalCards - cardsPerView;
            if (currentTestiIndex <= 0) {
                currentTestiIndex = maxIndex > 0 ? maxIndex : 0;
            } else {
                currentTestiIndex -= cardsPerView; // shift 2 cards back at a time!
                if (currentTestiIndex < 0) currentTestiIndex = 0;
            }
            updateTestiSlider();
        }

        if (testiNext) {
            testiNext.addEventListener('click', () => {
                nextTestiSlide();
                resetTestiAutoSlide();
            });
        }
        if (testiPrev) {
            testiPrev.addEventListener('click', () => {
                prevTestiSlide();
                resetTestiAutoSlide();
            });
        }

        let testiInterval;
        function resetTestiAutoSlide() {
            clearInterval(testiInterval);
            testiInterval = setInterval(nextTestiSlide, 5000);
        }

        createTestiDots();
        updateTestiSlider();
        resetTestiAutoSlide();

        window.addEventListener('resize', () => {
            createTestiDots();
            updateTestiSlider();
        });
    }

    // --- 10. COUNTER STATS NUMBER ANIMATION ---
    const counterElements = document.querySelectorAll('.counter-val');
    if (counterElements.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const endVal = parseInt(target.getAttribute('data-target'), 10);
                    let startVal = 0;
                    const duration = 2000;
                    const stepTime = 30;
                    const steps = duration / stepTime;
                    const increment = endVal / steps;

                    const timer = setInterval(() => {
                        startVal += increment;
                        if (startVal >= endVal) {
                            target.textContent = endVal;
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.ceil(startVal);
                        }
                    }, stepTime);

                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.3 });

        counterElements.forEach(el => counterObserver.observe(el));
    }    // --- 11. PRODUCTS CAROUSEL (CONTINUOUS AUTO-SCROLL, DRAG-TO-SCROLL & BUTTONS) ---
    const prodWrapper = document.getElementById('productsSliderWrapper');
    const prodPrevBtn = document.getElementById('productSliderPrev');
    const prodNextBtn = document.getElementById('productSliderNext');

    if (prodWrapper) {
        let isDown = false;
        let startX = 0;
        let scrollLeftStart = 0;
        let isDragging = false;
        const dragThreshold = 5;
        let isPaused = false;
        let resumeTimeout = null;
        let animationFrameId = null;

        // Auto-scroll speed: 0.85px per frame (~50-60px per second)
        const baseSpeed = 0.85;
        let currentSpeed = baseSpeed;

        function getCardStep() {
            const card = prodWrapper.querySelector('.product-grid-card');
            if (!card) return 320;
            const group = card.closest('.products-marquee-group');
            const gap = group ? (parseInt(window.getComputedStyle(group).gap) || 26) : 26;
            return card.offsetWidth + gap;
        }

        function getLoopWidth() {
            const firstGroup = prodWrapper.querySelector('.products-marquee-group');
            return firstGroup ? firstGroup.offsetWidth : (prodWrapper.scrollWidth / 2);
        }

        // Continuous automatic scrolling via requestAnimationFrame
        function autoScrollLoop() {
            if (!isPaused && !isDown) {
                const loopWidth = getLoopWidth();
                prodWrapper.scrollLeft += currentSpeed;

                // Seamless loop reset when passing first group
                if (prodWrapper.scrollLeft >= loopWidth) {
                    prodWrapper.scrollLeft -= loopWidth;
                }
            }
            animationFrameId = requestAnimationFrame(autoScrollLoop);
        }

        // Start auto-scroll immediately
        animationFrameId = requestAnimationFrame(autoScrollLoop);

        function pauseTemporarily(delay = 2500) {
            isPaused = true;
            if (resumeTimeout) clearTimeout(resumeTimeout);
            resumeTimeout = setTimeout(() => {
                isPaused = false;
            }, delay);
        }

        // Next Button Click
        if (prodNextBtn) {
            prodNextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                pauseTemporarily(3000);

                const step = getCardStep();
                const loopWidth = getLoopWidth();

                if (prodWrapper.scrollLeft >= loopWidth) {
                    prodWrapper.scrollLeft -= loopWidth;
                }
                prodWrapper.scrollBy({ left: step, behavior: 'smooth' });
            });
        }

        // Prev Button Click
        if (prodPrevBtn) {
            prodPrevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                pauseTemporarily(3000);

                const step = getCardStep();
                const loopWidth = getLoopWidth();

                // If near start, jump forward by loopWidth first then slide back
                if (prodWrapper.scrollLeft < step) {
                    prodWrapper.scrollLeft += loopWidth;
                }
                prodWrapper.scrollBy({ left: -step, behavior: 'smooth' });
            });
        }

        // Mouse Drag to Scroll (Hold and move left/right)
        prodWrapper.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            isDown = true;
            isDragging = false;
            startX = e.pageX;
            scrollLeftStart = prodWrapper.scrollLeft;
            prodWrapper.classList.add('is-dragging');
            isPaused = true;
            if (resumeTimeout) clearTimeout(resumeTimeout);
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const delta = e.pageX - startX;
            if (Math.abs(delta) > dragThreshold) {
                isDragging = true;
            }
            prodWrapper.scrollLeft = scrollLeftStart - delta;

            const loopWidth = getLoopWidth();
            if (prodWrapper.scrollLeft >= loopWidth * 1.5) {
                prodWrapper.scrollLeft -= loopWidth;
                scrollLeftStart -= loopWidth;
            } else if (prodWrapper.scrollLeft <= 0) {
                prodWrapper.scrollLeft += loopWidth;
                scrollLeftStart += loopWidth;
            }
        });

        window.addEventListener('mouseup', () => {
            if (isDown) {
                isDown = false;
                prodWrapper.classList.remove('is-dragging');
                if (isDragging) {
                    pauseTemporarily(2000);
                    setTimeout(() => {
                        isDragging = false;
                    }, 80);
                } else {
                    isPaused = false;
                }
            }
        });

        // Prevent accidental link clicks when dragging
        prodWrapper.addEventListener('click', (e) => {
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, true);

        // Touch Swipe (Mobile/Tablet)
        prodWrapper.addEventListener('touchstart', (e) => {
            isDown = true;
            isDragging = false;
            startX = e.touches[0].pageX;
            scrollLeftStart = prodWrapper.scrollLeft;
            isPaused = true;
            if (resumeTimeout) clearTimeout(resumeTimeout);
        }, { passive: true });

        prodWrapper.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const delta = e.touches[0].pageX - startX;
            if (Math.abs(delta) > dragThreshold) {
                isDragging = true;
            }
            prodWrapper.scrollLeft = scrollLeftStart - delta;

            const loopWidth = getLoopWidth();
            if (prodWrapper.scrollLeft >= loopWidth * 1.5) {
                prodWrapper.scrollLeft -= loopWidth;
                scrollLeftStart -= loopWidth;
            } else if (prodWrapper.scrollLeft <= 0) {
                prodWrapper.scrollLeft += loopWidth;
                scrollLeftStart += loopWidth;
            }
        }, { passive: true });

        prodWrapper.addEventListener('touchend', () => {
            isDown = false;
            if (isDragging) {
                pauseTemporarily(2000);
                setTimeout(() => {
                    isDragging = false;
                }, 80);
            } else {
                isPaused = false;
            }
        });

        // On mouse hover, gently glide at slow speed so it remains visibly scrolling
        prodWrapper.addEventListener('mouseenter', () => {
            if (!isDown) {
                currentSpeed = 0.35;
            }
        });

        prodWrapper.addEventListener('mouseleave', () => {
            currentSpeed = baseSpeed;
            if (!isDown && !resumeTimeout) {
                isPaused = false;
            }
        });
    }

    // --- 13. LOCATIONS WE SERVE ACCORDION TOGGLE ---
    document.querySelectorAll('.locations-toggle-bar').forEach(bar => {
        bar.addEventListener('click', () => {
            const wrapper = bar.closest('.locations-serve-wrapper');
            if (!wrapper) return;
            const card = wrapper.querySelector('.locations-serve-card');
            const textSpan = bar.querySelector('.toggle-text');
            const isCollapsed = bar.classList.toggle('collapsed');

            if (card) {
                card.classList.toggle('collapsed', isCollapsed);
            }
            if (textSpan) {
                textSpan.textContent = isCollapsed ? 'CLICK TO OPEN' : 'CLICK TO CLOSE';
            }
            bar.setAttribute('aria-expanded', !isCollapsed);
        });
    });


    // --- 14. CLIENT REVIEWS CAROUSEL ---
    function initReviewsCarousel() {
        const track = document.getElementById('reviewsTrack');
        if (!track) return;

        const slides = Array.from(track.querySelectorAll('.review-slide'));
        const dotsContainer = document.getElementById('reviewsDots');
        const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.review-dot')) : [];
        const prevBtn = document.querySelector('.review-carousel-arrow.prev');
        const nextBtn = document.querySelector('.review-carousel-arrow.next');
        const wrapper = document.querySelector('.reviews-carousel-wrapper');

        if (slides.length === 0) return;

        let currentIndex = 0;
        let direction = 1; // 1 = forward, -1 = backward
        let timer = null;
        const intervalTime = 5000;

        function goToSlide(index) {
            currentIndex = index;
            track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
                dot.setAttribute('aria-current', i === currentIndex ? 'true' : 'false');
            });
        }

        function autoStep() {
            if (direction === 1) {
                if (currentIndex >= slides.length - 1) {
                    // Reached the end: don't come back from start; start from that end and go backward
                    direction = -1;
                    goToSlide(currentIndex - 1);
                } else {
                    goToSlide(currentIndex + 1);
                }
            } else {
                if (currentIndex <= 0) {
                    // Reached the start: start from that and go forward
                    direction = 1;
                    goToSlide(currentIndex + 1);
                } else {
                    goToSlide(currentIndex - 1);
                }
            }
        }

        function nextSlide() {
            if (currentIndex >= slides.length - 1) {
                direction = -1;
                goToSlide(currentIndex - 1);
            } else {
                direction = 1;
                goToSlide(currentIndex + 1);
            }
        }

        function prevSlide() {
            if (currentIndex <= 0) {
                direction = 1;
                goToSlide(currentIndex + 1);
            } else {
                direction = -1;
                goToSlide(currentIndex - 1);
            }
        }

        function startAutoPlay() {
            stopAutoPlay();
            timer = setInterval(autoStep, intervalTime);
        }

        function stopAutoPlay() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                startAutoPlay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                startAutoPlay();
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                if (index === slides.length - 1) {
                    direction = -1;
                } else if (index === 0) {
                    direction = 1;
                }
                goToSlide(index);
                startAutoPlay();
            });
        });

        if (wrapper) {
            wrapper.addEventListener('mouseenter', stopAutoPlay);
            wrapper.addEventListener('mouseleave', startAutoPlay);

            let startX = 0;
            let diffX = 0;
            wrapper.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                stopAutoPlay();
            }, { passive: true });

            wrapper.addEventListener('touchmove', (e) => {
                diffX = e.touches[0].clientX - startX;
            }, { passive: true });

            wrapper.addEventListener('touchend', () => {
                if (Math.abs(diffX) > 40) {
                    if (diffX < 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                }
                diffX = 0;
                startAutoPlay();
            });
        }

        goToSlide(0);
        startAutoPlay();
    }

    initReviewsCarousel();

    // --- 15. WHATSAPP ENQUIRY MODAL & WEBSITE INTERACTION TRACKING ---
    function initMindAxisWhatsAppAndTracking() {
        const waNumber = (window.MINDAXIS_CONFIG && window.MINDAXIS_CONFIG.businessWhatsAppNumber) || '919960000228';
        let pendingCustomMessage = '';
        let isWaSubmitting = false;

        const waModalHTML = `
            <div class="wa-modal-backdrop" id="waEnquiryModal" role="dialog" aria-modal="true" aria-labelledby="waModalTitle" aria-hidden="true">
                <div class="wa-modal-box">
                    <button type="button" class="wa-modal-close" id="waModalCloseBtn" aria-label="Close WhatsApp enquiry modal">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    <div class="wa-modal-header">
                        <div class="wa-modal-icon">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style="width: 24px; height: 24px;">
                        </div>
                        <div>
                            <h3 class="wa-modal-title" id="waModalTitle">Chat on WhatsApp</h3>
                            <p class="wa-modal-subtitle">Share your details to start a WhatsApp chat with ASK Elevators</p>
                        </div>
                    </div>
                    <form id="waEnquiryForm" class="wa-modal-form" novalidate>
                        <div class="wa-modal-field">
                            <label for="waName">Full Name</label>
                            <input type="text" id="waName" placeholder="Enter your full name" required autocomplete="name">
                            <div class="wa-modal-field-error" id="waNameError">Please enter your full name (letters only).</div>
                        </div>
                        <div class="wa-modal-field">
                            <label for="waPhone">Phone Number</label>
                            <input type="tel" id="waPhone" placeholder="Enter 10-digit mobile number" maxlength="10" inputmode="numeric" required autocomplete="tel">
                            <div class="wa-modal-field-error" id="waPhoneError">Please enter a valid 10-digit phone number.</div>
                        </div>
                        <div class="wa-modal-field">
                            <label for="waService">Service / Requirement</label>
                            <select id="waService" required>
                                <option value="" disabled selected>Select Service / Product</option>
                                <option value="Passenger Lifts">Passenger Lifts</option>
                                <option value="Home / Residential Lifts">Home / Residential Lifts</option>
                                <option value="Hospital / Stretcher Lifts">Hospital / Stretcher Lifts</option>
                                <option value="Goods / Freight Lifts">Goods / Freight Lifts</option>
                                <option value="Hydraulic Lifts">Hydraulic Lifts</option>
                                <option value="M.R.L Lifts">M.R.L Lifts</option>
                                <option value="Car Lifts & Stack Parking">Car Lifts & Stack Parking</option>
                                <option value="Dumbwaiters & Escalators">Dumbwaiters & Escalators</option>
                                <option value="Lift Maintenance & AMC">Lift Maintenance & AMC</option>
                                <option value="Lift Repair & Modernization">Lift Repair & Modernization</option>
                                <option value="General Enquiry">General Enquiry</option>
                            </select>
                            <div class="wa-modal-field-error" id="waServiceError">Please select a service or requirement.</div>
                        </div>
                        <div class="crm-error-banner" id="waModalErrorBanner" role="alert"></div>
                        <button type="submit" class="wa-modal-submit-btn" id="waModalSubmitBtn">
                            <span>Continue to WhatsApp &rarr;</span>
                        </button>
                    </form>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', waModalHTML);

        const waModal = document.getElementById('waEnquiryModal');
        const waCloseBtn = document.getElementById('waModalCloseBtn');
        const waForm = document.getElementById('waEnquiryForm');
        const waNameInput = document.getElementById('waName');
        const waPhoneInput = document.getElementById('waPhone');
        const waServiceSelect = document.getElementById('waService');
        const waNameError = document.getElementById('waNameError');
        const waPhoneError = document.getElementById('waPhoneError');
        const waServiceError = document.getElementById('waServiceError');
        const waErrorBanner = document.getElementById('waModalErrorBanner');
        const waSubmitBtn = document.getElementById('waModalSubmitBtn');

        function inferPageService(triggerLink) {
            try {
                const href = triggerLink.getAttribute('href') || '';
                const url = new URL(href, window.location.origin);
                const textParam = url.searchParams.get('text');
                if (textParam) {
                    pendingCustomMessage = textParam.trim();
                } else {
                    pendingCustomMessage = '';
                }
            } catch (_) {
                pendingCustomMessage = '';
            }

            const detailTitle = document.getElementById('detailTitle');
            const h1 = document.querySelector('main h1');
            const candidate = (detailTitle && detailTitle.textContent.trim()) || (h1 && h1.textContent.trim()) || '';

            if (candidate && !/ask elevators|elevating|contact|about|gallery|products/i.test(candidate)) {
                let existingOpt = Array.from(waServiceSelect.options).find(
                    (opt) => opt.value.toLowerCase() === candidate.toLowerCase()
                );
                if (!existingOpt) {
                    existingOpt = document.createElement('option');
                    existingOpt.value = candidate;
                    existingOpt.textContent = candidate;
                    waServiceSelect.insertBefore(existingOpt, waServiceSelect.options[1] || null);
                }
                waServiceSelect.value = existingOpt.value;
            }
        }

        function openWaModal(triggerLink) {
            if (!waModal) return;
            waErrorBanner.classList.remove('visible');
            waErrorBanner.innerHTML = '';
            waNameError.classList.remove('visible');
            waPhoneError.classList.remove('visible');
            waServiceError.classList.remove('visible');
            inferPageService(triggerLink);
            waModal.classList.add('active');
            waModal.setAttribute('aria-hidden', 'false');
            if (waNameInput) waNameInput.focus();
        }

        function closeWaModal() {
            if (!waModal) return;
            waModal.classList.remove('active');
            waModal.setAttribute('aria-hidden', 'true');
        }

        if (waCloseBtn) waCloseBtn.addEventListener('click', closeWaModal);
        if (waModal) {
            waModal.addEventListener('click', (e) => {
                if (e.target === waModal) closeWaModal();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && waModal && waModal.classList.contains('active')) {
                closeWaModal();
            }
        });

        if (waPhoneInput) {
            waPhoneInput.addEventListener('input', () => {
                waPhoneInput.value = waPhoneInput.value.replace(/[^0-9]/g, '').slice(0, 10);
                if (/^[0-9]{10}$/.test(waPhoneInput.value)) waPhoneError.classList.remove('visible');
            });
        }
        if (waNameInput) {
            waNameInput.addEventListener('input', () => {
                if (/^[A-Za-z\s]+$/.test(waNameInput.value.trim())) waNameError.classList.remove('visible');
            });
        }
        if (waServiceSelect) {
            waServiceSelect.addEventListener('change', () => {
                if (waServiceSelect.value) waServiceError.classList.remove('visible');
            });
        }

        function buildWhatsAppUrl(name, phone, service) {
            const baseText = pendingCustomMessage
                ? `${pendingCustomMessage}\n\nName: ${name}\nPhone: ${phone}\nService: ${service}`
                : `Hello ASK Elevators, my name is ${name} (${phone}). I am interested in: ${service}.`;
            return `https://wa.me/${waNumber}?text=${encodeURIComponent(baseText)}`;
        }

        if (waForm) {
            waForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (isWaSubmitting) return;

                waErrorBanner.classList.remove('visible');
                waErrorBanner.innerHTML = '';

                const name = waNameInput ? waNameInput.value.trim() : '';
                const phone = waPhoneInput ? waPhoneInput.value.trim() : '';
                const service = waServiceSelect ? waServiceSelect.value.trim() : '';

                let valid = true;
                if (!name || !/^[A-Za-z\s]+$/.test(name)) {
                    waNameError.classList.add('visible');
                    valid = false;
                } else {
                    waNameError.classList.remove('visible');
                }
                if (!/^[0-9]{10}$/.test(phone)) {
                    waPhoneError.classList.add('visible');
                    valid = false;
                } else {
                    waPhoneError.classList.remove('visible');
                }
                if (!service) {
                    waServiceError.classList.add('visible');
                    valid = false;
                } else {
                    waServiceError.classList.remove('visible');
                }

                if (!valid) return;

                const waUrl = buildWhatsAppUrl(name, phone, service);
                const waWindow = window.open('', '_blank', 'noopener,noreferrer');

                isWaSubmitting = true;
                const originalText = waSubmitBtn.innerHTML;
                waSubmitBtn.innerHTML = '<span>Connecting...</span>';
                waSubmitBtn.disabled = true;

                try {
                    if (!window.MindAxisCRM) {
                        throw new Error('CRM client unavailable');
                    }
                    await window.MindAxisCRM.submitWhatsAppEnquiry({
                        name,
                        phoneNumber: phone,
                        service
                    });

                    if (waWindow && !waWindow.closed) {
                        waWindow.location.href = waUrl;
                    } else {
                        window.open(waUrl, '_blank', 'noopener,noreferrer');
                    }
                    waForm.reset();
                    closeWaModal();
                } catch (err) {
                    if (waWindow && !waWindow.closed) {
                        waWindow.close();
                    }
                    waErrorBanner.innerHTML =
                        `Unable to save your enquiry to our CRM at the moment. Please try again, or <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="wa-fallback-link">continue to WhatsApp directly</a>.`;
                    waErrorBanner.classList.add('visible');
                } finally {
                    isWaSubmitting = false;
                    waSubmitBtn.innerHTML = originalText;
                    waSubmitBtn.disabled = false;
                }
            });
        }

        // Global delegated click listener for WhatsApp modal + interaction tracking
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (!link) return;
            if (link.classList.contains('wa-fallback-link')) return;

            const href = (link.getAttribute('href') || '').trim();
            if (!href) return;

            const isWhatsApp = /wa\.me|api\.whatsapp\.com/i.test(href);
            const isCall = /^tel:/i.test(href);
            const isEmail = /^mailto:/i.test(href) || /mail\.google\.com\/mail/i.test(href) || link.classList.contains('mail-btn');

            if (isWhatsApp) {
                e.preventDefault();
                if (window.MindAxisCRM) {
                    window.MindAxisCRM.trackInteraction('WhatsAppClick');
                }
                openWaModal(link);
            } else if (isCall) {
                if (window.MindAxisCRM) {
                    window.MindAxisCRM.trackInteraction('CallClick');
                }
            } else if (isEmail) {
                if (window.MindAxisCRM) {
                    window.MindAxisCRM.trackInteraction('EmailClick');
                }
            }
        });
    }

    initMindAxisWhatsAppAndTracking();

});
