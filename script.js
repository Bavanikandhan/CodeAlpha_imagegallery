// DOM Elements
const galleryItems = document.querySelectorAll('.gallery-item');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentIndex = 0;
let visibleItems = [];

// Initialize gallery
function initGallery() {
    updateVisibleItems();
    setupEventListeners();
}

// Update visible items based on current filter
function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
}

// Setup all event listeners
function setupEventListeners() {
    // Filter buttons click event
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Gallery items click event for lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });
    
    // Lightbox navigation events
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    
    // Close lightbox on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);
}

// Handle filter button click
function handleFilterClick(e) {
    const filter = e.target.dataset.filter;
    
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter gallery items
    galleryItems.forEach(item => {
        const category = item.dataset.category;
        
        if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            item.style.animation = 'none';
            item.offsetHeight; // Trigger reflow
            item.style.animation = 'slideIn 0.4s ease';
        } else {
            item.classList.add('hidden');
        }
    });
    
    updateVisibleItems();
}

// Open lightbox
function openLightbox(index) {
    // Find the visible item index
    const visibleIndex = visibleItems.findIndex(item => item === galleryItems[index]);
    currentIndex = visibleIndex !== -1 ? visibleIndex : 0;
    
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Update lightbox content
function updateLightboxContent() {
    const item = visibleItems[currentIndex];
    const img = item.querySelector('img');
    const overlay = item.querySelector('.overlay');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = overlay.querySelector('h3').textContent;
    lightboxCategory.textContent = overlay.querySelector('p').textContent;
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Show previous image
function showPrevImage() {
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxContent();
}

// Show next image
function showNextImage() {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightboxContent();
}

// Handle keyboard navigation
function handleKeyboard(e) {
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            showPrevImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initGallery);
