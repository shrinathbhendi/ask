/**
 * ASK ELEVATORS - PRODUCTS FILTER, PAGINATION & SIDEBAR JS
 */
document.addEventListener('DOMContentLoaded', function () {
    const filterLinks = document.querySelectorAll('#product-filter a');
    const productCards = document.querySelectorAll('#product-grid .product-two-card, #product-grid .product-card');
    const categoryTitle = document.getElementById('category-title');
    const categoryTag = document.getElementById('category-tag');
    const categoryCount = document.getElementById('category-count');

    // Pagination elements
    const paginationWrapper = document.getElementById('product-pagination');
    const paginationRange = document.getElementById('pagination-range');
    const paginationTotal = document.getElementById('pagination-total');
    const paginationPages = document.getElementById('pagination-pages');
    const prevBtn = document.getElementById('pagination-prev');
    const nextBtn = document.getElementById('pagination-next');

    if (!filterLinks.length || !productCards.length) return;

    const ITEMS_PER_PAGE = 4;
    let currentPage = 1;
    let currentFilteredCards = [];

    function renderPagination() {
        const totalItems = currentFilteredCards.length;
        const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;

        // Ensure currentPage is within bounds
        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;

        // Show/hide cards
        productCards.forEach(card => {
            card.style.display = 'none';
        });

        currentFilteredCards.forEach((card, index) => {
            if (index >= startIndex && index < endIndex) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        // Update range and total counter text
        if (paginationRange && paginationTotal) {
            const startDisplay = totalItems === 0 ? 0 : startIndex + 1;
            const endDisplay = Math.min(endIndex, totalItems);
            paginationRange.textContent = `${startDisplay}–${endDisplay}`;
            paginationTotal.textContent = totalItems;
        }

        // Render page number buttons
        if (paginationPages) {
            paginationPages.innerHTML = '';
            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement('button');
                pageBtn.type = 'button';
                pageBtn.className = `pagination-page-btn ${i === currentPage ? 'active' : ''}`;
                pageBtn.textContent = i;
                pageBtn.setAttribute('aria-label', `Page ${i}`);
                if (i === currentPage) {
                    pageBtn.setAttribute('aria-current', 'page');
                }

                pageBtn.addEventListener('click', () => {
                    if (currentPage !== i) {
                        currentPage = i;
                        renderPagination();
                        scrollToGrid();
                    }
                });

                paginationPages.appendChild(pageBtn);
            }
        }

        // Update Prev / Next buttons
        if (prevBtn) {
            prevBtn.disabled = (currentPage === 1);
        }
        if (nextBtn) {
            nextBtn.disabled = (currentPage === totalPages);
        }

        // Show or hide pagination wrapper
        if (paginationWrapper) {
            paginationWrapper.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    function scrollToGrid() {
        const contentElem = document.querySelector('.product-content');
        if (contentElem) {
            const yOffset = -90; // offset for sticky header
            const y = contentElem.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderPagination();
                scrollToGrid();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(currentFilteredCards.length / ITEMS_PER_PAGE) || 1;
            if (currentPage < totalPages) {
                currentPage++;
                renderPagination();
                scrollToGrid();
            }
        });
    }

    function applyFilter(filterValue, linkElement) {
        // Update active class on sidebar
        filterLinks.forEach(l => l.classList.remove('active'));
        if (linkElement) {
            linkElement.classList.add('active');
        } else {
            const matchingSidebar = document.querySelector(`#product-filter a[data-filter="${filterValue}"]`);
            if (matchingSidebar) matchingSidebar.classList.add('active');
        }

        // Filter cards matching the category
        currentFilteredCards = Array.from(productCards).filter(card => {
            if (filterValue === 'all') return true;
            return card.getAttribute('data-category') === filterValue;
        });

        // Reset to page 1 on filter change
        currentPage = 1;
        renderPagination();

        // Update header details
        if (categoryTitle && categoryTag && categoryCount) {
            if (filterValue === 'all') {
                categoryTag.textContent = 'Complete Collection';
                categoryTitle.textContent = 'All Products & Services';
                categoryCount.textContent = `${currentFilteredCards.length} Photo Designs`;
            } else {
                const targetEl = linkElement || document.querySelector(`#product-filter a[data-filter="${filterValue}"]`);
                const label = targetEl ? 
                              (targetEl.querySelector('span:not(.sidebar-nav-icon)') ? 
                               targetEl.querySelector('span:not(.sidebar-nav-icon)').textContent.trim() : 
                               targetEl.textContent.trim()) : 
                              filterValue;
                categoryTag.textContent = 'Specialized Solutions';
                categoryTitle.textContent = label;
                categoryCount.textContent = `${currentFilteredCards.length} Photo Designs`;
            }
        }
    }

    // Attach click events to sidebar filter links
    filterLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const filterValue = this.getAttribute('data-filter') || 'all';
            applyFilter(filterValue, this);

            // Keep address bar clean without '#' hash
            if (window.location.hash && history.replaceState) {
                history.replaceState(null, null, window.location.pathname + window.location.search);
            }

            // Mobile auto-scroll to results
            if (window.innerWidth <= 991) {
                scrollToGrid();
            }
        });
    });

    function handleHash() {
        if (!window.location.hash) {
            applyFilter('all', document.querySelector('#product-filter a[data-filter="all"]'));
            return;
        }
        let hash = window.location.hash.replace('#', '');
        if (hash === 'car-parking') hash = 'parking';
        const matchingLink = document.querySelector(`#product-filter a[data-filter="${hash}"]`);
        if (matchingLink) {
            applyFilter(hash, matchingLink);
            setTimeout(scrollToGrid, 120);
        } else {
            applyFilter('all', document.querySelector('#product-filter a[data-filter="all"]'));
        }
    }

    // Check for hash on initial page load
    handleHash();

    // Listen for hash changes (e.g., browser back/forward or hash updates)
    window.addEventListener('hashchange', handleHash);

    // Intercept clicks on navbar dropdown links when already on products.html
    document.querySelectorAll('.nav-dropdown-menu a').forEach(dropLink => {
        dropLink.addEventListener('click', function (e) {
            const href = this.getAttribute('href') || '';
            if (href.includes('#')) {
                const targetHash = href.split('#')[1] || 'all';
                e.preventDefault();

                this.blur();
                if (document.activeElement) document.activeElement.blur();

                // Force hide the dropdown immediately so it disappears behind
                const menu = this.closest('.nav-dropdown-menu');
                if (menu) {
                    menu.classList.add('dropdown-force-hide');
                    setTimeout(() => {
                        menu.classList.remove('dropdown-force-hide');
                    }, 350);
                }

                if (window.location.hash !== `#${targetHash}`) {
                    if (history.pushState) {
                        history.pushState(null, null, `#${targetHash}`);
                    } else {
                        window.location.hash = targetHash;
                    }
                }
                const matchingLink = document.querySelector(`#product-filter a[data-filter="${targetHash}"]`);
                applyFilter(targetHash, matchingLink);

                // Smooth scroll to product content
                scrollToGrid();

                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                const mobileToggle = document.getElementById('mobile-toggle');
                const overlay = document.querySelector('.mobile-menu-overlay');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (mobileToggle) mobileToggle.classList.remove('active');
                    if (overlay) overlay.classList.remove('active');
                    document.body.classList.remove('mobile-drawer-open');
                }
            }
        });
    });

    // --- PRODUCT QUICK-VIEW SIDE DRAWER ("Side Little Page") ---
    function ensureProductDrawer() {
        let backdrop = document.getElementById('productSideDrawerBackdrop');
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.className = 'product-side-drawer-backdrop';
            backdrop.id = 'productSideDrawerBackdrop';
            backdrop.setAttribute('aria-hidden', 'true');
            backdrop.innerHTML = `
                <div class="product-side-drawer" id="productSideDrawer" role="dialog" aria-modal="true" aria-labelledby="drawerProductTitle">
                    <div class="drawer-header-bar">
                        <div class="drawer-header-badges">
                            <span class="drawer-pill-type" id="drawerTypePill">Passenger Lift</span>
                            <span class="drawer-pill-design" id="drawerDesignPill">Design 01</span>
                        </div>
                        <button type="button" class="drawer-close-icon" id="drawerCloseBtn" aria-label="Close product details">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="drawer-scroll-body">
                        <div class="drawer-image-box">
                            <img id="drawerProductImg" src="" alt="Product Preview">
                        </div>
                        <div class="drawer-info-block">
                            <span class="drawer-tag" id="drawerProductTag">Specialized Solutions</span>
                            <h2 class="drawer-title" id="drawerProductTitle">Product Title</h2>
                            <p class="drawer-desc" id="drawerProductDesc">Product detailed overview and specifications.</p>
                        </div>
                        <div class="drawer-section">
                            <h4 class="drawer-section-title">Key Specifications</h4>
                            <div class="drawer-specs-grid" id="drawerSpecsGrid"></div>
                        </div>
                        <div class="drawer-section">
                            <h4 class="drawer-section-title">Engineering & Safety Highlights</h4>
                            <ul class="drawer-features-list">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span><strong>VVVF Inverter Drive:</strong> Smooth jerk-free acceleration & up to 40% energy conservation.</span>
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span><strong>Intelligent Safety:</strong> Full-height multi-beam infrared door light curtain sensors.</span>
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span><strong>Emergency ARD:</strong> Automatic Rescue Device lowers cabin to nearest floor during power cuts.</span>
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span><strong>Architectural Finish:</strong> Anti-scratch 304 hairline stainless steel with ambient warm LED ceiling.</span>
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span><strong>Local Pune Support:</strong> 24/7 emergency breakdown attendance & certified technician team.</span>
                                </li>
                            </ul>
                        </div>
                        <div class="drawer-assurance-box">
                            <div class="assurance-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0878C9" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            </div>
                            <div class="assurance-text">
                                <strong>100% Quality & Safety Guarantee</strong>
                                <p>Engineered strictly compliant with IS 14665 elevator safety standards in Pune.</p>
                            </div>
                        </div>
                    </div>
                    <div class="drawer-footer-actions">
                        <a href="contact.html" class="drawer-btn-quote" id="drawerQuoteBtn">
                            <span>Request Free Quote</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </a>
                        <a href="tel:+919960000228" class="drawer-btn-call">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            <span>Call Us</span>
                        </a>
                        <a href="https://wa.me/919960000228" target="_blank" rel="noopener noreferrer" class="drawer-btn-wa" id="drawerWaBtn" title="Chat on WhatsApp" aria-label="WhatsApp">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z"/></svg>
                        </a>
                    </div>
                </div>
            `;
            document.body.appendChild(backdrop);

            function closeDrawer() {
                backdrop.classList.remove('active');
                backdrop.setAttribute('aria-hidden', 'true');
                document.body.classList.remove('product-drawer-open');
            }

            backdrop.querySelector('#drawerCloseBtn').addEventListener('click', closeDrawer);
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) closeDrawer();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && backdrop.classList.contains('active')) {
                    closeDrawer();
                }
            });
        }
        return backdrop;
    }

    function openProductDrawer(card) {
        if (!card) return;
        const backdrop = ensureProductDrawer();

        // Extract data from card
        const imgEl = card.querySelector('.product-two-img-box img') || card.querySelector('img');
        const designPillEl = card.querySelector('.product-two-design-pill');
        const typePillEl = card.querySelector('.product-two-type-pill');
        const tagEl = card.querySelector('.product-two-tag');
        const titleEl = card.querySelector('.product-two-title') || card.querySelector('h3');
        const descEl = card.querySelector('.product-two-desc') || card.querySelector('p');
        const specEls = card.querySelectorAll('.product-two-spec-item');
        const quoteBtnEl = card.querySelector('.btn-card-quote');

        const imgSrc = imgEl ? imgEl.src : '';
        const imgAlt = imgEl ? (imgEl.alt || 'Elevator Design') : 'Elevator Design';
        const designText = designPillEl ? designPillEl.textContent.trim() : 'Design Details';
        const typeText = typePillEl ? typePillEl.textContent.trim() : 'Elevator';
        const tagText = tagEl ? tagEl.textContent.trim() : 'Specialized Engineering';
        const titleText = titleEl ? titleEl.textContent.trim() : 'Elevator Model';
        const descText = descEl ? descEl.textContent.trim() : '';

        // Populate drawer elements
        const drawerImg = document.getElementById('drawerProductImg');
        const drawerDesignPill = document.getElementById('drawerDesignPill');
        const drawerTypePill = document.getElementById('drawerTypePill');
        const drawerTag = document.getElementById('drawerProductTag');
        const drawerTitle = document.getElementById('drawerProductTitle');
        const drawerDesc = document.getElementById('drawerProductDesc');
        const specsGrid = document.getElementById('drawerSpecsGrid');
        const quoteBtn = document.getElementById('drawerQuoteBtn');
        const waBtn = document.getElementById('drawerWaBtn');

        if (drawerImg) {
            drawerImg.src = imgSrc;
            drawerImg.alt = imgAlt;
        }
        if (drawerDesignPill) drawerDesignPill.textContent = designText;
        if (drawerTypePill) drawerTypePill.textContent = typeText;
        if (drawerTag) drawerTag.textContent = tagText;
        if (drawerTitle) drawerTitle.textContent = titleText;
        if (drawerDesc) drawerDesc.textContent = descText;

        // Specs pills
        if (specsGrid) {
            specsGrid.innerHTML = '';
            if (specEls && specEls.length > 0) {
                specEls.forEach(spec => {
                    const pill = document.createElement('span');
                    pill.className = 'drawer-spec-pill';
                    pill.innerHTML = `
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span>${spec.textContent.trim()}</span>
                    `;
                    specsGrid.appendChild(pill);
                });
            } else {
                specsGrid.innerHTML = '<span class="drawer-spec-pill">Customizable Dimensions & Finishes</span>';
            }
        }

        // Quote & WhatsApp buttons
        const quoteHref = quoteBtnEl ? quoteBtnEl.getAttribute('href') : 'contact.html';
        if (quoteBtn) {
            quoteBtn.href = quoteHref;
        }
        if (waBtn) {
            const waMsg = encodeURIComponent(`Hi ASK Elevators, I would like to get a quote and more details for: ${titleText} (${typeText}).`);
            waBtn.href = `https://wa.me/919960000228?text=${waMsg}`;
        }

        // Open drawer
        backdrop.classList.add('active');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.classList.add('product-drawer-open');
    }

    window.openProductDrawer = openProductDrawer;

    // Attach click delegation on document
    document.addEventListener('click', function (e) {
        const exploreBtn = e.target.closest('.btn-card-explore');
        if (exploreBtn) {
            const href = exploreBtn.getAttribute('href') || '';
            if (href.startsWith('tel:')) return; // allow normal phone call

            e.preventDefault();
            const card = exploreBtn.closest('.product-two-card') || exploreBtn.closest('.product-card');
            if (card) {
                openProductDrawer(card);
            }
        }
    });
});
