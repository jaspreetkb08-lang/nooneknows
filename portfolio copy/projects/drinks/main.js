// ==========================================
// 🥤 Dynamic Product Data
// ==========================================
const products = [
    {
        id: "mango",
        name: "Cream Mango",
        subName: "Pure sunshine.",
        price: "₹120",
        description: "Rich in Vitamin C - No preservatives - 100% fruit",
        folderPath: "images/mango",
        frameCount: 200,
        imagePrefix: "ezgif-frame-",
        imageExtension: ".jpg",
        imagePadLength: 3,
        themeColor: "#FFB74D",
        gradient: "linear-gradient(135deg, #FFB74D 0%, #FFA726 100%)",
        features: ["Rich in Vitamin C", "No preservatives", "100% fruit"],
        stats: [{ label: "Sugar", val: "0g" }, { label: "Water", val: "0%" }, { label: "Pulp", val: "100%" }],
        section1: { title: "Cream Mango.", subtitle: "Pure sunshine." },
        section2: { title: "Bursting with fresh mango.", subtitle: "Hand-picked Alphonso mangoes, perfectly ripened under the summer sun." },
        section3: { title: "Vitamin-packed refreshment.", subtitle: "A natural energy boost that revitalizes your body and mind instantly." },
        section4: { title: "Made from fruit, not concentrate.", subtitle: "" },
        detailsSection: {
            title: "The King of Fruits",
            description: "Our Cream Mango juice uses only the finest Ratnagiri Alphonso mangoes. Known for their rich sweetness and vibrant color, these mangoes are cold-pressed within hours of harvest to preserve every drop of nutrient-rich goodness. It's not just juice; it's a liquid gold experience.",
            tag: "Farm to Bottle"
        },
        buyNowSection: {
            price: "₹120",
            unit: "per 300ml bottle",
            processingParams: ["Cold Pressed", "Never Heated", "HPP Treated"],
            deliveryPromise: "Next-day delivery available in metro cities. Chilled packaging ensures peak freshness.",
            returnPolicy: "100% Satisfaction Guarantee. Not happy? We'll replace it, no questions asked."
        }
    },
    {
        id: "chocolate",
        name: "Dutch Chocolate",
        subName: "Velvety smooth.",
        price: "₹140",
        description: "Premium Cocoa - Almond Milk base - Plant Protein",
        folderPath: "images/choco",
        frameCount: 200,
        imagePrefix: "ezgif-frame-",
        imageExtension: ".png",
        imagePadLength: 3,
        themeColor: "#8D6E63",
        gradient: "linear-gradient(135deg, #8D6E63 0%, #5D4037 100%)",
        features: ["Premium Cocoa", "Almond Milk", "Plant Protein"],
        stats: [{ label: "Dairy", val: "0%" }, { label: "Protein", val: "12g" }, { label: "Cocoa", val: "100%" }],
        section1: { title: "Dutch Chocolate.", subtitle: "Velvety smooth." },
        section2: { title: "Decadence redefined.", subtitle: "Rich, dark cocoa blended with creamy almond milk for a guilt-free treat." },
        section3: { title: "Plant-powered energy.", subtitle: "Loaded with natural plant protein to fuel your active lifestyle." },
        section4: { title: "Indulgence without compromise.", subtitle: "" },
        detailsSection: {
            title: "Ethically Sourced Cocoa",
            description: "We source our cocoa from sustainable farms in Ghana, ensuring fair wages and premium quality. Blended with our house-made almond milk, this drink offers a silky texture that rivals traditional dairy shakes, but with zero cholesterol and 100% plant-based goodness.",
            tag: "Sustainability First"
        },
        buyNowSection: {
            price: "₹140",
            unit: "per 300ml bottle",
            processingParams: ["Plant Based", "Cold Blended", "Dairy Free"],
            deliveryPromise: "Shipped in insulated eco-friendly coolers. Keeps perfectly cold for 48 hours.",
            returnPolicy: "Taste the difference or get your money back."
        }
    },
    {
        id: "pomegranate",
        name: "Ruby Pomegranate",
        subName: "Antioxidant powerhouse.",
        price: "₹150",
        description: "Heart Healthy - Cold Pressed - Immunity Booster",
        folderPath: "images/pom",
        frameCount: 200,
        imagePrefix: "ezgif-frame-",
        imageExtension: ".png",
        imagePadLength: 3,
        themeColor: "#E57373",
        gradient: "linear-gradient(135deg, #E57373 0%, #C62828 100%)",
        features: ["Heart Healthy", "Cold Pressed", "Immunity Booster"],
        stats: [{ label: "Additives", val: "0%" }, { label: "Vitamins", val: "A,C,K" }, { label: "Purity", val: "100%" }],
        section1: { title: "Ruby Pomegranate.", subtitle: "Nature's jewel." },
        section2: { title: "Explosion of flavor.", subtitle: "Freshly pressed pomegranate arils delivering a tart and sweet sensation." },
        section3: { title: "Heart healthy goodness.", subtitle: "Packed with powerful antioxidants to protect and rejuvenate." },
        section4: { title: "Pure juice, pure life.", subtitle: "" },
        detailsSection: {
            title: "The Ruby Elixir",
            description: "Each bottle contains the juice of over 1 kg of premium pomegranates. We use a gentle pressing method to extract the juice from the arils without crushing the bitter pith. This results in a sweet, complex flavor profile that is unmatched by commercial concentrates.",
            tag: "Cold Crafted"
        },
        buyNowSection: {
            price: "₹150",
            unit: "per 300ml bottle",
            processingParams: ["Cold Pressed", "Oxidation Shield", "No Additives"],
            deliveryPromise: "Direct from the pressery to your doorstep. Guaranteed fresh upon arrival.",
            returnPolicy: "Damaged in transit? Instant replacement available."
        }
    }
];

let currentIndex = 0;
let loadedImages = {};
let isPreloading = false;

// Base path is completely relative to solve system file:// and routing gotchas out-of-the-box
let baseDir = "./";

// ==========================================
// 🎨 Elements & Canvas setup
// ==========================================
const canvas = document.getElementById("bottle-canvas");
const ctx = canvas.getContext("2d");
const scrollShowcase = document.getElementById("scroll-showcase");

// ==========================================
// 🔄 Image Preloading logic
// ==========================================
function getFileName(product, index) {
    let numStr = index.toString();
    if (product.imagePadLength > 0) {
        numStr = numStr.padStart(product.imagePadLength, '0');
    }
    return `${product.imagePrefix}${numStr}${product.imageExtension}`;
}

function preloadProductImages(product, callback) {
    const id = product.id;
    if (loadedImages[id]) {
        if (callback) callback(loadedImages[id]);
        return;
    }

    isPreloading = true;
    const imagesArray = [];
    let loadedCount = 0;
    const totalFrames = product.frameCount;

    for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        imagesArray.push(img); // Push immediately to preserve array slots and avoid cached sync race conditions
        
        img.onload = () => {
            loadedCount++;
            if (i === 1) {
                // Instantly resize and draw the first frame when loaded to avoid blank canvas!
                resizeCanvas();
                requestAnimationFrame(() => drawFrame(imagesArray, 0));
            }
            if (loadedCount === totalFrames) {
                loadedImages[id] = imagesArray;
                isPreloading = false;
                if (callback) callback(imagesArray);
            }
        };

        img.onerror = () => {
            loadedCount++;
            if (loadedCount === totalFrames) {
                loadedImages[id] = imagesArray;
                isPreloading = false;
                if (callback) callback(imagesArray);
            }
        };

        // Set src LAST so that the onload event is triggered cleanly even if loaded instantly from cache
        img.src = `${baseDir}${product.folderPath}/${getFileName(product, i)}`;
    }
}

// ==========================================
// 📐 High-Performance Canvas Resizer
// ==========================================
function resizeCanvas() {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Draw current active frame immediately after resizing
    const product = products[currentIndex];
    const imagesArray = loadedImages[product.id];
    if (imagesArray && imagesArray.length === product.frameCount) {
        let progress = 0;
        if (scrollShowcase) {
            const scrollRect = scrollShowcase.getBoundingClientRect();
            const totalScrollableDistance = scrollRect.height - window.innerHeight;
            if (totalScrollableDistance > 0) {
                const scrolled = -scrollRect.top;
                progress = Math.min(1, Math.max(0, scrolled / totalScrollableDistance));
            }
        }
        const frameIndex = Math.min(
            product.frameCount - 1,
            Math.max(0, Math.floor(progress * product.frameCount))
        );
        drawFrame(imagesArray, frameIndex);
    }
}

// ==========================================
// 🖌️ Drawing canvas frames
// ==========================================
function drawFrame(imagesArray, index) {
    const product = products[currentIndex];
    if (!canvas || !imagesArray || imagesArray.length !== product.frameCount) return;

    const img = imagesArray[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    // Reset transform scale and clear canvas
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const imgAspect = img.width / img.height;
    const canvasAspect = rect.width / rect.height;

    let drawWidth = rect.width;
    let drawHeight = rect.height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgAspect > canvasAspect) {
        drawWidth = rect.width;
        drawHeight = rect.width / imgAspect;
        offsetY = (rect.height - drawHeight) / 2;
    } else {
        drawHeight = rect.height;
        drawWidth = rect.height * imgAspect;
        offsetX = (rect.width - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

// ==========================================
// 📜 Robust Manual Scroll Listener
// ==========================================
function handleScroll() {
    if (!scrollShowcase) return;
    
    const rect = scrollShowcase.getBoundingClientRect();
    const containerHeight = rect.height;
    const viewportHeight = window.innerHeight;
    
    const totalScrollableDistance = containerHeight - viewportHeight;
    if (totalScrollableDistance <= 0) return;
    
    const scrolled = -rect.top;
    const progress = Math.min(1, Math.max(0, scrolled / totalScrollableDistance));
    
    // 1. Text fades & offsets based on progress
    updateTextOverlays(progress);

    // 2. Draw canvas frame
    const product = products[currentIndex];
    const imagesArray = loadedImages[product.id];
    
    if (imagesArray && imagesArray.length === product.frameCount) {
        const frameIndex = Math.min(
            product.frameCount - 1,
            Math.max(0, Math.floor(progress * product.frameCount))
        );
        requestAnimationFrame(() => drawFrame(imagesArray, frameIndex));
    }
}

// ==========================================
// ✍️ Text Overlay animations (Framer Motion replica)
// ==========================================
function updateTextOverlays(progress) {
    const sec1 = document.getElementById("text-sec-1");
    const sec2 = document.getElementById("text-sec-2");
    const sec3 = document.getElementById("text-sec-3");
    const sec4 = document.getElementById("text-sec-4");

    // Helper to set opacity and translate offsets smoothly
    function setSecState(el, opacity, y) {
        if (!el) return;
        el.style.opacity = opacity;
        el.style.transform = `translateY(${y}px)`;
        if (opacity > 0) {
            el.style.pointerEvents = "auto";
        } else {
            el.style.pointerEvents = "none";
        }
    }

    // Stage 1 (Hero Title): 0 to 0.2
    if (progress <= 0.1) {
        setSecState(sec1, 1, 0);
    } else if (progress > 0.1 && progress < 0.2) {
        const p = (progress - 0.1) / 0.1; // 0 to 1
        setSecState(sec1, 1 - p, -p * 50);
    } else {
        setSecState(sec1, 0, -50);
    }

    // Stage 2: 0.25 to 0.45
    if (progress < 0.2) {
        setSecState(sec2, 0, 50);
    } else if (progress >= 0.2 && progress < 0.25) {
        const p = (progress - 0.2) / 0.05; // 0 to 1
        setSecState(sec2, p, 50 - p * 50);
    } else if (progress >= 0.25 && progress <= 0.4) {
        setSecState(sec2, 1, 0);
    } else if (progress > 0.4 && progress < 0.45) {
        const p = (progress - 0.4) / 0.05; // 0 to 1
        setSecState(sec2, 1 - p, -p * 50);
    } else {
        setSecState(sec2, 0, -50);
    }

    // Stage 3: 0.5 to 0.7
    if (progress < 0.45) {
        setSecState(sec3, 0, 50);
    } else if (progress >= 0.45 && progress < 0.5) {
        const p = (progress - 0.45) / 0.05; // 0 to 1
        setSecState(sec3, p, 50 - p * 50);
    } else if (progress >= 0.5 && progress <= 0.65) {
        setSecState(sec3, 1, 0);
    } else if (progress > 0.65 && progress < 0.7) {
        const p = (progress - 0.65) / 0.05; // 0 to 1
        setSecState(sec3, 1 - p, -p * 50);
    } else {
        setSecState(sec3, 0, -50);
    }

    // Stage 4: 0.75 to 1.0
    if (progress < 0.7) {
        setSecState(sec4, 0, 50);
    } else if (progress >= 0.7 && progress < 0.75) {
        const p = (progress - 0.7) / 0.05; // 0 to 1
        setSecState(sec4, p, 50 - p * 50);
    } else {
        setSecState(sec4, 1, 0);
    }
}

// ==========================================
// 🔄 Dynamic Flavor Switcher
// ==========================================
function setFlavor(index) {
    if (index < 0 || index >= products.length || index === currentIndex) return;
    
    // 1. Update active dots
    document.querySelectorAll('[id^="dot-"]').forEach(d => {
        d.className = "w-4 h-4 rounded-full transition-all opacity-40 hover:opacity-100";
    });
    const activeDot = document.getElementById(`dot-${index}`);
    if (activeDot) {
        activeDot.className = "w-4 h-4 rounded-full transition-all scale-150 ring-2 ring-offset-2 ring-orange-500";
    }

    currentIndex = index;
    const p = products[currentIndex];

    // 2. Preload & Redraw the new flavor
    preloadProductImages(p, (images) => {
        handleScroll();
    });

    // 3. Smooth fade-in updates for HTML Content
    updateUIContent(p);

    // 4. Scroll back to top to experience the animation
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateUIContent(p) {
    // Colors
    document.documentElement.style.setProperty("--theme-color", p.themeColor);
    
    // Header & Next Flavor
    const nextIndex = (currentIndex + 1) % products.length;
    const nextProduct = products[nextIndex];
    document.getElementById("next-flavor-title").innerText = nextProduct.name;

    // Text Overlays
    document.getElementById("hero-title").innerText = p.section1.title;
    document.getElementById("hero-subtitle").innerText = p.section1.subtitle;
    document.getElementById("sec2-title").innerText = p.section2.title;
    document.getElementById("sec2-subtitle").innerText = p.section2.subtitle;
    document.getElementById("sec3-title").innerText = p.section3.title;
    document.getElementById("sec3-subtitle").innerText = p.section3.subtitle;
    document.getElementById("sec4-title").innerText = p.section4.title;
    document.getElementById("sec4-subtitle").innerText = p.section4.subtitle;

    // Details Panel
    const tag = document.getElementById("details-tag");
    tag.innerText = p.detailsSection.tag;
    tag.style.color = p.themeColor;
    document.getElementById("details-title").innerText = p.detailsSection.title;
    document.getElementById("details-desc").innerText = p.detailsSection.description;
    
    // Details Stats
    document.getElementById("stat-1-val").innerText = p.stats[0].val;
    document.getElementById("stat-1-label").innerText = p.stats[0].label;
    document.getElementById("stat-2-val").innerText = p.stats[1].val;
    document.getElementById("stat-2-label").innerText = p.stats[1].label;
    document.getElementById("stat-3-val").innerText = p.stats[2].val;
    document.getElementById("stat-3-label").innerText = p.stats[2].label;

    // Premium Card Glow
    document.getElementById("card-glow").style.backgroundColor = p.themeColor;

    // Buy Panel Glow & Details
    document.getElementById("buy-bg-glow").style.background = p.gradient;
    document.getElementById("buy-title").innerText = `Experience ${p.name}`;
    
    const priceColorEl = document.getElementById("buy-price");
    priceColorEl.innerText = p.price;
    priceColorEl.style.color = p.themeColor;
    
    document.getElementById("buy-unit").innerText = p.buyNowSection.unit;
    document.getElementById("buy-delivery").innerText = p.buyNowSection.deliveryPromise;
    
    const cartBtn = document.getElementById("add-to-cart-btn");
    cartBtn.innerText = `Add to Cart — ${p.price}`;
    cartBtn.style.backgroundColor = p.themeColor;

    // Buy Specs
    const paramsContainer = document.getElementById("buy-params");
    paramsContainer.innerHTML = p.buyNowSection.processingParams.map(param => 
        `<span class="px-6 py-2 rounded-full border border-neutral-700 bg-neutral-800/50 backdrop-blur-md text-sm font-semibold tracking-wider">${param}</span>`
    ).join('');

    // Checklist Card details
    const featuresContainer = document.getElementById("features-list");
    featuresContainer.innerHTML = p.features.map(feat => 
        `<li class="flex items-start gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="shrink-0 mt-1" style="color: ${p.themeColor}"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-lg font-medium text-neutral-700 dark:text-neutral-200">${feat}</span>
        </li>`
    ).join('');
}

// ==========================================
// 🧭 Cycle Navigation functions
// ==========================================
function nextFlavor() {
    const nextIndex = (currentIndex + 1) % products.length;
    setFlavor(nextIndex);
}

function prevFlavor() {
    const prevIndex = (currentIndex - 1 + products.length) % products.length;
    setFlavor(prevIndex);
}

function resetFlavor() {
    setFlavor(0);
}

// ==========================================
// 🚀 Initializer
// ==========================================
window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", resizeCanvas);

// Initialize with the Mango flavor
document.addEventListener("DOMContentLoaded", () => {
    const p = products[currentIndex];
    
    // Initial color setup
    document.documentElement.style.setProperty("--theme-color", p.themeColor);
    
    preloadProductImages(p, (images) => {
        resizeCanvas();
        handleScroll();
    });
});
