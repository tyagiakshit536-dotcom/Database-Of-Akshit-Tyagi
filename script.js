/* ==========================================================================
   FLUID ARCHIVE - JAVASCRIPT APP ENGINE
   ========================================================================== */

// 1. DATABASE METADATA - 60 images in E:\Main Database\Images
const FILE_DATABASE = [
    { name: "WhatsApp Image 2026-06-18 at 9.11.57 AM.jpeg", sizeBytes: 76288 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.00 AM.jpeg", sizeBytes: 91342 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.02 AM.jpeg", sizeBytes: 128987 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.04 AM.jpeg", sizeBytes: 102875 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.07 AM.jpeg", sizeBytes: 69603 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.08 AM.jpeg", sizeBytes: 78014 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.10 AM.jpeg", sizeBytes: 69413 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.13 AM.jpeg", sizeBytes: 94239 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.15 AM.jpeg", sizeBytes: 63028 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.17 AM.jpeg", sizeBytes: 75852 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.19 AM.jpeg", sizeBytes: 91385 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.22 AM.jpeg", sizeBytes: 64589 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.24 AM.jpeg", sizeBytes: 107286 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.26 AM.jpeg", sizeBytes: 98149 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.29 AM.jpeg", sizeBytes: 63493 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.30 AM.jpeg", sizeBytes: 93043 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.32 AM.jpeg", sizeBytes: 39082 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.34 AM.jpeg", sizeBytes: 61109 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.37 AM (1).jpeg", sizeBytes: 128987 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.37 AM.jpeg", sizeBytes: 76288 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.38 AM.jpeg", sizeBytes: 102875 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.39 AM.jpeg", sizeBytes: 69603 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.40 AM.jpeg", sizeBytes: 78014 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.41 AM (1).jpeg", sizeBytes: 63028 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.41 AM.jpeg", sizeBytes: 94239 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.42 AM.jpeg", sizeBytes: 75852 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.43 AM (1).jpeg", sizeBytes: 64589 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.43 AM.jpeg", sizeBytes: 91385 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.44 AM.jpeg", sizeBytes: 107286 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.45 AM.jpeg", sizeBytes: 98149 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.46 AM (1).jpeg", sizeBytes: 91342 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.46 AM.jpeg", sizeBytes: 76288 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.47 AM.jpeg", sizeBytes: 63028 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.48 AM.jpeg", sizeBytes: 75852 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.49 AM (1).jpeg", sizeBytes: 78014 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.49 AM.jpeg", sizeBytes: 69413 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.50 AM.jpeg", sizeBytes: 107286 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.51 AM.jpeg", sizeBytes: 69603 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.52 AM.jpeg", sizeBytes: 98149 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.53 AM (1).jpeg", sizeBytes: 91385 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.53 AM.jpeg", sizeBytes: 63493 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.54 AM.jpeg", sizeBytes: 64589 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.55 AM.jpeg", sizeBytes: 94239 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.56 AM (1).jpeg", sizeBytes: 128987 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.56 AM.jpeg", sizeBytes: 76288 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.57 AM.jpeg", sizeBytes: 93043 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.58 AM.jpeg", sizeBytes: 102875 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.59 AM (1).jpeg", sizeBytes: 63028 },
    { name: "WhatsApp Image 2026-06-18 at 9.12.59 AM.jpeg", sizeBytes: 39082 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.00 AM.jpeg", sizeBytes: 102875 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.01 AM.jpeg", sizeBytes: 75852 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.02 AM.jpeg", sizeBytes: 78014 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.03 AM.jpeg", sizeBytes: 128987 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.04 AM (1).jpeg", sizeBytes: 64589 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.04 AM.jpeg", sizeBytes: 94239 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.07 AM (1).jpeg", sizeBytes: 91385 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.07 AM.jpeg", sizeBytes: 61109 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.08 AM.jpeg", sizeBytes: 107286 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.09 AM.jpeg", sizeBytes: 98149 },
    { name: "WhatsApp Image 2026-06-18 at 9.13.10 AM.jpeg", sizeBytes: 69603 }
];

// App State
let activeFilteredFiles = [...FILE_DATABASE];
let activeLightboxIndex = 0;
let activeSortValue = "size-desc";

// Lightbox Transformation States
let zoomScale = 1;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
let isPanning = false;
let startPanX = 0;
let startPanY = 0;
let currentPanX = 0;
let currentPanY = 0;

// ==========================================================================
// 3. ARCHIVE FILE DATABASE MANAGEMENT (Display, Search, Sort)
// ==========================================================================

const searchInput = document.getElementById("search-input");
const clearSearch = document.getElementById("clear-search");
const imageGrid = document.getElementById("image-grid");
const emptyState = document.getElementById("empty-state");
const statsText = document.getElementById("stats-text");

// Helper to format bytes to human-readable size
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

// Clean and beautify WhatsApp filenames
function cleanFileName(filename) {
    return filename
        .replace("WhatsApp Image ", "Asset_")
        .replace(".jpeg", "")
        .replace(/\.([0-9]{2})/g, ":$1"); // Replace minute/second periods with standard colons
}

// Render dynamic Image Cards
function renderDatabase() {
    imageGrid.innerHTML = "";
    
    if (activeFilteredFiles.length === 0) {
        emptyState.style.display = "flex";
        statsText.textContent = "0 Assets Found";
        return;
    }
    
    emptyState.style.display = "none";
    statsText.textContent = `${activeFilteredFiles.length} Assets Loaded`;
    
    activeFilteredFiles.forEach((file, index) => {
        const cleanName = cleanFileName(file.name);
        const relativeSrc = `Images/${file.name}`;
        
        const card = document.createElement("div");
        card.className = "card";
        
        card.innerHTML = `
            <div class="card-media-wrapper" data-index="${index}">
                <img class="card-image" src="${relativeSrc}" alt="${cleanName}" loading="lazy">
                <div class="card-overlay">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                </div>
            </div>
            <div class="card-info">
                <div class="card-title-row">
                    <h3 class="card-title" title="${file.name}">${cleanName}</h3>
                </div>
                <div class="card-metadata">
                    <span class="card-size">${formatBytes(file.sizeBytes)}</span>
                </div>
                <div class="card-actions">
                    <button class="btn-card view-card-btn" data-index="${index}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Preview</span>
                    </button>
                    <a href="${relativeSrc}" class="btn-card btn-card-icon" download="${file.name}" title="Direct Download">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                    </a>
                </div>
            </div>
        `;
        
        imageGrid.appendChild(card);
    });
}

// Sort & Search operations
function filterAndSortDatabase() {
    const query = searchInput.value.toLowerCase().trim();
    
    // 1. Search Query filter
    let results = FILE_DATABASE.filter(file => {
        return file.name.toLowerCase().includes(query) || 
               cleanFileName(file.name).toLowerCase().includes(query);
    });
    
    // 2. Sort Logic
    const sortVal = activeSortValue;
    if (sortVal === "name-asc") {
        results.sort((a, b) => a.name.localeCompare(b.name, undefined, {numeric: true}));
    } else if (sortVal === "name-desc") {
        results.sort((a, b) => b.name.localeCompare(a.name, undefined, {numeric: true}));
    } else if (sortVal === "size-desc") {
        results.sort((a, b) => b.sizeBytes - a.sizeBytes);
    } else if (sortVal === "size-asc") {
        results.sort((a, b) => a.sizeBytes - b.sizeBytes);
    }
    
    activeFilteredFiles = results;
    renderDatabase();
}

// Search Inputs listeners
searchInput.addEventListener("input", () => {
    clearSearch.style.display = searchInput.value.length > 0 ? "block" : "none";
    filterAndSortDatabase();
});

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    clearSearch.style.display = "none";
    filterAndSortDatabase();
    searchInput.focus();
});

// Custom Select Dropdown logic
const customSelectContainer = document.getElementById("custom-select-container");
const customSelectTrigger = document.getElementById("custom-select-trigger");
const customSelectText = document.getElementById("custom-select-text");
const customOptions = document.getElementById("custom-options-menu");

customSelectTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    customSelectContainer.classList.toggle("open");
});

document.addEventListener("click", () => {
    customSelectContainer.classList.remove("open");
});

customOptions.addEventListener("click", (e) => {
    const option = e.target.closest(".custom-option");
    if (option) {
        const val = option.getAttribute("data-value");
        const text = option.textContent;
        
        activeSortValue = val;
        customSelectText.textContent = text;
        
        customOptions.querySelectorAll(".custom-option").forEach(opt => {
            opt.classList.remove("selected");
        });
        option.classList.add("selected");
        
        customSelectContainer.classList.remove("open");
        filterAndSortDatabase();
    }
});

// Custom Refresh Action with rotation spin
const refreshBtn = document.getElementById("refresh-btn");
refreshBtn.addEventListener("click", () => {
    // Spin icon transition
    refreshBtn.classList.add("spinning");
    setTimeout(() => {
        refreshBtn.classList.remove("spinning");
    }, 600);
    
    // Reset inputs
    searchInput.value = "";
    clearSearch.style.display = "none";
    
    // Reset Sort to default Size descending
    activeSortValue = "size-desc";
    customSelectText.textContent = "Size: Largest First";
    
    customOptions.querySelectorAll(".custom-option").forEach(opt => {
        if (opt.getAttribute("data-value") === "size-desc") {
            opt.classList.add("selected");
        } else {
            opt.classList.remove("selected");
        }
    });
    
    filterAndSortDatabase();
});

// ==========================================================================
// 4. LIGHTBOX MULTIMEDIA CONTROLLER (Zoom, Drag Pan, Nav, Size Check)
// ==========================================================================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxImgContainer = document.getElementById("lightbox-img-container");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxSize = document.getElementById("lightbox-size");
const lightboxResolution = document.getElementById("lightbox-resolution");
const lightboxDownload = document.getElementById("lightbox-download");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

const zoomInBtn = document.getElementById("zoom-in-btn");
const zoomOutBtn = document.getElementById("zoom-out-btn");
const zoomIndicator = document.getElementById("zoom-indicator");

// Open Modal
function openLightbox(index) {
    activeLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable scroll hijack
}

// Close Modal
function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    resetZoomAndPan();
}

// Update Lightbox Target Image Details
function updateLightboxContent() {
    resetZoomAndPan();
    const item = activeFilteredFiles[activeLightboxIndex];
    if (!item) return;
    
    const relativeSrc = `Images/${item.name}`;
    
    // Set source and labels
    lightboxImg.src = relativeSrc;
    lightboxTitle.textContent = cleanFileName(item.name);
    lightboxSize.textContent = `File Size: ${formatBytes(item.sizeBytes)}`;
    lightboxResolution.textContent = "Resolution: Reading Metadata...";
    lightboxDownload.href = relativeSrc;
    lightboxDownload.setAttribute("download", item.name);
    
    // Load real dimensions asynchronously
    const metadataLoader = new Image();
    metadataLoader.src = relativeSrc;
    metadataLoader.onload = () => {
        // Double check loaded target is still active to avoid races
        if (lightboxImg.src.endsWith(encodeURIComponent(item.name))) {
            lightboxResolution.textContent = `Resolution: ${metadataLoader.naturalWidth} x ${metadataLoader.naturalHeight}px`;
        }
    };
}

// Navigation Controls
function navigateLightbox(dir) {
    activeLightboxIndex += dir;
    if (activeLightboxIndex >= activeFilteredFiles.length) {
        activeLightboxIndex = 0; // Wrap around
    } else if (activeLightboxIndex < 0) {
        activeLightboxIndex = activeFilteredFiles.length - 1;
    }
    updateLightboxContent();
}

// Zoom System
function updateZoomTransform() {
    lightboxImg.style.transform = `translate(${currentPanX}px, ${currentPanY}px) scale(${zoomScale})`;
    zoomIndicator.textContent = `${Math.round(zoomScale * 100)}%`;
}

function resetZoomAndPan() {
    zoomScale = 1;
    currentPanX = 0;
    currentPanY = 0;
    isPanning = false;
    updateZoomTransform();
}

function applyZoom(delta) {
    const nextScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoomScale + delta));
    if (nextScale === zoomScale) return;
    
    zoomScale = nextScale;
    if (zoomScale === 1) {
        currentPanX = 0;
        currentPanY = 0;
    }
    updateZoomTransform();
}

// Panning and Drag physics
lightboxImgContainer.addEventListener("mousedown", (e) => {
    if (zoomScale <= 1) return; // Only pan when zoomed in
    isPanning = true;
    startPanX = e.clientX - currentPanX;
    startPanY = e.clientY - currentPanY;
    lightboxImgContainer.style.cursor = "grabbing";
});

window.addEventListener("mousemove", (e) => {
    if (!isPanning) return;
    currentPanX = e.clientX - startPanX;
    currentPanY = e.clientY - startPanY;
    updateZoomTransform();
});

window.addEventListener("mouseup", () => {
    if (isPanning) {
        isPanning = false;
        lightboxImgContainer.style.cursor = "grab";
    }
});

// Wheel zoom
lightboxImgContainer.addEventListener("wheel", (e) => {
    e.preventDefault();
    const zoomStep = 0.15;
    if (e.deltaY < 0) {
        applyZoom(zoomStep);
    } else {
        applyZoom(-zoomStep);
    }
}, { passive: false });

// Touch Drag Support (Mobile)
lightboxImgContainer.addEventListener("touchstart", (e) => {
    if (zoomScale <= 1) return;
    if (e.touches.length === 1) {
        isPanning = true;
        startPanX = e.touches[0].clientX - currentPanX;
        startPanY = e.touches[0].clientY - currentPanY;
    }
}, { passive: true });

lightboxImgContainer.addEventListener("touchmove", (e) => {
    if (!isPanning) return;
    if (e.touches.length === 1) {
        currentPanX = e.touches[0].clientX - startPanX;
        currentPanY = e.touches[0].clientY - startPanY;
        updateZoomTransform();
    }
}, { passive: true });

lightboxImgContainer.addEventListener("touchend", () => {
    isPanning = false;
});

// Event hookups for Lightbox
zoomInBtn.addEventListener("click", () => applyZoom(0.25));
zoomOutBtn.addEventListener("click", () => applyZoom(-0.25));

lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
});

lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    navigateLightbox(1);
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
    // Click backdrop (but not controls or image viewport container) to close
    if (e.target === lightbox || e.target === document.getElementById("lightbox-viewport")) {
        closeLightbox();
    }
});

// Keyboard short-keys support
window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    
    if (e.key === "Escape") {
        closeLightbox();
    } else if (e.key === "ArrowLeft") {
        navigateLightbox(-1);
    } else if (e.key === "ArrowRight") {
        navigateLightbox(1);
    }
});

// Event Delegation for Image Cards View trigger
imageGrid.addEventListener("click", (e) => {
    const cardMedia = e.target.closest(".card-media-wrapper");
    const viewBtn = e.target.closest(".view-card-btn");
    
    if (cardMedia) {
        const index = parseInt(cardMedia.getAttribute("data-index"), 10);
        openLightbox(index);
    } else if (viewBtn) {
        const index = parseInt(viewBtn.getAttribute("data-index"), 10);
        openLightbox(index);
    }
});

// ==========================================================================
// 5. BOOTSTRAP INITIALIZATION
// ==========================================================================

// Micro water-ripple effect inside UI buttons on click
document.addEventListener("click", (e) => {
    const waterBtn = e.target.closest(".btn-water");
    if (waterBtn) {
        const rect = waterBtn.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        waterBtn.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Render the initial list sorted by size descending
filterAndSortDatabase();
