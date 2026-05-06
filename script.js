// ========== 📦 DATA PRODUK (50 ITEM) ==========
// 🔧 GAMPANG DIGANTI: ubah nama, harga ecer (hargaNormal), dan gambar

const products = [
    { id: 1, nama: "Rendang Sapi", hargaNormal: 25000, gambar: "https://drive.google.com/uc?export=view&id=1BV_E1xWo5gBdWUN6FYzADGm7n8Zkjbje" },
    { id: 2, nama: "Sate Ayam", hargaNormal: 22000, gambar: "https://drive.google.com/uc?export=view&id=1crNGWGCUUKbN4DKSepuZJ1FgyPxoXvxn" },
    { id: 3, nama: "Rawon", hargaNormal: 20000, gambar: "https://drive.google.com/uc?export=view&id=1fwkaAX-At7pi5jZn2wFc-4OAQZFN7fEr" },
    { id: 4, nama: "Gule Kambing", hargaNormal: 28000, gambar: "https://drive.google.com/uc?export=view&id=1zBvCKxw0_E_DJ-KvYG_mwtsUk4vtFPXG" },
    { id: 5, nama: "Opor Ayam", hargaNormal: 20000, gambar: "https://drive.google.com/uc?export=view&id=1s_ldpKZAOZ2K7_thv7tbaInE83ph09Bs" },
    { id: 6, nama: "Pempek", hargaNormal: 18000, gambar: "https://drive.google.com/uc?export=view&id=1JIw6olRUQJiYBIjmzUVnaa_lkEGyKrFr" },
    { id: 7, nama: "Lumpia", hargaNormal: 15000, gambar: "https://drive.google.com/uc?export=view&id=18qLELD_WboVr1NGwnccd7W_dSU91WgmN" },
    { id: 8, nama: "Siomay", hargaNormal: 17000, gambar: "https://drive.google.com/uc?export=view&id=1brzTPmbXCV-U3p5LEFfxvr4xTwmDgt5q" },
    { id: 9, nama: "Bakso Urat", hargaNormal: 22000, gambar: "https://drive.google.com/uc?export=view&id=19oA5g6B5zWCeWxDErpdZP1UBWWasXZk9" },
    { id: 10, nama: "Mie Aceh", hargaNormal: 21000, gambar: "https://drive.google.com/uc?export=view&id=1djaVD2E5HNPRgPG1nK4cN_LDGSlAOAkI" }
];

// Lanjutkan hingga 50 produk (Anda bisa copy paste dan ubah sesuai kebutuhan)
for (let i = 11; i <= 50; i++) {
    products.push({
        id: i,
        nama: `Produk Nusantara ${i}`,
        hargaNormal: 15000 + (i * 500),
        gambar: `https://drive.google.com/uc?export=view&id=1ASdUvFvEUT_Vwr4QJwiXBW1dvfhHMVgF`
    });
}

// State
let cart = {};
let currentTier = "ecer";
let multiplier = 1;

function getPrice(product) {
    return Math.floor(product.hargaNormal * multiplier);
}

function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    grid.innerHTML = "";
    products.forEach(p => {
        const price = getPrice(p);
        const qty = cart[p.id] || 0;
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img class="product-img" src="${p.gambar}" alt="${p.nama}" onerror="this.src='https://placehold.co/200x200?text=NisoFood'">
            <div class="product-name">${p.nama}</div>
            <div class="product-price">Rp ${price.toLocaleString()}</div>
            <div class="cart-controls" style="display:flex; justify-content:center; gap:15px; margin-top:12px;">
                <button class="minus-btn" data-id="${p.id}" style="background:#c0392b; color:white; width:32px; height:32px; border-radius:50%; border:none; font-size:1.3rem;">-</button>
                <span style="font-size:1.1rem; font-weight:bold; min-width:30px;">${qty}</span>
                <button class="plus-btn" data-id="${p.id}" style="background:#2e7d32; color:white; width:32px; height:32px; border-radius:50%; border:none; font-size:1.3rem;">+</button>
            </div>
        `;
        grid.appendChild(card);
    });
    attachProductEvents();
}

function attachProductEvents() {
    document.querySelectorAll(".minus-btn").forEach(btn => {
        btn.onclick = () => {
            const id = parseInt(btn.dataset.id);
            if (cart[id] > 0) cart[id]--;
            if (cart[id] === 0) delete cart[id];
            updateAll();
        };
    });
    document.querySelectorAll(".plus-btn").forEach(btn => {
        btn.onclick = () => {
            const id = parseInt(btn.dataset.id);
            cart[id] = (cart[id] || 0) + 1;
            updateAll();
        };
    });
}

function updateAll() {
    updateCartUI();
    if (document.getElementById("productGrid")) renderProducts();
    updateCartCount();
    saveToLocal();
}

function updateCartUI() {
    const container = document.getElementById("cartItemsList");
    if (!container) return;
    let total = 0;
    let html = "";
    for (let id in cart) {
        const prod = products.find(p => p.id == id);
        if (prod) {
            const qty = cart[id];
            const price = getPrice(prod);
            const subtotal = price * qty;
            total += subtotal;
            html += `<div class="cart-item" style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #eee;">${prod.nama} x${qty} = Rp ${subtotal.toLocaleString()}</div>`;
        }
    }
    container.innerHTML = html || "<p>Keranjang kosong</p>";
    const totalEl = document.getElementById("cartTotal");
    if (totalEl) totalEl.innerText = `Total: Rp ${total.toLocaleString()}`;
}

function updateCartCount() {
    const count = Object.values(cart).reduce((a,b) => a+b, 0);
    const spans = document.querySelectorAll("#cartCount");
    spans.forEach(s => s.innerText = count);
}

function saveToLocal() {
    localStorage.setItem("nisofood_cart", JSON.stringify(cart));
    localStorage.setItem("nisofood_tier", currentTier);
}

function loadFromLocal() {
    const savedCart = localStorage.getItem("nisofood_cart");
    if (savedCart) cart = JSON.parse(savedCart);
    const savedTier = localStorage.getItem("nisofood_tier");
    if (savedTier) setTier(savedTier);
}

function setTier(tier) {
    currentTier = tier;
    multiplier = tier === "ecer" ? 1 : (tier === "reseller" ? 0.92 : 0.85);
    document.querySelectorAll(".price-card").forEach(card => {
        if (card.dataset.tier === tier) card.classList.add("selected");
        else card.classList.remove("selected");
    });
    updateAll();
}

function checkoutToWA() {
    if (Object.keys(cart).length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }
    let totalQty = 0;
    let detail = "";
    let grandTotal = 0;
    for (let id in cart) {
        const prod = products.find(p => p.id == id);
        const qty = cart[id];
        totalQty += qty;
        const price = getPrice(prod);
        const sub = price * qty;
        grandTotal += sub;
        detail += `- ${prod.nama} : ${qty} pcs x Rp ${price.toLocaleString()} = Rp ${sub.toLocaleString()}\n`;
    }
    
    if (currentTier === "reseller" && totalQty < 25) {
        alert("⚠️ Untuk harga Reseller minimal beli 25 pcs! Total pcs Anda: " + totalQty);
        return;
    }
    if (currentTier === "agen" && totalQty < 50) {
        alert("⚠️ Untuk harga Agen minimal beli 50 pcs! Total pcs Anda: " + totalQty);
        return;
    }
    
    const tierName = currentTier === "ecer" ? "💰 Ecer" : (currentTier === "reseller" ? "📦 Reseller (diskon 8%)" : "🏢 Agen (diskon 15%)");
    const message = `*🛒 STRUK PEMBELIAN NisoFood 🛒*\n\n${detail}\n📌 Level Harga: ${tierName}\n📦 Total Item: ${totalQty} pcs\n💵 *Total Bayar: Rp ${grandTotal.toLocaleString()}*\n\nTerima kasih telah berbelanja di NisoFood, No.1 Traditional Frozen Food.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/6285718769301?text=${encoded}`, "_blank");
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    loadFromLocal();
    if (document.getElementById("productGrid")) renderProducts();
    updateCartUI();
    
    document.querySelectorAll(".price-card").forEach(card => {
        card.addEventListener("click", () => setTier(card.dataset.tier));
    });
    
    const cartIcon = document.getElementById("cartIcon");
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("overlay");
    const closeBtns = document.querySelectorAll("#closeCartBtn, .close-cart");
    if (cartIcon) cartIcon.onclick = () => { sidebar.classList.add("open"); overlay.classList.add("active"); };
    closeBtns.forEach(btn => btn.onclick = () => { sidebar.classList.remove("open"); overlay.classList.remove("active"); });
    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) checkoutBtn.onclick = checkoutToWA;
    
    if (document.getElementById("bestSellerPreview")) {
        const previewDiv = document.getElementById("bestSellerPreview");
        previewDiv.innerHTML = `<div class="product-grid" style="grid-template-columns:repeat(auto-fill, minmax(170px,1fr));">${products.slice(0,3).map(p => `<div class="product-card"><img class="product-img" src="${p.gambar}"><div class="product-name">${p.nama}</div><div class="product-price">Rp ${getPrice(p).toLocaleString()}</div></div>`).join("")}</div>`;
    }
});