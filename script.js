const products = [
  {id:1,name:"Go‘shtli somsa",category:"somsa",description:"An'anaviy ta'm, shirali go‘shtli masalliq.",price:15000,image:"https://www.willflyforfood.net/wp-content/uploads/2021/12/uzbek-food-samsa.jpg",tag:"ENG SEVIMLI"},
  {id:2,name:"Tovuqli somsa",category:"somsa",description:"Yumshoq tovuq go‘shti va xushbo‘y ziravorlar.",price:13000,image:"https://avatars.mds.yandex.net/get-vertis-journal/4212087/Image_fx-19.jpg_1756128656383/1600x1600",tag:"YANGI"},
  {id:3,name:"Qovoqli somsa",category:"somsa",description:"Yengil va mazali qovoqli masalliq.",price:10000,image:"https://avatars.mds.yandex.net/get-vertis-journal/4471904/204.JPG_1774261147966/1600x1600",tag:""},
  {id:4,name:"Kartoshkali somsa",category:"somsa",description:"To‘yimli kartoshka va mayin xamir.",price:9000,image:"https://d3e5x5g6n8is1m.cloudfront.net/uploads/h4-samsa-is-a-signature-flaky-uzbek-meat-pastries-1739344975.jpg?q=75&w=1920",tag:""},
  {id:5,name:"Go‘shtli mini somsa",category:"somsa",description:"Bir luqmalik, dasturxonga juda mos.",price:8000,image:"https://www.willflyforfood.net/wp-content/uploads/2021/12/uzbek-food-samsa.jpg",tag:""},
  {id:6,name:"Tandir somsa",category:"somsa",description:"Tandir uslubidagi oltinrang qarsildoq somsa.",price:18000,image:"https://samarkandterrace.jp/assets/dish-samsa-B-gBZPNp.jpg",tag:"MAXSUS"},

  {id:7,name:"Coca-Cola 0,5 L",category:"ichimlik",description:"Plastik butilkada, 500 ml.",price:7000,image:"https://shop-de.selecta.com/cdn/shop/files/6414628_SHOP_CCR_0_5L_PET_FR_GER_D_CON_EAN5000112548068_R1_1445x.png?v=1686602626",tag:""},
  {id:8,name:"Coca-Cola 1 L",category:"ichimlik",description:"Plastik butilkada, 1 litr.",price:10000,image:"https://images.migrosone.com/sanalmarket/product/08010700/8010700_yan-a2f3a9-1650x1650.jpg",tag:""},
  {id:9,name:"Fanta 0,5 L",category:"ichimlik",description:"Apelsin ta'mli, plastik butilkada.",price:7000,image:"https://shop-de.selecta.com/cdn/shop/files/6525633_SHOP_FO_0_5L_PET_FR_GER_D_CON_EAN5000112548082_R1_1100x.png?v=1686603084",tag:""},
  {id:10,name:"Fanta 1 L",category:"ichimlik",description:"Apelsin ta'mli, plastik butilkada.",price:10000,image:"https://cdn.auchan.fr/media/MEDIASTEP164172466_1500x1500/B2CD/",tag:""},

  {id:11,name:"Sochnaya Dolina — Olma 1 L",category:"ichimlik",description:"Olmadan tayyorlangan 1 litrli sharbat.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/Яюлоко-455x1024.png",tag:""},
  {id:12,name:"Sochnaya Dolina — Shaftoli 1 L",category:"ichimlik",description:"Shaftoli va olma nektari, 1 litr.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/Персик-455x1024.png",tag:""},
  {id:13,name:"Sochnaya Dolina — O‘rik 1 L",category:"ichimlik",description:"O‘rik nektari, 1 litrli qadoq.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/Абрикос-455x1024.png",tag:""},
  {id:14,name:"Sochnaya Dolina — Apelsin 1 L",category:"ichimlik",description:"Apelsin nektari, 1 litrli qadoq.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/Апельсин-455x1024.png",tag:""},
  {id:15,name:"Sochnaya Dolina — Ananas 1 L",category:"ichimlik",description:"Ananas nektari, 1 litrli qadoq.",price:21000,image:"https://naturaljuice.uz/wp-content/uploads/2025/09/Ананас-scaled.png",tag:""},

  {id:16,name:"Chortoq gazsiz suv 0,5 L",category:"ichimlik",description:"PET butilkada, 500 ml.",price:4500,image:"https://cdn.bigmart.uz/file/hub/file/2026/5/25/3ECf44CvyIbZNWZYMZPYbpLlweN.jpg",tag:""},
  {id:17,name:"Chortoq gazsiz suv 1 L",category:"ichimlik",description:"PET butilkada, 1 litr.",price:6500,image:"https://api.a5apteka.uz/uploads/2025-06-20/dffca46d-2d51-4807-92c6-d6914ea7ec26.webp",tag:""},
  {id:18,name:"Chortoq gazli suv 0,5 L",category:"ichimlik",description:"PET butilkada, 500 ml.",price:4500,image:"https://cdn.bigmart.uz/file/hub/file/2026/5/25/3ECgkN1n1wwNJFvKZ6inUMRp8gt.jpg",tag:""},
  {id:19,name:"Chortoq gazli suv 1 L",category:"ichimlik",description:"PET butilkada, 1 litr.",price:6500,image:"https://yastatic.net/avatars/get-grocery-goods/2888787/4a8e0229-05af-42d7-8cb3-63bc670cc169/464x464-origin",tag:""},

  {id:20,name:"Achchiq sous",category:"sous",description:"Somsa ta'mini yanada ochadigan achchiq sous.",price:3000,image:"https://itsonly.recipes/images/recipeimages/rustic-garlic-infused-tomato-sauce.webp",tag:""},
  {id:21,name:"Sarimsoqli sous",category:"sous",description:"Mayin va xushbo‘y sarimsoqli sous.",price:3000,image:"https://server.veneziagrill.no/storage/component_items/1777198454_Hvitl%C3%B8kssaus.webp",tag:""},
  {id:22,name:"Ketchup",category:"sous",description:"Klassik pomidorli sous.",price:2000,image:"https://itsonly.recipes/images/recipeimages/rustic-garlic-infused-tomato-sauce.webp",tag:""}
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
    const fallback=p.name.startsWith("Sochnaya Dolina")
      ?"https://naturaljuice.uz/wp-content/uploads/2025/09/Яюлоко-455x1024.png"
      :p.category==="somsa"
        ?"https://www.willflyforfood.net/wp-content/uploads/2021/12/uzbek-food-samsa.jpg"
        :p.category==="ichimlik"
          ?"https://api.a5apteka.uz/uploads/2025-06-20/dffca46d-2d51-4807-92c6-d6914ea7ec26.webp"
          :"https://itsonly.recipes/images/recipeimages/rustic-garlic-infused-tomato-sauce.webp";
    return `<article class="product-card"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallback}'">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="${p.name} savatga qo‘shish">+</button></div></div></article>`;
  }).join("");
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