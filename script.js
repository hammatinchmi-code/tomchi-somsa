const products = [
  {id:1,name:"Go‘shtli somsa",category:"somsa",description:"An'anaviy ta'm, shirali go‘shtli masalliq.",price:15000,image:"https://art.whisk.com/image/upload/fl_progressive%2Ch_560%2Cw_560%2Cc_fill%2Cdpr_2.0/v1762366312655/recipe/fe029ce3b51bf614a688280c7ba5f814.jpg",tag:"ENG SEVIMLI"},
  {id:2,name:"Tovuqli somsa",category:"somsa",description:"Yumshoq tovuq go‘shti va xushbo‘y ziravorlar.",price:13000,image:"https://100foto.club/uploads/posts/2022-06/1654741417_2-100foto-club-p-samsa-s-kuritsei-i-kartoshkoi-4.jpg",tag:"YANGI"},
  {id:3,name:"Qovoqli somsa",category:"somsa",description:"Yengil va mazali qovoqli masalliq.",price:10000,image:"https://img.povar.ru/mobile/21/c6/c0/3e/samsa_s_tikvoi_po-uzbekski-856488.JPG",tag:""},
  {id:4,name:"Kartoshkali somsa",category:"somsa",description:"To‘yimli kartoshka va mayin xamir.",price:9000,image:"https://cdn.food.ru/unsigned/fit/640/480/ce/0/czM6Ly9tZWRpYS9waWN0dXJlcy8yMDI1MTEwMi8zRGRyQW0uanBlZw.jpg",tag:""},
  {id:5,name:"Go‘shtli mini somsa",category:"somsa",description:"Bir luqmalik, dasturxonga juda mos.",price:8000,image:"https://www.willflyforfood.net/wp-content/uploads/2021/12/uzbek-food-samsa.jpg",tag:""},
  {id:6,name:"Tandir somsa",category:"somsa",description:"Tandir uslubidagi oltinrang qarsildoq somsa.",price:18000,image:"https://plovbox.ru/img/23593378.jpg",tag:"MAXSUS"},

  {id:7,name:"Coca-Cola 0,5 L",category:"ichimlik",description:"Plastik butilkada, 500 ml.",price:7000,image:"https://shop-de.selecta.com/cdn/shop/files/6414628_SHOP_CCR_0_5L_PET_FR_GER_D_CON_EAN5000112548068_R1_1500x.png?v=1686602626",tag:""},
  {id:8,name:"Coca-Cola 1 L",category:"ichimlik",description:"Plastik butilkada, 1 litr.",price:10000,image:"https://paketmarket.rs/cdn/shop/files/1LCOCACOLASOKGAZPET.jpg?v=1756934980",tag:""},
  {id:9,name:"Fanta 0,5 L",category:"ichimlik",description:"Apelsin ta'mli, plastik butilkada.",price:7000,image:"https://shop-de.selecta.com/cdn/shop/files/6525633_SHOP_FO_0_5L_PET_FR_GER_D_CON_EAN5000112548082_R1_1100x.png?v=1686603084",tag:""},
  {id:10,name:"Fanta 1 L",category:"ichimlik",description:"Apelsin ta'mli, plastik butilkada.",price:10000,image:"https://d17zv3ray5yxvp.cloudfront.net/variants/VFnEmHGiuTfSnWzfpvg7o7Z4/a70cb9a78f2ebaa8f7e8fbd1e37477e125d59f8e7f82db2dd7143f15b15152bf",tag:""},

  {id:11,name:"Sochnaya Dolina — Olma 1 L",category:"ichimlik",description:"Olmadan tayyorlangan 1 litrli sharbat.",price:21000,image:"https://yastatic.net/avatars/get-grocery-goods/2998515/a124a26d-be64-40bb-8841-b1ff3c2f0050/500x500-orig",tag:""},
  {id:12,name:"Sochnaya Dolina — Shaftoli 1 L",category:"ichimlik",description:"Shaftoli va olma nektari, 1 litr.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/persik-550x550-1.png",tag:""},
  {id:13,name:"Sochnaya Dolina — O‘rik 1 L",category:"ichimlik",description:"O‘rik nektari, 1 litrli qadoq.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/abrikos-550x550-1.png",tag:""},
  {id:14,name:"Sochnaya Dolina — Apelsin 1 L",category:"ichimlik",description:"Apelsin nektari, 1 litrli qadoq.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/apelsin-520x520-1.png",tag:""},
  {id:15,name:"Sochnaya Dolina — Ananas 1 L",category:"ichimlik",description:"Ananas nektari, 1 litrli qadoq.",price:21000,image:"https://yastatic.net/avatars/get-grocery-goods/2888787/a2c3afdb-281a-4fcd-a3a4-1e5061e7605c/500x500-orig",tag:""},

  {id:16,name:"Chortoq gazsiz suv 0,5 L",category:"ichimlik",description:"PET butilkada, 500 ml.",price:4500,image:"https://cdn.zoomda.uz/products/2025/11/08/1762563736288688620.webp",tag:""},
  {id:17,name:"Chortoq gazsiz suv 1 L",category:"ichimlik",description:"PET butilkada, 1 litr.",price:6500,image:"https://chortoq.com/wp-content/uploads/2023/10/chortoq-suv-pet-partner-1.jpg",tag:""},
  {id:18,name:"Chortoq gazli suv 0,5 L",category:"ichimlik",description:"PET butilkada, 500 ml.",price:4500,image:"https://chortoq.com/wp-content/uploads/2023/10/chortoq-suv-pet-partner-1.jpg",tag:""},
  {id:19,name:"Chortoq gazli suv 1 L",category:"ichimlik",description:"PET butilkada, 1 litr.",price:6500,image:"https://chortoq.com/wp-content/uploads/2023/10/chortoq-suv-pet-partner-1.jpg",tag:""},

  {id:20,name:"Achchiq sous",category:"sous",description:"Somsa ta'mini yanada ochadigan achchiq sous.",price:3000,image:"https://d1w7312wesee68.cloudfront.net/FI0w6NN3ZYtK-0BkS_JrUpXGWZRWD_oHGAyJJn4wHiE/resize%3Afit%3A720%3A720/plain/s3%3A/toasttab/menu_service/restaurants/bde0bf2f-c0f2-40e1-b97b-e54377e5da1c/MenuItem/752f8985-a1c3-41b1-ac84-c942aaa3c9ff.jpg",tag:""},
  {id:21,name:"Sarimsoqli sous",category:"sous",description:"Mayin va xushbo‘y sarimsoqli sous.",price:3000,image:"https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/creamy_garlic_sauce.jpg",tag:""}
];
const money = n => new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";
const grid = document.getElementById("product-grid");
const cart = new Map();
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const dialog = document.getElementById("order-dialog");
function renderProducts(filter="all"){
  const shown=products.filter(p=>filter==="all"||p.category===filter);
  grid.innerHTML=shown.map(p=>{
    const selected=cart.get(p.id)||0;
    return `<article class="product-card"><div class="product-image product-image-${p.category}"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.remove();this.parentElement.classList.add('image-unavailable');this.parentElement.setAttribute('aria-label','Rasm vaqtincha yuklanmadi');">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><div class="product-controls"><span class="quantity-count" data-qty-for="${p.id}">${selected}</span><button class="add-button" data-add="${p.id}" aria-label="${p.name} savatga qo‘shish">+</button></div></div></div></article>`;
  }).join("");
}
function renderCart(){
  const items=[...cart.entries()];
  const count=items.reduce((s,[,q])=>s+q,0);
  const total=items.reduce((s,[id,q])=>s+products.find(p=>p.id===id).price*q,0);
  document.getElementById("cart-count").textContent=count;
  document.getElementById("cart-items").innerHTML=items.length?items.map(([id,q])=>{const p=products.find(x=>x.id===id);return `<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)} × ${q} = ${money(p.price*q)}</small></div><div class="qty"><button data-minus="${id}" aria-label="Kamaytirish">−</button><b>${q}</b><button data-plus="${id}" aria-label="Ko‘paytirish">+</button></div></div>`}).join(""):'<p class="empty-cart">Savatingiz hozircha bo‘sh.</p>';
  document.getElementById("cart-total").textContent=money(total);
  document.getElementById("dialog-total").textContent="Jami: "+money(total);
  document.getElementById("checkout").disabled=!items.length;
  document.getElementById("checkout").style.opacity=items.length?1:.5;
  document.querySelectorAll("[data-qty-for]").forEach(el=>{el.textContent=cart.get(Number(el.dataset.qtyFor))||0;});
  const sticky=document.getElementById("sticky-cart");
  document.getElementById("sticky-count").textContent=count+" ta mahsulot";
  document.getElementById("sticky-total").textContent=money(total);
  sticky.classList.toggle("visible",count>0);
}
function openCart(){cartPanel.classList.add("open");cartPanel.setAttribute("aria-hidden","false");overlay.hidden=false;document.body.style.overflow="hidden"}
function closeCart(){cartPanel.classList.remove("open");cartPanel.setAttribute("aria-hidden","true");overlay.hidden=true;document.body.style.overflow=""}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);cart.set(id,(cart.get(id)||0)+1);renderCart();const q=grid.querySelector('[data-qty-for="'+id+'"]');if(q)q.textContent=cart.get(id);});
document.getElementById("cart-items").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus){const id=Number(plus.dataset.plus);cart.set(id,(cart.get(id)||0)+1)}if(minus){const id=Number(minus.dataset.minus),q=(cart.get(id)||0)-1;if(q<=0)cart.delete(id);else cart.set(id,q)}renderCart()});
document.getElementById("cart-open").addEventListener("click",openCart);
document.getElementById("sticky-open").addEventListener("click",openCart);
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