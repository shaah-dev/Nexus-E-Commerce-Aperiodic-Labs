// 📦 OPTIMIZED & RE-VALIDATED PREMIUM PRODUCT DATA STACK (24 ITEMS)
const products = [
    // ─── AUDIO CATEGORY ───
    {
        id: "nexus-ear-1",
        name: "Aperiodic Ear (Studio)",
        price: 16999.00,
        category: "audio",
        description: "Pure ceramic audio drives with active ambient suppression layers.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-audio-pod",
        name: "SoundBlock Modular Cube",
        price: 25490.00,
        category: "audio",
        description: "Wireless spatial acoustic transmitter built into industrial wood structures.",
        image: "https://media.istockphoto.com/id/483979794/photo/speaker-box.webp?a=1&b=1&s=612x612&w=0&k=20&c=jPn9_vHRq5IPWOZIK753dcchzeSa3h3K6EGSsu1ygf0="
    },
    {
        id: "nexus-head-pro",
        name: "Over-Ear Monolith OS",
        price: 38779.00,
        category: "audio",
        description: "Anodized aluminum frame with magnetic memory-foam acoustic seals.",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-buds-matrix",
        name: "Matrix Buds Nano",
        price: 8725.00,
        category: "audio",
        description: "Ultra-lightweight micro enclosures with carbon-nanotube dynamic diaphragm.",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: "nexus-soundbar-linear",
        name: "Linear Stage Soundbar",
        price: 75000.00,
        category: "audio",
        description: "Multi-channel spatial beamforming array housed in single timber core.",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-mic-field",
        name: "Field Capsule Condenser",
        price: 23999.00,
        category: "audio",
        description: "High-gain polar pattern studio capsule for granular acoustic capture.",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-amp-valve",
        name: "Analog Valve Pre-Amp",
        price: 76599.00,
        category: "audio",
        description: "Vacuum tube thermionic emission audio core for signature warm harmonics.",
        image: "https://images.unsplash.com/photo-1776244957134-07b3b1b53662?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YW5hbG9nJTIwdmFsdmUlMjBwcmUlMjBhbXB8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: "nexus-iem-custom",
        name: "Reference IEM Monitors",
        price: 28450.00,
        category: "audio",
        description: "Quad-balanced armature layout with industrial clear-resin isolation.",
        image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=600&q=80"
    },

    // ─── WEARABLES CATEGORY ───
    {
        id: "nexus-watch-4",
        name: "Chrono-Matrix OS // 04",
        price: 33215.00,
        category: "wearables",
        description: "Monolithic titanium casing with high-refresh electronic ink layout.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-ring-1",
        name: "Bio-Matrix Smart Ring",
        price: 19980.00,
        category: "wearables",
        description: "Sub-surface micro telemetry tracking loop with seamless haptic response.",
        image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-glass-hud",
        name: "Optic HUD Smart Frame",
        price: 64710.00,
        category: "wearables",
        description: "Aspheric micro-lens projection frame for floating contextual viewports.",
        image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-band-pulse",
        name: "Pulse Modular Strap",
        price: 8000.00,
        category: "wearables",
        description: "Stretch-knit fluorocarbon elastomer layout focused on metabolic statistics.",
        image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-chrono-classic",
        name: "Monochrome Analog 01",
        price: 42820.00,
        category: "wearables",
        description: "Mechanical automatic sweeping movement inside custom dark ceramic skeleton.",
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-pouch-tech",
        name: "Sling Matrix Tech Pack",
        price: 10460.00,
        category: "wearables",
        description: "X-Pac waterproof laminate build with magnetic Fidlock quick-release tech.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-glove-haptic",
        name: "Tactile Haptic Glove Node",
        price: 37590.00,
        category: "wearables",
        description: "Piezoelectric resistance wire array map for physical virtual workflows.",
        image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-visor-light",
        name: "Spectrum Shade Visor",
        price: 16655.00,
        category: "wearables",
        description: "Photochromic singular shield lens with ultra-light magnesium alloy wings.",
        image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80"
    },

    // ─── CYBER GEAR CATEGORY ───
    {
        id: "nexus-beam-x",
        name: "Cyber-Glow Lightbar",
        price: 9040.00,
        category: "cyber",
        description: "Monitor mounted dynamic bias luminary with async workspace spectrum.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-key-pro",
        name: "Mechanical Terminal Grid",
        price: 15700.00,
        category: "cyber",
        description: "Low profile orthogonal switches with clean un-legend anodized keycaps.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-mouse-zero",
        name: "Zero-Inertia Wireless Mouse",
        price: 13300.00,
        category: "cyber",
        description: "Honeycomb magnesium skeleton chassis weighting 34 grams with optical poller.",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-pad-desk",
        name: "Felted Merino Desk Surface",
        price: 6180.00,
        category: "cyber",
        description: "High-density natural merino wool felt pad with anti-slip silicone backing infrastructure.",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-stand-hub",
        name: "Alloy Monitor Dock Hub",
        price: 2900.00,
        category: "cyber",
        description: "Integrated Thunderbolt 4 hub module forged into precision sandblasted riser block.",
        image: "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-drive-ssd",
        name: "Encrypted Solid State Capsule",
        price: 18560.00,
        category: "cyber",
        description: "IP68 ruggedized enclosure with NVMe architectural pipeline and hardware auth.",
        image: "https://images.unsplash.com/photo-1679139350959-d81218935940?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGVuY3J5cHRlZCUyMHNvbGlkJTIwc3RhdGUlMjBjYXBzdWxlfGVufDB8fDB8fHww"
    },
    {
        id: "nexus-macro-pad",
        name: "OLED Script Macro-Pad",
        price: 12370.00,
        category: "cyber",
        description: "Twelve dynamic scriptable macro switches, each with individual programmable display pixels.",
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "nexus-cable-coil",
        name: "Coiled Core Aviator Cable",
        price: 4299.00,
        category: "cyber",
        description: "Double-sleeved parahawk coil fitted with heavy-duty zinc 4-pin aviator link.",
        image: "https://images.unsplash.com/photo-1680614781360-253b4a16823b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29pbGVkJTIwY29yZSUyMGF2aWF0b3IlMjBjYWJsZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    // ─── EXTRA PREMIUM DECK (AUDIO CATEGORY Addition) ───
    {
        id: "nexus-dac-quantum",
        name: "Quantum Bitstream DAC",
        price: 49200.00,
        category: "audio",
        description: "Pure balanced signal decoder featuring precision crystal oscillator architecture.",
        image: "https://images.unsplash.com/photo-1715890326303-1c27c95ed816?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cXVhbnR1bSUyMGJpdHN0cmVhbSUyMERBQ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: "nexus-speaker-omni",
        name: "Omni-Radiant Glass Tower",
        price: 89999.00,
        category: "audio",
        description: "360-degree acoustic dispersion tube encapsulated in tempered borosilicate glass.",
        image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80"
    },

    // ─── EXTRA PREMIUM DECK (WEARABLES CATEGORY Addition) ───
    {
        id: "nexus-lanyard-id",
        name: "Secure Node Key-Lanyard",
        price: 3499.00,
        category: "wearables",
        description: "Heavy-duty modular webbing integrated with laser-etched tactical alloy clips.",
        image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "nexus-pendant-core",
        name: "Monolith Talisman // Core",
        price: 12500.00,
        category: "wearables",
        description: "CNC machined raw titanium pendant housing a dummy cryptographic micro-chip.",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "nexus-pack-commute",
        name: "Apex Waterproof Shell Backpack",
        price: 24300.00,
        category: "wearables",
        description: "Ballistic nylon exterior shell with customized layout for internal compute blocks.",
        image: "https://images.unsplash.com/photo-1585501954260-372cec60d355?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2F0ZXJwcm9vZiUyMHNoZWxsJTIwYmFja3BhY2t8ZW58MHx8MHx8fDA%3D"
    },

    // ─── EXTRA PREMIUM DECK (CYBER GEAR CATEGORY Addition) ───
    {
        id: "nexus-pad-numpad",
        name: "Mechanical Macro Decapad",
        price: 7890.00,
        category: "cyber",
        description: "Standalone sub-grid hot-swappable numpad featuring individual per-key white LEDs.",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "nexus-stand-laptop",
        name: "Vertical Aluminum Riser Node",
        price: 4650.00,
        category: "cyber",
        description: "Gravity-locking vertical hardware dock sandblasted with high-grade architectural silver matte finish.",
        image: "https://media.istockphoto.com/id/2257028275/photo/vertical-aluminum-shaft-clamp-coupling-side-angle.webp?a=1&b=1&s=612x612&w=0&k=20&c=45OqhxF6J0fnQX4l1bGaVcfod-2ZutgsSKULVxJ2_L4="
    },
    {
        id: "nexus-holder-desk",
        name: "Cable Anchor Matrix Block",
        price: 1899.00,
        category: "cyber",
        description: "Weighted heavy iron-alloy routing block keeping desktop peripheral cables securely aligned.",
        image: "https://images.unsplash.com/photo-1633583828246-575af220bdc1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FibGUlMjBibG9jayUyMGRlc2t0b3B8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: "nexus-lamp-ambient",
        name: "Diffusion Glow Bar // Horiz",
        price: 11200.00,
        category: "cyber",
        description: "Smart linear ambient bar emitting warm-white industrial lighting across desk bases.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: "nexus-mouse-ergonomic",
        name: "Split-Plane Wireless Trackball",
        price: 14500.00,
        category: "cyber",
        description: "Sculpted organic desk control layout optimized for maximum wrist alignment efficiency.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW91c2V8ZW58MHx8MHx8fDA%3D"
    },
    // ─── EXTRA PREMIUM DECK ADDITIONS ───
    {
        id: "nexus-display-epaper",
        name: "Matrix Ink Context-Display",
        price: 18400.00,
        category: "cyber",
        description: "Ultra-thin electronic paper secondary monitor for displaying live system logs and layout metrics.",
        image: "https://images.unsplash.com/photo-1547658718-1cdaa0852790?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29tcHV0ZXIlMjBkaXNwbGF5fGVufDB8fDB8fHww"
    },
    {
        id: "nexus-fob-crypto",
        name: "YubiNode Hardware Auth-Key",
        price: 5200.00,
        category: "wearables",
        description: "Monolithic matte black zinc alloy physical security token with capacitive touch validation sensor.",
        image: "https://images.unsplash.com/photo-1638734255280-8bae834f8297?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dG91Y2glMjB2YWxpZGF0aW9uJTIwc2Vuc29yfGVufDB8fDB8fHww"
    }
];

// SYSTEM ARCHITECTURE GLOBAL STORAGE
let shoppingBag = [];
let currentCategory = 'all';
let activeAuthTab = 'login';
let currentSortEngine = 'default'; // 👈 Sorting track karne ke liye state variable add kiya

// INTERFACE QUERY SELECTORS
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const catalogTitle = document.getElementById('catalog-title');
const productCount = document.getElementById('product-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartPanel = document.getElementById('cart-panel');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartTrigger = document.getElementById('cart-trigger');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartEmptyState = document.getElementById('cart-empty-state');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartBadge = document.getElementById('cart-badge');
const filterButtons = document.querySelectorAll('.filter-btn');
const toast = document.getElementById('toast-notification');

// AUTH DOM REGISTRY
const authTrigger = document.getElementById('auth-trigger');
const authModal = document.getElementById('auth-modal');
const authClose = document.getElementById('auth-close');
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');
const authSubmitBtn = document.getElementById('auth-submit-btn');

// QUICKVIEW DOM REGISTRY
const quickviewModal = document.getElementById('quickview-modal');
const quickviewClose = document.getElementById('quickview-close');
const qvImage = document.getElementById('qv-image');
const qvCategory = document.getElementById('qv-category');
const qvName = document.getElementById('qv-name');
const qvPrice = document.getElementById('qv-price');
const qvDesc = document.getElementById('qv-desc');
const qvAddBtn = document.getElementById('qv-add-btn');

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initializeControllers();
});

function initializeControllers() {
    // Cart Toggle Elements
    cartTrigger.addEventListener('click', toggleCart);
    cartClose.addEventListener('click', toggleCart);
    cartBackdrop.addEventListener('click', toggleCart);

    // Auth Modal Controllers
    authTrigger.addEventListener('click', () => authModal.classList.add('modal-active'));
    authClose.addEventListener('click', () => authModal.classList.remove('modal-active'));
    tabLogin.addEventListener('click', () => shiftAuthTab('login'));
    tabRegister.addEventListener('click', () => shiftAuthTab('register'));

    // Quick View Dismissals
    quickviewClose.addEventListener('click', () => quickviewModal.classList.remove('modal-active'));

    // Reactive Search Pipeline
    searchInput.addEventListener('input', () => renderProducts());

    // ⚡ Reactive Sorting Dropdown Listener (Injected here)
    const sortEngine = document.getElementById('sort-engine');
    if (sortEngine) {
        sortEngine.addEventListener('change', (e) => {
            currentSortEngine = e.target.value;
            renderProducts();
        });
    }

    // Category Button Engine
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active-filter'));
            e.target.classList.add('active-filter');
            currentCategory = e.target.getAttribute('data-category');
            renderProducts();
        });
    });

    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (shoppingBag.length === 0) return triggerToast("// REQ_ABORTED: BAG_EMPTY");
        triggerToast("// COMPILING_TRANSACTION_CHANNELS...");
        setTimeout(() => {
            alert("🔒 Secure Routing Finalized!");
            shoppingBag = [];
            updateCartUI();
            toggleCart();
        }, 800);
    });
}

// ─── RENDERING GRAPHICS LAYER (UPGRADED WITH SORT CAPABILITIES) ───
function renderProducts() {
    productGrid.innerHTML = '';
    const query = searchInput.value.toLowerCase().trim();

    // Secondary Filter Chains
    let filtered = currentCategory === 'all' ? [...products] : products.filter(p => p.category === currentCategory);
    if (query !== '') {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
    }

    // ⚡ Sorting Layer Logic
    if (currentSortEngine === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSortEngine === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSortEngine === 'alpha-az') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    catalogTitle.textContent = `// DESKTOP_CATALOG (${currentCategory.toUpperCase()})`;
    productCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'ITEM' : 'ITEMS'}`;

    if (filtered.length === 0) {
        productGrid.innerHTML = `<div class="col-span-full py-12 text-center text-xs font-mono text-studioMuted">// NO_DEVICES_FOUND_MATCHING_PARAMETERS</div>`;
        return;
    }

    filtered.forEach((product, idx) => {
        const itemCard = document.createElement('div');
        itemCard.className = 'product-card group flex flex-col justify-between border border-studioBorder/20 p-4 bg-studioGray/10 hover:bg-studioGray/30 transition-all duration-300';
        itemCard.style.animationDelay = `${idx * 40}ms`;

        itemCard.innerHTML = `
            <div onclick="openQuickView('${product.id}')" class="cursor-pointer">
                <div class="product-image-container relative aspect-square w-full overflow-hidden bg-studioGray/40 border border-studioBorder/20">
                    <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover mix-blend-luminosity group-hover:mix-blend-normal">
                    <span class="absolute top-2 left-2 bg-studioBlack/70 text-studioMuted border border-studioBorder/40 px-1.5 py-0.5 text-[8px] font-mono tracking-wider">// VIEW_SPECS</span>
                </div>
                <div class="mt-4 flex justify-between items-start">
                    <div>
                        <h3 class="text-[11px] font-medium tracking-wide text-studioWhite uppercase">${product.name}</h3>
                        <p class="mt-1 text-[11px] text-studioMuted font-light leading-relaxed max-w-[200px]">${product.description}</p>
                    </div>
                    <p class="text-[11px] font-mono text-studioWhite">₹${product.price.toLocaleString('en-IN')}</p>
                </div>
            </div>
            <button onclick="addToBag('${product.id}')" class="mt-4 w-full border border-studioBorder/60 py-2 text-[10px] tracking-widest font-mono text-studioMuted uppercase hover:text-studioBlack hover:bg-studioWhite hover:border-studioWhite transition-all rounded-none">
                ADD_TO_BAG
            </button>
        `;
        productGrid.appendChild(itemCard);
    });
}

// ─── SHOPPING CONTROLS SYSTEM ───
window.addToBag = function(id) {
    const targetItem = products.find(p => p.id === id);
    const inBag = shoppingBag.find(item => item.id === id);

    if (inBag) {
        inBag.quantity += 1;
    } else {
        shoppingBag.push({ ...targetItem, quantity: 1 });
    }
    updateCartUI();
    triggerToast(`// INITIALIZED: ${targetItem.name.toUpperCase()}_ADDED`);
};

function updateCartUI() {
    const total = shoppingBag.reduce((sum, i) => sum + i.quantity, 0);
    cartBadge.textContent = total;
    total > 0 ? cartBadge.classList.remove('opacity-0') : cartBadge.classList.add('opacity-0');

    cartItemsContainer.innerHTML = '';
    if (shoppingBag.length === 0) {
        cartEmptyState.style.display = 'flex';
        cartSubtotal.textContent = "₹0.00"; // Dynamic currency consistency
        return;
    }

    cartEmptyState.style.display = 'none';
    let subValue = 0;

    shoppingBag.forEach(item => {
        subValue += item.price * item.quantity;
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between border-b border-studioBorder/30 pb-3 font-mono text-xs';
        row.innerHTML = `
            <div class="flex items-center space-x-3">
                <img src="${item.image}" class="h-10 w-10 object-cover border border-studioBorder/40 mix-blend-luminosity">
                <div>
                    <h4 class="text-[10px] text-studioWhite uppercase font-sans font-medium">${item.name}</h4>
                    <p class="text-[9px] text-studioMuted">₹${item.price.toLocaleString('en-IN')}</p>
                </div>
            </div>
            <div class="flex items-center border border-studioBorder text-[10px]">
                <button onclick="adjustBagQty('${item.id}', -1)" class="px-2 py-0.5 text-studioMuted hover:text-studioWhite">-</button>
                <span class="px-1 text-studioWhite">${item.quantity}</span>
                <button onclick="adjustBagQty('${item.id}', 1)" class="px-2 py-0.5 text-studioMuted hover:text-studioWhite">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });
    cartSubtotal.textContent = `₹${subValue.toLocaleString('en-IN')}`;
}

window.adjustBagQty = function(id, delta) {
    const target = shoppingBag.find(i => i.id === id);
    if (!target) return;
    target.quantity += delta;
    if (target.quantity <= 0) shoppingBag = shoppingBag.filter(i => i.id !== id);
    updateCartUI();
};

function toggleCart() {
    const open = !cartSidebar.classList.contains('pointer-events-none');
    if (open) {
        cartPanel.classList.add('translate-x-full');
        cartBackdrop.classList.add('opacity-0');
        setTimeout(() => { cartSidebar.classList.add('pointer-events-none'); }, 400);
    } else {
        cartSidebar.classList.remove('pointer-events-none');
        setTimeout(() => {
            cartPanel.classList.remove('translate-x-full');
            cartBackdrop.classList.remove('opacity-0');
        }, 10);
    }
}

// ─── MODAL CONTROLLERS (QUICK VIEW & AUTH) ───
window.openQuickView = function(id) {
    const prod = products.find(p => p.id === id);
    qvImage.src = prod.image;
    qvCategory.textContent = `// CATEGORY_${prod.category.toUpperCase()}`;
    qvName.textContent = prod.name;
    qvPrice.textContent = `₹${prod.price.toLocaleString('en-IN')}`; // Uniform local mapping
    qvDesc.textContent = prod.description;
    qvAddBtn.setAttribute('onclick', `addToBag('${prod.id}'); quickviewModal.classList.remove('modal-active');`);
    quickviewModal.classList.add('modal-active');
};

function shiftAuthTab(tab) {
    activeAuthTab = tab;
    if (tab === 'login') {
        tabLogin.className = "text-studioWhite border-b border-studioWhite pb-3 -mb-[13px]";
        tabRegister.className = "";
        authSubmitBtn.textContent = "ACCESS_CORE";
    } else {
        tabRegister.className = "text-studioWhite border-b border-studioWhite pb-3 -mb-[13px]";
        tabLogin.className = "";
        authSubmitBtn.textContent = "REGISTER_IDENTITY";
    }
}

window.handleAuthSubmit = function(e) {
    e.preventDefault();
    triggerToast(`// AUTH_SUCCESS: IDENTITY_VERIFIED`);
    authModal.classList.remove('modal-active');
};

function triggerToast(msg) {
    toast.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-2');
    }, 2000);
}