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
  {id:21,name:"Sarimsoqli sous",category:"sous",description:"Mayin va xushbo‘y sarimsoqli sous.",price:3000,image:"https://server.veneziagrill.no/storage/component_items/1777198454_Hvitl%C3%B8kssaus.webp",tag:""}
];
const money = n => new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";
const grid = document.getElementById("product-grid");
const cart = new Map();
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const dialog = document.getElementById("order-dialog");
function productArt(p){
  const esc = v => String(v).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const name = esc(p.name);
  let svg = "";
  if (p.category === "somsa") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220">
      <defs><linearGradient id="pastry" x2="0" y2="1"><stop stop-color="#ffe7a9"/><stop offset=".55" stop-color="#e7a34b"/><stop offset="1" stop-color="#a95b27"/></linearGradient></defs>
      <rect width="360" height="220" fill="#f8efe2"/><ellipse cx="180" cy="137" rx="150" ry="68" fill="#fff" stroke="#1d477c" stroke-width="8"/><ellipse cx="180" cy="137" rx="137" ry="57" fill="#f5eee2" stroke="#d6a85a" stroke-width="2"/>
      <g fill="none" stroke="#1f477a" stroke-width="3"><path d="M54 133q11-18 22 0q-11 18-22 0M284 133q11-18 22 0q-11 18-22 0M170 183q10-17 20 0q-10 17-20 0"/></g>
      <g stroke="#9e5528" stroke-width="3" fill="url(#pastry)"><path d="M78 148L134 53Q148 39 160 55L217 153Q220 170 199 173L96 171Q75 169 78 148Z"/><path d="M151 151L207 46Q219 31 231 49L288 151Q291 169 269 173L171 174Q149 170 151 151Z"/><path d="M122 155L172 81Q184 68 195 85L240 159Q243 174 222 178L140 178Q118 175 122 155Z"/></g>
      <g fill="#fff0c9"><ellipse cx="131" cy="94" rx="3" ry="2"/><ellipse cx="150" cy="119" rx="3" ry="2"/><ellipse cx="183" cy="126" rx="3" ry="2"/><ellipse cx="218" cy="77" rx="3" ry="2"/><ellipse cx="243" cy="116" rx="3" ry="2"/><ellipse cx="204" cy="147" rx="3" ry="2"/></g>
      <text x="180" y="211" text-anchor="middle" font-family="Arial" font-size="10" fill="#1f477a">TOMCHI SOMSA</text></svg>`;
  } else if (p.category === "ichimlik") {
    const juice = p.name.startsWith("Sochnaya Dolina");
    const cola = p.name.includes("Coca-Cola");
    const fanta = p.name.includes("Fanta");
    const chartoq = p.name.includes("Chortoq");
    const color = cola ? "#b71f27" : fanta ? "#f07819" : juice ? "#eaa52d" : "#2387b8";
    const brand = cola ? "Coca-Cola" : fanta ? "FANTA" : juice ? "Sochnaya Dolina" : "CHORTOQ";
    const size = (p.name.match(/(0,5|1) L/) || [""])[0];
    if (juice) {
      const flavor = p.name.includes("Olma") ? "OLMA" : p.name.includes("Shaftoli") ? "SHAFTOLI" : p.name.includes("O‘rik") ? "O‘RIK" : p.name.includes("Apelsin") ? "APELSIN" : "ANANAS";
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220"><rect width="360" height="220" fill="#fff"/><ellipse cx="180" cy="199" rx="86" ry="9" fill="#e8e8e8"/><path d="M127 29h106l14 19v139q0 7-8 7H121q-8 0-8-8V48Z" fill="#fff" stroke="#d5d5d5" stroke-width="3"/><path d="M127 29h106l14 19H113Z" fill="#e3e7dc"/><rect x="206" y="15" width="25" height="18" rx="3" fill="#3c7d3c"/><rect x="119" y="84" width="123" height="73" rx="5" fill="${color}"/><text x="180" y="105" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#fff">Sochnaya</text><text x="180" y="120" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#fff">Dolina</text><text x="180" y="139" text-anchor="middle" font-family="Arial" font-size="13" font-weight="bold" fill="#fff">${flavor}</text><text x="180" y="177" text-anchor="middle" font-family="Arial" font-size="14" fill="#4b6b39">1 L</text></svg>`;
    } else {
      const bottle = chartoq
        ? `<path d="M151 28h58v23l15 19 7 110q1 18-17 18h-56q-18 0-17-18l7-110 15-19Z" fill="#b8e5ef" stroke="#4a9eb4" stroke-width="3"/><rect x="158" y="15" width="44" height="17" rx="4" fill="#1b6b95"/>`
        : `<path d="M148 30h64v25l15 19 8 105q2 19-17 19h-76q-19 0-17-19l8-105 15-19Z" fill="${cola ? "#5a261c" : "#f7a33a"}" stroke="#d8d8d8" stroke-width="3"/><rect x="157" y="14" width="46" height="18" rx="4" fill="${color}"/>`;
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220"><rect width="360" height="220" fill="#fff"/><ellipse cx="180" cy="201" rx="76" ry="9" fill="#e8e8e8"/>${bottle}<path d="M137 103q43-9 86 0v43q-43 9-86 0Z" fill="${color}"/><text x="180" y="121" text-anchor="middle" font-family="Arial" font-size="${chartoq?15:cola?19:18}" font-weight="bold" fill="#fff">${brand}</text><text x="180" y="137" text-anchor="middle" font-family="Arial" font-size="10" fill="#fff">${chartoq?"TABIIY SUV":cola?"ORIGINAL TASTE":"APELSIN"}</text><text x="180" y="185" text-anchor="middle" font-family="Arial" font-size="12" fill="#526879">${size}</text></svg>`;
    }
  } else {
    const sauce = p.name.includes("Achchiq") ? "#a62f22" : "#e8d5ac";
    const label = p.name.includes("Achchiq") ? "ACHCHIQ" : "SARIMSOQLI";
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220"><rect width="360" height="220" fill="#fff"/><ellipse cx="180" cy="151" rx="105" ry="47" fill="#e5d4bd"/><ellipse cx="180" cy="144" rx="96" ry="38" fill="#fff" stroke="#b8a48d" stroke-width="4"/><ellipse cx="180" cy="141" rx="76" ry="26" fill="${sauce}"/><text x="180" y="148" text-anchor="middle" font-family="Arial" font-size="17" font-weight="bold" fill="#653b27">${label}</text></svg>`;
  }
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}
function renderProducts(filter="all"){
  const shown=products.filter(p=>filter==="all"||p.category===filter);
  grid.innerHTML=shown.map(p=>{
    const fallback=productArt(p);
    const selected=cart.get(p.id)||0;
    return `<article class="product-card"><div class="product-image product-image-${p.category}"><img loading="lazy" src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallback}'">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}</div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><div class="product-controls"><span class="quantity-count" data-qty-for="${p.id}">${selected}</span><button class="add-button" data-add="${p.id}" aria-label="${p.name} savatga qo‘shish">+</button></div></div></div></article>`;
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