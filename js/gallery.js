/**
 * ASK ELEVATORS - GALLERY FILTER & LIGHTBOX JS
 */
document.addEventListener('DOMContentLoaded', function () {
    // --- 1. GALLERY TAB FILTERING ---
    const filterLinks = document.querySelectorAll('#gallery-filter a');
    const galleryItems = document.querySelectorAll('#gallery-grid .masonry-item');

    let visibleItems = [];
    let currentIndex = 0;

    function updateVisibleItems() {
        visibleItems = Array.from(galleryItems).filter(item => {
            return !item.classList.contains('is-hidden') && 
                   !item.classList.contains('gallery-hidden') &&
                   item.style.display !== 'none';
        });
    }

    function applyGalleryFilter(filterValue) {
        galleryItems.forEach(item => {
            const itemCat = item.getAttribute('data-category');
            if (filterValue === 'all' || itemCat === filterValue) {
                item.classList.remove('is-hidden');
                item.classList.remove('gallery-hidden');
                item.style.removeProperty('display');
                item.classList.add('active');
            } else {
                item.classList.add('is-hidden');
                item.classList.add('gallery-hidden');
                item.style.setProperty('display', 'none', 'important');
            }
        });
        updateVisibleItems();
    }

    if (filterLinks.length > 0 && galleryItems.length > 0) {
        filterLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                filterLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter') || 'all';
                applyGalleryFilter(filterValue);
            });
        });

        // Initialize visible items
        updateVisibleItems();

        // Support direct hash linking (e.g. gallery.html#capsule)
        const initialHash = (window.location.hash || '').replace('#', '');
        if (initialHash) {
            const matchingTab = document.querySelector(`#gallery-filter a[data-filter="${initialHash}"]`);
            if (matchingTab) {
                filterLinks.forEach(l => l.classList.remove('active'));
                matchingTab.classList.add('active');
                applyGalleryFilter(initialHash);
            }
        }
    }

    // --- 2. GALLERY LIGHTBOX MODAL ---
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    function openLightbox(index) {
        updateVisibleItems();
        if (visibleItems.length === 0) return;

        currentIndex = (index + visibleItems.length) % visibleItems.length;
        const activeItem = visibleItems[currentIndex];
        const img = activeItem.querySelector('img');
        const title = activeItem.querySelector('h4');
        const desc = activeItem.querySelector('p');

        if (img && lightboxImg) {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || '';
            lightboxImg.title = img.title || img.alt || '';
        }
        if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
        if (lightboxDesc) lightboxDesc.textContent = desc ? desc.textContent : '';

        if (lightbox) {
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
        }
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = '';
    }

    galleryItems.forEach((item) => {
        item.addEventListener('click', function () {
            updateVisibleItems();
            const index = visibleItems.indexOf(this);
            if (index >= 0) {
                openLightbox(index);
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            openLightbox(currentIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            openLightbox(currentIndex + 1);
        });
    }

    document.addEventListener('keydown', function (e) {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
    });
});
