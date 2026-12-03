const products = [
 {id:1,name:"Headphone Wireless",category:"Elektronik",price:150000,tag:"Terlaris",emoji:"🎧",bg:"#e9eff5",description:"Nikmati musik favorit dengan suara jernih dan desain nyaman untuk menemani aktivitas sehari-hari."},
 {id:2,name:"Mechanical Keyboard",category:"Elektronik",price:250000,tag:"Pilihan editor",emoji:"⌨️",bg:"#f0eee8",description:"Keyboard mekanikal dengan tampilan minimalis. Cocok untuk bekerja, belajar, dan bermain."},
 {id:3,name:"Everyday Tote Bag",category:"Fashion",price:89000,tag:"Baru",emoji:"👜",bg:"#f4eae4",description:"Tas simpel untuk membawa kebutuhan harian. Desain versatile yang mudah dipadukan."},
 {id:4,name:"Smart Desk Lamp",category:"Rumah",price:179000,tag:"Favorit",emoji:"💡",bg:"#f4f0df",description:"Lampu meja untuk membantu ruang kerja terasa lebih nyaman dan rapi."},
 {id:5,name:"Bluetooth Speaker",category:"Elektronik",price:199000,tag:"Populer",emoji:"🔊",bg:"#e9eee8",description:"Speaker ringkas untuk menemani waktu santai dengan musik kesukaanmu."},
 {id:6,name:"Classic Sneakers",category:"Fashion",price:329000,tag:"Pilihan baru",emoji:"👟",bg:"#eeeaf3",description:"Sneakers bergaya kasual untuk aktivitas harian dan jalan-jalan."},
 {id:7,name:"Ceramic Mug Set",category:"Rumah",price:75000,tag:"Hemat",emoji:"☕",bg:"#f3eae2",description:"Set mug keramik dengan desain sederhana untuk teman minum favoritmu."},
 {id:8,name:"Wireless Mouse",category:"Elektronik",price:119000,tag:"Praktis",emoji:"🖱️",bg:"#e8edf0",description:"Mouse wireless yang praktis untuk meja kerja yang lebih ringkas."}
];
let cart = [];
let activeCategory = "Semua";
let searchTerm = "";
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const grid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const overlay = document.getElementById("overlay");
const drawer = document.getElementById("cartDrawer");
const modal = document.getElementById("productModal");

function renderProducts(){
 let list = products.filter(p => (activeCategory==="Semua" || p.category===activeCategory) && (p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm)));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML = list.map(p=>`<article class="product-card" data-id="${p.id}" tabindex="0" aria-label="Lihat ${p.name}">
   <div class="product-image" style="background:${p.bg}"><span class="product-tag">${p.tag}</span><span class="visual">${p.emoji}</span></div>
   <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="product-price">${rupiah(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="Tambah ${p.name} ke keranjang">+</button></div></div>
 </article>`).join("");
 emptyState.hidden = list.length>0;
}
function setCategory(category){
 activeCategory=category;
 document.querySelectorAll(".category-card").forEach(b=>b.classList.toggle("selected",b.dataset.category===category));
 renderProducts();
}
function addToCart(id){
 const p=products.find(x=>x.id===id); const item=cart.find(x=>x.id===id);
 if(item)item.qty++; else cart.push({...p,qty:1});
 renderCart(); showToast(`${p.name} ditambahkan ke keranjang`);
}
function renderCart(){
 const count=cart.reduce((n,p)=>n+p.qty,0);
 document.getElementById("cartCount").textContent=count;
 document.getElementById("cartSubtotal").textContent=rupiah(cart.reduce((n,p)=>n+p.price*p.qty,0));
 const target=document.getElementById("cartItems");
 if(!cart.length){target.innerHTML='<div class="cart-empty"><span>♧</span><h3>Keranjang masih kosong</h3><p>Yuk, temukan produk yang kamu suka.</p></div>';return;}
 target.innerHTML=cart.map(p=>`<div class="cart-row"><div class="cart-thumb" style="background:${p.bg}">${p.emoji}</div><div class="cart-row-main"><strong>${p.name}</strong><small>${rupiah(p.price)}</small><div class="quantity"><button data-qty="${p.id}" data-change="-1">−</button><span>${p.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Hapus ${p.name}">×</button></div>`).join("");
}
function openCart(){overlay.classList.add("show");drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");}
function closePanels(){overlay.classList.remove("show");drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");modal.classList.remove("show");}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2200);}
function openProduct(id){
 const p=products.find(x=>x.id===id);if(!p)return;
 document.getElementById("modalContent").innerHTML=`<div class="modal-product"><div class="modal-visual" style="background:${p.bg}">${p.emoji}</div><div><span class="section-kicker">${p.category.toUpperCase()}</span><h2 id="modalTitle">${p.name}</h2><p>${p.description}</p><strong class="modal-price">${rupiah(p.price)}</strong><button class="primary-button" data-modal-add="${p.id}">Tambah ke keranjang <span>＋</span></button></div></div>`;
 overlay.classList.add("show");modal.classList.add("show");
}
grid.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){e.stopPropagation();addToCart(Number(add.dataset.add));return;}
 const card=e.target.closest(".product-card");if(card)openProduct(Number(card.dataset.id));
});
grid.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("product-card"))openProduct(Number(e.target.dataset.id));});
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
function doSearch(){searchTerm=document.getElementById("searchInput").value.trim().toLowerCase();renderProducts();document.getElementById("produk").scrollIntoView({behavior:"smooth"});}
document.getElementById("searchBtn").addEventListener("click",doSearch);
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")doSearch();});
document.querySelectorAll(".keyword").forEach(b=>b.addEventListener("click",()=>{document.getElementById("searchInput").value=b.dataset.search;doSearch();}));
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("cartBtn").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closePanels);
document.getElementById("closeModal").addEventListener("click",closePanels);
overlay.addEventListener("click",closePanels);
document.getElementById("cartItems").addEventListener("click",e=>{
 const q=e.target.closest("[data-qty]");const r=e.target.closest("[data-remove]");
 if(q){const p=cart.find(x=>x.id===Number(q.dataset.qty));p.qty+=Number(q.dataset.change);if(p.qty<=0)cart=cart.filter(x=>x.id!==p.id);renderCart();}
 if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));renderCart();}
});
document.getElementById("modalContent").addEventListener("click",e=>{const b=e.target.closest("[data-modal-add]");if(b){addToCart(Number(b.dataset.modalAdd));closePanels();}});
document.getElementById("checkoutBtn").addEventListener("click",()=>showToast(cart.length?"Checkout belum terhubung ke backend.":"Keranjang kamu masih kosong."));
document.getElementById("accountBtn").addEventListener("click",()=>showToast("Fitur akun akan dibuat saat tahap backend."));
document.getElementById("mobileSearchBtn").addEventListener("click",()=>{document.getElementById("searchInput").focus();window.scrollTo({top:350,behavior:"smooth"});});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePanels();});
renderProducts();renderCart();
