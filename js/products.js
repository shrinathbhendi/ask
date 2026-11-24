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
        if (hash) {
            if (history.replaceState) {
                history.replaceState(null, null, window.location.pathname + window.location.search);
            }
        }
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

                // Keep URL clean without appending '#' hash
                if (window.location.hash && history.replaceState) {
                    history.replaceState(null, null, window.location.pathname + window.location.search);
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
});
