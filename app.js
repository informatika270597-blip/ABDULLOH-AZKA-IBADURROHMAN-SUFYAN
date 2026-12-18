// DATA PRODUK (dipakai bersama oleh semua halaman)
// salePrice = harga Flash Sale (kosongkan jika produk tidak ikut flash sale)
// images    = galeri foto. GANTI dengan foto produk asli dari berbagai sudut.

const IMG = (id, extra = "") =>
`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80${extra}`;

const products = [
{
id:1,name:"Jersey Garuda",category:"Jersey",price:149000,salePrice:99000,
image:IMG("1574629810360-7efbbe195018"),
images:[IMG("1574629810360-7efbbe195018"),IMG("1574629810360-7efbbe195018","&crop=left"),IMG("1574629810360-7efbbe195018","&crop=right"),IMG("1574629810360-7efbbe195018","&crop=entropy")],
description:"Jersey olahraga dengan desain sporty dan nyaman digunakan untuk latihan maupun aktivitas sehari-hari."
},
{
id:2,name:"Jersey Training",category:"Jersey",price:119000,
image:IMG("1521412644187-c49fa049e84d"),
images:[IMG("1521412644187-c49fa049e84d"),IMG("1521412644187-c49fa049e84d","&crop=left"),IMG("1521412644187-c49fa049e84d","&crop=right")],
description:"Jersey training dengan desain modern untuk menemani latihan olahraga."
},
{
id:3,name:"Sepatu Sport Runner",category:"Sepatu",price:329000,salePrice:249000,
image:IMG("1542291026-7eec264c27ff"),
images:[IMG("1542291026-7eec264c27ff"),IMG("1542291026-7eec264c27ff","&crop=left"),IMG("1542291026-7eec264c27ff","&crop=right"),IMG("1542291026-7eec264c27ff","&crop=bottom")],
description:"Sepatu olahraga dengan desain dinamis untuk aktivitas sehari-hari."
},
{
id:4,name:"Sepatu Futsal",category:"Sepatu",price:279000,
image:IMG("1517466787929-bc90951d0974"),
images:[IMG("1517466787929-bc90951d0974"),IMG("1517466787929-bc90951d0974","&crop=left"),IMG("1517466787929-bc90951d0974","&crop=right")],
description:"Sepatu bergaya sporty untuk menemani latihan dan permainan futsal."
},
{
id:5,name:"Tas Sport",category:"Aksesori",price:189000,salePrice:139000,
image:IMG("1553062407-98eeb64c6a62"),
images:[IMG("1553062407-98eeb64c6a62"),IMG("1553062407-98eeb64c6a62","&crop=left"),IMG("1553062407-98eeb64c6a62","&crop=right")],
description:"Tas praktis untuk membawa perlengkapan olahraga."
},
{
id:6,name:"Botol Minum",category:"Aksesori",price:59000,salePrice:39000,
image:IMG("1602143407151-7111542de6e8"),
images:[IMG("1602143407151-7111542de6e8"),IMG("1602143407151-7111542de6e8","&crop=top"),IMG("1602143407151-7111542de6e8","&crop=bottom")],
description:"Botol minum praktis untuk menemani aktivitas olahraga."
},
{
id:7,name:"Kaus Kaki Sport",category:"Aksesori",price:35000,
image:"https://filebroker-cdn.lazada.co.id/kf/S1108ea3884304c15a6a081c2e46b0567S.jpg",
images:["https://filebroker-cdn.lazada.co.id/kf/S1108ea3884304c15a6a081c2e46b0567S.jpg"],
description:"Kaus kaki untuk melengkapi perlengkapan olahraga."
},
{
id:8,name:"Jersey Black Edition",category:"Jersey",price:159000,
image:IMG("1517466787929-bc90951d0974"),
images:[IMG("1517466787929-bc90951d0974"),IMG("1517466787929-bc90951d0974","&crop=left"),IMG("1517466787929-bc90951d0974","&crop=right")],
description:"Jersey dengan desain minimalis dan tampilan sporty."
},
{
id:9,name:"Bola Sepak Pro",category:"Bola",price:175000,
image:IMG("1579952363873-27f3bade9f55"),
images:[IMG("1579952363873-27f3bade9f55"),IMG("1579952363873-27f3bade9f55","&crop=left"),IMG("1579952363873-27f3bade9f55","&crop=right")],
description:"Bola sepak ukuran 5 dengan lapisan tahan gesek dan pantulan stabil, cocok untuk latihan maupun pertandingan."
},
{
id:10,name:"Bola Basket Street",category:"Bola",price:199000,
image:IMG("1546519638-68e109498ffc"),
images:[IMG("1546519638-68e109498ffc"),IMG("1546519638-68e109498ffc","&crop=left"),IMG("1546519638-68e109498ffc","&crop=right")],
description:"Bola basket dengan grip kuat untuk lapangan indoor maupun outdoor."
},
{
id:11,name:"Dumbbell Set 2x5kg",category:"Fitness",price:249000,
image:IMG("1534438327276-14e5300c3a48"),
images:[IMG("1534438327276-14e5300c3a48"),IMG("1534438327276-14e5300c3a48","&crop=left"),IMG("1534438327276-14e5300c3a48","&crop=right")],
description:"Sepasang dumbbell 5 kg dengan pegangan anti slip untuk latihan kekuatan di rumah."
},
{
id:12,name:"Matras Yoga Premium",category:"Fitness",price:129000,salePrice:89000,
image:IMG("1544367567-0f2fcb009e0b"),
images:[IMG("1544367567-0f2fcb009e0b"),IMG("1544367567-0f2fcb009e0b","&crop=left"),IMG("1544367567-0f2fcb009e0b","&crop=right")],
description:"Matras tebal anti slip yang nyaman untuk yoga, pilates, dan peregangan."
},
{
id:13,name:"Jaket Olahraga Windbreaker",category:"Pakaian",price:259000,
image:IMG("1551028719-00167b16eac5"),
images:[IMG("1551028719-00167b16eac5"),IMG("1551028719-00167b16eac5","&crop=left"),IMG("1551028719-00167b16eac5","&crop=right")],
description:"Jaket ringan tahan angin dan percikan air untuk lari pagi maupun aktivitas luar ruangan."
},
{
id:14,name:"Celana Training",category:"Pakaian",price:139000,
image:IMG("1571019613454-1cb2f99b2d8b"),
images:[IMG("1571019613454-1cb2f99b2d8b"),IMG("1571019613454-1cb2f99b2d8b","&crop=left"),IMG("1571019613454-1cb2f99b2d8b","&crop=right")],
description:"Celana training elastis dan cepat kering, nyaman untuk gym maupun latihan harian."
}
];

// FORMAT HARGA

function rupiah(harga){
return new Intl.NumberFormat("id-ID",{
style:"currency",currency:"IDR",maximumFractionDigits:0
}).format(harga);
}

// HARGA & FLASH SALE
// Flash sale selalu berakhir pada tengah malam (00:00) berikutnya, lalu berulang setiap hari.

function isOnSale(p){return !!p.salePrice&&p.salePrice<p.price;}
function getPrice(p){return isOnSale(p)?p.salePrice:p.price;}
function discountPercent(p){return isOnSale(p)?Math.round((1-p.salePrice/p.price)*100):0;}

function flashSaleEnd(){
const d=new Date();
d.setHours(24,0,0,0);
return d.getTime();
}

function priceHTML(p){
if(!isOnSale(p))return `<span class="price-now">${rupiah(p.price)}</span>`;
return `<span class="price-now sale">${rupiah(p.salePrice)}</span> <span class="price-old">${rupiah(p.price)}</span>`;
}

let countdownTimer=null;

function tickCountdowns(){
const els=document.querySelectorAll("[data-countdown]");
if(!els.length)return;
const pad=n=>String(n).padStart(2,"0");
const left=Math.max(0,flashSaleEnd()-Date.now());
const h=Math.floor(left/3600000);
const m=Math.floor(left%3600000/60000);
const sec=Math.floor(left%60000/1000);
const html=
`<span class="time-box">${pad(h)}<small>JAM</small></span>:`+
`<span class="time-box">${pad(m)}<small>MNT</small></span>:`+
`<span class="time-box">${pad(sec)}<small>DTK</small></span>`;
els.forEach(el=>{el.innerHTML=html;});
}

function startCountdown(){
tickCountdowns();
if(!countdownTimer)countdownTimer=setInterval(tickCountdowns,1000);
}

// RATING & ULASAN (tersimpan di localStorage browser)

const seedReviews={
1:[{name:"Rizky",rating:5,comment:"Bahannya adem dan jahitannya rapi. Mantap!",date:"2026-11-20"},{name:"Dewi",rating:4,comment:"Ukuran pas, warna sesuai foto.",date:"2026-11-28"}],
2:[{name:"Andi",rating:4,comment:"Enak dipakai latihan, cepat kering.",date:"2026-11-15"}],
3:[{name:"Bima",rating:5,comment:"Empuk dan ringan, cocok buat lari pagi.",date:"2026-12-01"},{name:"Sari",rating:5,comment:"Nyaman dari hari pertama dipakai.",date:"2026-12-05"},{name:"Fajar",rating:4,comment:"Bagus, hanya ukuran sedikit kecil.",date:"2026-12-07"}],
4:[{name:"Dimas",rating:4,comment:"Grip lumayan bagus di lapangan futsal.",date:"2026-11-30"}],
5:[{name:"Lina",rating:5,comment:"Muat banyak, banyak kantongnya.",date:"2026-12-02"}],
6:[{name:"Yoga",rating:4,comment:"Tidak bocor dan mudah dibawa.",date:"2026-11-25"}],
7:[{name:"Putri",rating:5,comment:"Tebal dan nyaman.",date:"2026-12-03"}],
8:[{name:"Eko",rating:5,comment:"Desainnya keren, simpel.",date:"2026-12-08"}],
9:[{name:"Tegar",rating:5,comment:"Pantulan bagus, awet dipakai latihan tiap minggu.",date:"2026-12-04"}],
10:[{name:"Rama",rating:4,comment:"Grip enak di lapangan outdoor.",date:"2026-12-06"}],
11:[{name:"Intan",rating:5,comment:"Pas untuk workout di rumah, tidak licin.",date:"2026-12-09"}],
12:[{name:"Nadia",rating:5,comment:"Tebal dan tidak slip, nyaman buat yoga.",date:"2026-12-10"},{name:"Maya",rating:4,comment:"Bagus, agak berat dibawa.",date:"2026-12-11"}],
13:[{name:"Hendra",rating:5,comment:"Ringan dan tahan angin, cocok buat lari pagi.",date:"2026-12-12"}],
14:[{name:"Galih",rating:4,comment:"Bahan adem dan elastis.",date:"2026-12-13"}]
};

function getReviews(id){
let saved=[];
try{saved=JSON.parse(localStorage.getItem("zonaAktifReviews_"+id))||[];}catch{}
return [...saved,...(seedReviews[id]||[])];
}

function saveReview(id,review){
let saved=[];
try{saved=JSON.parse(localStorage.getItem("zonaAktifReviews_"+id))||[];}catch{}
saved.unshift(review);
try{localStorage.setItem("zonaAktifReviews_"+id,JSON.stringify(saved));}catch{}
}

function ratingSummary(id){
const r=getReviews(id);
if(!r.length)return {avg:0,count:0};
return {avg:r.reduce((s,x)=>s+x.rating,0)/r.length,count:r.length};
}

function starsHTML(value){
const full=Math.round(value);
let out="";
for(let i=1;i<=5;i++)out+=`<span class="${i<=full?"star on":"star"}">★</span>`;
return `<span class="stars" aria-label="Rating ${value.toFixed(1)} dari 5">${out}</span>`;
}

function escapeHTML(text){
return String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

// KERANJANG (tersimpan di localStorage, jadi sama di semua halaman)

function getCart(){
try{
return JSON.parse(localStorage.getItem("zonaAktifCart"))||[];
}catch{return [];}
}

function saveCart(cart){
try{localStorage.setItem("zonaAktifCart",JSON.stringify(cart));}catch{}
updateCartCount();
}

function updateCartCount(){
const total=getCart().reduce((sum,item)=>sum+item.qty,0);
document.querySelectorAll(".cart-count").forEach(el=>el.textContent=total);
}

function addToCart(id,size=null,qty=1){
const product=products.find(p=>p.id===id);
if(!product)return;
size=size||defaultSize(product);
const cart=getCart();
const existing=cart.find(item=>item.id===id&&item.size===size);

if(existing)existing.qty+=qty;
else cart.push({id,size,qty});

saveCart(cart);
showToast("✓ "+product.name+" ditambahkan ke keranjang");
}

// UKURAN PER KATEGORI

function sizesFor(p){
if(p.category==="Sepatu")return ["39","40","41","42","43","44"];
if(p.category==="Jersey"||p.category==="Pakaian")return ["S","M","L","XL"];
return ["Standar"];
}

function defaultSize(p){
if(p.category==="Sepatu")return "42";
if(p.category==="Jersey"||p.category==="Pakaian")return "M";
return "Standar";
}

// FOTO CADANGAN (jika foto gagal dimuat)

function imgFallback(img){
img.onerror=null;
const label=(img.alt||"Zona Aktif").replace(/[<>&"]/g,"").slice(0,26);
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#191923"/><stop offset="1" stop-color="#702bd5"/></linearGradient></defs><rect width="700" height="700" fill="url(#g)"/><text x="350" y="340" font-family="Arial,sans-serif" font-size="64" font-weight="800" fill="#d7f36b" text-anchor="middle">ZONA AKTIF.</text><text x="350" y="410" font-family="Arial,sans-serif" font-size="34" fill="#ffffff" text-anchor="middle">${label}</text></svg>`;
img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}

// NOTIFIKASI KECIL (toast)

function showToast(msg){
let box=document.getElementById("toastBox");
if(!box){
box=document.createElement("div");
box.id="toastBox";
box.className="toast-box";
box.setAttribute("aria-live","polite");
document.body.appendChild(box);
}
const t=document.createElement("div");
t.className="toast";
t.textContent=msg;
box.appendChild(t);
setTimeout(()=>t.classList.add("hide"),2200);
setTimeout(()=>t.remove(),2600);
}

// WISHLIST / PRODUK FAVORIT

const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

let wishCache=null;

function getWishlist(){
if(wishCache===null){
try{wishCache=JSON.parse(localStorage.getItem("zonaAktifWishlist"))||[];}
catch{wishCache=[];}
}
return wishCache;
}

function saveWishlist(list){
wishCache=list;
try{localStorage.setItem("zonaAktifWishlist",JSON.stringify(list));}catch{}
updateWishCount();
}

function isWished(id){return getWishlist().includes(id);}

function updateWishCount(){
const n=getWishlist().length;
document.querySelectorAll(".wish-count").forEach(el=>el.textContent=n);
}

function toggleWish(id){
const list=getWishlist();
const on=!list.includes(id);
saveWishlist(on?[...list,id]:list.filter(x=>x!==id));

document.querySelectorAll('.wish-btn[data-wish="'+id+'"]').forEach(b=>{
b.classList.toggle("active",on);
b.setAttribute("aria-pressed",String(on));
});

showToast(on?"❤ Ditambahkan ke favorit":"Dihapus dari favorit");
window.dispatchEvent(new CustomEvent("wishlistchange",{detail:{id,on}}));
}

function clearWishlist(){
saveWishlist([]);
document.querySelectorAll(".wish-btn").forEach(b=>{
b.classList.remove("active");
b.setAttribute("aria-pressed","false");
});
window.dispatchEvent(new CustomEvent("wishlistchange",{detail:{id:null,on:false}}));
}

function wishBtn(id,extra=""){
const on=isWished(id);
return `<button type="button" class="wish-btn ${extra} ${on?"active":""}" data-wish="${id}" aria-pressed="${on}" aria-label="Simpan ke favorit">${HEART}</button>`;
}

// KARTU PRODUK

function productCard(p){
const {avg,count}=ratingSummary(p.id);
const badge=isOnSale(p)?`<span class="sale-badge">-${discountPercent(p)}%</span>`:"";
return `
<div class="product-card reveal">
${wishBtn(p.id)}
<a class="card-img" href="produk.html?id=${p.id}" data-quick="${p.id}" aria-label="Lihat cepat ${p.name}">
${badge}
<img onerror="imgFallback(this)" src="${p.image}" alt="${p.name}" loading="lazy">
</a>
<div class="product-info">
<h3><a href="produk.html?id=${p.id}" data-quick="${p.id}">${p.name}</a></h3>
<div class="card-rating">${starsHTML(avg)} <small>${count?avg.toFixed(1)+" ("+count+")":"Belum ada ulasan"}</small></div>
<p class="price-line">${priceHTML(p)}</p>
<div class="product-actions">
<a class="small-btn" href="produk.html?id=${p.id}">Detail</a>
<button class="small-btn primary" onclick="addToCart(${p.id})">+ Keranjang</button>
</div>
</div>
</div>`;
}

// LOADING PRODUK (skeleton) lalu tampilkan kartu

function skeletonCard(){
return `<div class="skeleton-card"><div class="sk-img"></div><div class="sk-line" style="width:70%"></div><div class="sk-line" style="width:45%"></div><div class="sk-line sk-btn"></div></div>`;
}

function renderProducts(container,list,opts={}){
if(!container)return;
const delay=opts.delay===undefined?500:opts.delay;
const emptyHTML=opts.emptyHTML||`<div class="empty-state">Produk tidak ditemukan.</div>`;
const token=(container._renderToken||0)+1;
container._renderToken=token;

const show=()=>{
if(container._renderToken!==token)return;
container.innerHTML=list.length?list.map(productCard).join(""):emptyHTML;
initReveal();
};

if(delay<=0||!list.length){show();return;}

container.innerHTML=Array.from({length:Math.min(list.length,8)},skeletonCard).join("");
setTimeout(show,delay);
}

// QUICK VIEW (detail singkat tanpa pindah halaman)

let qvProduct=null;
let qvImages=[];

function ensureQuickView(){
let el=document.getElementById("quickView");
if(el)return el;
el=document.createElement("div");
el.id="quickView";
el.className="qv";
el.setAttribute("aria-hidden","true");
el.innerHTML=`<div class="qv-box" role="dialog" aria-modal="true" aria-label="Lihat cepat produk"><button type="button" class="qv-close" aria-label="Tutup">✕</button><div class="qv-body"></div></div>`;
document.body.appendChild(el);
return el;
}

function openQuickView(id){
const p=products.find(x=>x.id===id);
if(!p)return;
qvProduct=p;
qvImages=p.images&&p.images.length?p.images:[p.image];

const el=ensureQuickView();
const {avg,count}=ratingSummary(p.id);
const sale=isOnSale(p);

el.querySelector(".qv-body").innerHTML=`
<div class="qv-gallery">
<div class="qv-main">
<img id="qvImg" onerror="imgFallback(this)" src="${qvImages[0]}" alt="${p.name}">
${sale?`<span class="sale-badge">-${discountPercent(p)}%</span>`:""}
</div>
${qvImages.length>1?`<div class="qv-thumbs">${qvImages.map((src,i)=>`<button type="button" data-qvthumb="${i}" class="${i===0?"active":""}" aria-label="Foto ${i+1}"><img onerror="imgFallback(this)" src="${src}" alt=""></button>`).join("")}</div>`:""}
</div>
<div class="qv-info">
<p class="tagline">${p.category}</p>
<div class="detail-title-row"><h2>${p.name}</h2>${wishBtn(p.id,"inline")}</div>
<div class="detail-rating">${starsHTML(avg)}<span>${count?avg.toFixed(1)+" / 5 • "+count+" ulasan":"Belum ada ulasan"}</span></div>
<p class="detail-price">${priceHTML(p)}</p>
${sale?`<div class="detail-flash"><span>⚡ Flash Sale berakhir dalam</span><div class="countdown" data-countdown></div></div>`:""}
<p class="detail-description">${p.description}</p>
<div class="qv-row">
<div><label for="qvSize">Ukuran</label><select id="qvSize">${sizesFor(p).map(s=>`<option value="${s}" ${s===defaultSize(p)?"selected":""}>${s}</option>`).join("")}</select></div>
<div><label for="qvQty">Jumlah</label><input type="number" id="qvQty" value="1" min="1" max="20"></div>
</div>
<button type="button" class="btn full-btn" id="qvAdd">TAMBAH KE KERANJANG →</button>
<a class="qv-detail" href="produk.html?id=${p.id}">Lihat detail lengkap & ulasan →</a>
</div>`;

el.classList.add("open");
el.setAttribute("aria-hidden","false");
document.body.classList.add("no-scroll");
startCountdown();
el.querySelector(".qv-close").focus();
}

function closeQuickView(){
const el=document.getElementById("quickView");
if(!el)return;
el.classList.remove("open");
el.setAttribute("aria-hidden","true");
document.body.classList.remove("no-scroll");
}

// Satu pendengar klik untuk quick view & wishlist (didaftarkan lebih awal
// dari transisi halaman agar bisa membatalkan perpindahan halaman).
document.addEventListener("click",e=>{
const quick=e.target.closest("[data-quick]");
if(quick&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
e.preventDefault();
openQuickView(Number(quick.dataset.quick));
return;
}

const wish=e.target.closest(".wish-btn");
if(wish){
e.preventDefault();
toggleWish(Number(wish.dataset.wish));
return;
}

const qv=document.getElementById("quickView");
if(!qv||!qv.classList.contains("open"))return;

if(e.target===qv||e.target.closest(".qv-close")){closeQuickView();return;}

const thumb=e.target.closest("[data-qvthumb]");
if(thumb){
document.getElementById("qvImg").src=qvImages[Number(thumb.dataset.qvthumb)];
qv.querySelectorAll("[data-qvthumb]").forEach(b=>b.classList.toggle("active",b===thumb));
return;
}

if(e.target.closest("#qvAdd")){
const qty=Math.max(1,Math.min(20,Number(document.getElementById("qvQty").value)||1));
addToCart(qvProduct.id,document.getElementById("qvSize").value,qty);
}
});

document.addEventListener("keydown",e=>{
if(e.key==="Escape")closeQuickView();
});

// ANIMASI: scroll reveal + transisi halaman

let revealObserver=null;

function initReveal(){
const items=document.querySelectorAll(".reveal:not(.visible)");
if(!("IntersectionObserver" in window)){
items.forEach(el=>el.classList.add("visible"));
return;
}
if(!revealObserver){
revealObserver=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("visible");
const el=entry.target;
setTimeout(()=>{el.style.transitionDelay="";},900);
revealObserver.unobserve(el);
}
});
},{threshold:.12});
}
items.forEach((el,i)=>{
el.style.transitionDelay=(i%4)*70+"ms";
revealObserver.observe(el);
});
}

function initPageTransition(){
document.body.classList.add("page-in");

document.addEventListener("click",e=>{
if(e.defaultPrevented)return;
const link=e.target.closest("a[href]");
if(!link)return;
const href=link.getAttribute("href");
if(!href||href.startsWith("#")||link.target==="_blank"||/^(https?:|mailto:|tel:)/.test(href))return;
if(e.metaKey||e.ctrlKey||e.shiftKey)return;

e.preventDefault();
document.body.classList.add("page-out");
setTimeout(()=>{location.href=href;},250);
});

// saat tombol "back" memakai cache browser
window.addEventListener("pageshow",ev=>{
if(ev.persisted)document.body.classList.remove("page-out");
});
}

document.addEventListener("DOMContentLoaded",()=>{
updateCartCount();
updateWishCount();
startCountdown();
initPageTransition();
initReveal();
});
