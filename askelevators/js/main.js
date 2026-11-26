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

    // --- 4. FORM VALIDATION & MINDAXIS CRM SUBMISSION ---
    const enquiryForm = document.getElementById('enquiry-form');
    if (enquiryForm) {
        let isEnquirySubmitting = false;

        function setSubFormStatus(text, isError) {
            let statusEl = document.getElementById('enquiryFormStatus');
            if (!statusEl) {
                statusEl = document.createElement('div');
                statusEl.id = 'enquiryFormStatus';
                statusEl.className = isError ? 'crm-error-banner' : 'crm-success-banner';
                statusEl.setAttribute('role', 'alert');
                const btn = enquiryForm.querySelector('button[type="submit"]');
                if (btn && btn.parentNode) {
                    btn.parentNode.insertBefore(statusEl, btn);
                } else {
                    enquiryForm.appendChild(statusEl);
                }
            }
            statusEl.className = isError ? 'crm-error-banner visible' : 'crm-success-banner visible';
            statusEl.textContent = text;
        }

        enquiryForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (isEnquirySubmitting) return;

            const nameEl = document.getElementById('name');
            const phoneEl = document.getElementById('phone');
            const emailEl = document.getElementById('email');
            const reqEl = document.getElementById('requirement');
            const msgEl = document.getElementById('message');

            const name = nameEl ? nameEl.value.trim() : '';
            const phone = phoneEl ? phoneEl.value.trim() : '';
            const email = emailEl ? emailEl.value.trim() : '';
            const req = reqEl ? reqEl.value.trim() : '';
            const msg = msgEl ? msgEl.value.trim() : '';

            if (!name || !/^[A-Za-z\s]+$/.test(name)) {
                setSubFormStatus('Please enter a valid full name (letters only).', true);
                if (nameEl) nameEl.focus();
                return;
            }
            if (!/^[0-9]{10}$/.test(phone)) {
                setSubFormStatus('Please enter a valid 10-digit phone number.', true);
                if (phoneEl) phoneEl.focus();
                return;
            }
            if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
                setSubFormStatus('Please enter a valid email address.', true);
                if (emailEl) emailEl.focus();
                return;
            }
            if (!req) {
                setSubFormStatus('Please select your requirement or service.', true);
                if (reqEl) reqEl.focus();
                return;
            }
            if (!msg) {
                setSubFormStatus('Please enter your message.', true);
                if (msgEl) msgEl.focus();
                return;
            }

            if (!window.MindAxisCRM) {
                setSubFormStatus('Unable to submit your enquiry at the moment. Please try again.', true);
                return;
            }

            const btn = enquiryForm.querySelector('button[type="submit"]');
            const originalHTML = btn ? btn.innerHTML : '';
            isEnquirySubmitting = true;
            if (btn) {
                btn.innerHTML = '<span>Submitting...</span>';
                btn.disabled = true;
            }

            const selectedOpt = reqEl && reqEl.options[reqEl.selectedIndex];
            const requirementLabel = selectedOpt ? selectedOpt.textContent.trim() : req;

            try {
                await window.MindAxisCRM.submitWebsiteEnquiry({
                    name,
                    phoneNumber: phone,
                    email,
                    message: msg,
                    extraFields: [
                        { label: 'Requirement / Service', value: requirementLabel }
                    ]
                });
                enquiryForm.reset();
                setSubFormStatus('Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.', false);
            } catch (err) {
                setSubFormStatus('Unable to submit your enquiry at the moment. Please try again.', true);
            } finally {
                isEnquirySubmitting = false;
                if (btn) {
                    btn.innerHTML = originalHTML;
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
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style="width: 26px; height: 26px;">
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

    // --- 14. WHATSAPP ENQUIRY MODAL & WEBSITE INTERACTION TRACKING ---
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
                pendingCustomMessage = textParam ? textParam.trim() : '';
            } catch (_) {
                pendingCustomMessage = '';
            }

            const h1 = document.querySelector('main h1');
            const candidate = (h1 && h1.textContent.trim()) || '';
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

                const baseText = pendingCustomMessage
                    ? `${pendingCustomMessage}\n\nName: ${name}\nPhone: ${phone}\nService: ${service}`
                    : `Hello ASK Elevators, my name is ${name} (${phone}). I am interested in: ${service}.`;
                const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(baseText)}`;
                const waWindow = window.open('', '_blank', 'noopener,noreferrer');

                isWaSubmitting = true;
                const originalText = waSubmitBtn.innerHTML;
                waSubmitBtn.innerHTML = '<span>Connecting...</span>';
                waSubmitBtn.disabled = true;

                try {
                    if (!window.MindAxisCRM) throw new Error('CRM client unavailable');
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
                    if (waWindow && !waWindow.closed) waWindow.close();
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
                if (window.MindAxisCRM) window.MindAxisCRM.trackInteraction('WhatsAppClick');
                openWaModal(link);
            } else if (isCall) {
                if (window.MindAxisCRM) window.MindAxisCRM.trackInteraction('CallClick');
            } else if (isEmail) {
                if (window.MindAxisCRM) window.MindAxisCRM.trackInteraction('EmailClick');
            }
        });
    }

    initMindAxisWhatsAppAndTracking();

});
