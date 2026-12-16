const products = [
  {id:1,name:"Go‘shtli somsa",category:"somsa",description:"An'anaviy ta'm, shirali go‘shtli masalliq.",price:15000,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",tag:"ENG SEVIMLI"},
  {id:2,name:"Tovuqli somsa",category:"somsa",description:"Yumshoq tovuq go‘shti va xushbo‘y ziravorlar.",price:13000,image:"https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=700&q=80",tag:"YANGI"},
  {id:3,name:"Qovoqli somsa",category:"somsa",description:"Yengil va mazali qovoqli masalliq.",price:10000,image:"https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:4,name:"Kartoshkali somsa",category:"somsa",description:"To‘yimli kartoshka va mayin xamir.",price:9000,image:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:5,name:"Go‘shtli mini somsa",category:"somsa",description:"Bir luqmalik, dasturxonga juda mos.",price:8000,image:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:6,name:"Tandir somsa",category:"somsa",description:"Tandir uslubidagi oltinrang qarsildoq somsa.",price:18000,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",tag:"MAXSUS"}
  {id:7,name:"Qora choy",category:"ichimlik",description:"Somsa bilan juda mos keladigan damlangan choy.",price:5000,image:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:8,name:"Cola",category:"ichimlik",description:"Sovutilgan gazli ichimlik.",price:8000,image:"https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:9,name:"Mineral suv",category:"ichimlik",description:"Salqin ichimlik suvi.",price:4000,image:"https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:10,name:"Ayran",category:"ichimlik",description:"Yengil va salqin qatiqli ichimlik.",price:7000,image:"https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:11,name:"Achchiq sous",category:"sous",description:"Somsa ta'mini yanada ochadigan achchiq sous.",price:3000,image:"https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:12,name:"Sarimsoqli sous",category:"sous",description:"Mayin va xushbo‘y sarimsoqli sous.",price:3000,image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80",tag:""},
  {id:13,name:"Ketchup",category:"sous",description:"Klassik pomidorli sous.",price:2000,image:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=80",tag:""}
];
const money = n => new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";
const grid = document.getElementById("product-grid");
const cart = new Map();
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const dialog = document.getElementById("order-dialog");
function renderProducts(filter="all"){
  const shown=products.filter(p=>filter==="all"||p.category===filter);
  grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="${p.name} savatga qo‘shish">+</button></div></div></article>`).join("");
}
function renderCart(){
  const items=[...cart.entries()];
  document.getElementById("cart-count").textContent=items.reduce((s,[,q])=>s+q,0);
  document.getElementById("cart-items").innerHTML=items.length?items.map(([id,q])=>{const p=products.find(x=>x.id===id);return `<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)} × ${q} = ${money(p.price*q)}</small></div><div class="qty"><button data-minus="${id}" aria-label="Kamaytirish">−</button><b>${q}</b><button data-plus="${id}" aria-label="Ko‘paytirish">+</button></div></div>`}).join(""):'<p class="empty-cart">Savatingiz hozircha bo‘sh.</p>';
  const total=items.reduce((s,[id,q])=>s+products.find(p=>p.id===id).price*q,0);
  document.getElementById("cart-total").textContent=money(total);
  document.getElementById("dialog-total").textContent="Jami: "+money(total);
  document.getElementById("checkout").disabled=!items.length;
  document.getElementById("checkout").style.opacity=items.length?1:.5;
}
function openCart(){cartPanel.classList.add("open");cartPanel.setAttribute("aria-hidden","false");overlay.hidden=false;document.body.style.overflow="hidden"}
function closeCart(){cartPanel.classList.remove("open");cartPanel.setAttribute("aria-hidden","true");overlay.hidden=true;document.body.style.overflow=""}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);cart.set(id,(cart.get(id)||0)+1);renderCart();b.textContent="✓";setTimeout(()=>b.textContent="+",700)});
document.getElementById("cart-items").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){const id=Number(plus.dataset.plus);cart.set(id,(cart.get(id)||0)+1)}if(minus){const id=Number(minus.dataset.minus),q=(cart.get(id)||0)-1;if(q<=0)cart.delete(id);else cart.set(id,q)}renderCart()});
document.getElementById("cart-open").addEventListener("click",openCart);
document.getElementById("cart-close").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{if(!cart.size)return;closeCart();dialog.showModal();document.getElementById("form-status").textContent=""});
document.getElementById("contact-order").addEventListener("click",()=>{openCart()});
document.getElementById("order-form").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!cart.size){document.getElementById("form-status").textContent="Avval savatga mahsulot qo‘shing.";return}
  const name=document.getElementById("customer-name").value.trim(),phone=document.getElementById("customer-phone").value.trim(),note=document.getElementById("customer-note").value.trim();
  const lines=[...cart.entries()].map(([id,q])=>{const p=products.find(x=>x.id===id);return `• ${p.name} — ${q} dona — ${money(p.price*q)}`});
  const total=[...cart.entries()].reduce((s,[id,q])=>s+products.find(p=>p.id===id).price*q,0);
  const message=`TOMCHI SOMSA — BUYURTMA\nIsm: ${name}\nTelefon: ${phone}\n${note?"Izoh/manzil: "+note+"\n":""}\n${lines.join("\n")}\n\nJami: ${money(total)}`;
  try{await navigator.clipboard.writeText(message);document.getElementById("form-status").textContent="Buyurtma matni nusxalandi. Uni TOMCHI SOMSA bilan aloqa kanaliga yuborishingiz mumkin."}
  catch{document.getElementById("form-status").textContent="Nusxalash imkoni bo‘lmadi. Ma'lumotlaringizni qayta urinib ko‘ring."}
});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");renderProducts(b.dataset.filter)}));
document.getElementById("menu-toggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();