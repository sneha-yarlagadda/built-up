const BUILTUP = {
  productsKey: "builtup_products_v1",
  cartKey: "builtup_cart_v1",
  userKey: "builtup_user_v1",
  seed: [
    {id:"p1",name:"OPC Cement 50kg",category:"Cement",price:390,unit:"bag",description:"Standard 50 kg cement bag for general construction.",image:"https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=900&q=80",seller:"BUILT-UP Store"},
    {id:"p2",name:"Red Clay Bricks",category:"Bricks",price:9,unit:"piece",description:"Durable red clay bricks for wall construction.",image:"https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=900&q=80",seller:"BUILT-UP Store"},
    {id:"p3",name:"TMT Steel Rod 12mm",category:"Steel",price:690,unit:"rod",description:"High-strength TMT reinforcement steel rod.",image:"https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",seller:"BUILT-UP Store"},
    {id:"p4",name:"River Sand",category:"Sand",price:1800,unit:"ton",description:"Washed river sand. Confirm delivery terms with seller.",image:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",seller:"BUILT-UP Store"},
    {id:"p5",name:"Blue Metal Aggregate",category:"Aggregates",price:1450,unit:"ton",description:"Crushed stone aggregate for concrete work.",image:"https://images.unsplash.com/photo-1518709594023-6eab9d7b1d7c?auto=format&fit=crop&w=900&q=80",seller:"BUILT-UP Store"},
    {id:"p6",name:"PVC Plumbing Pipe",category:"Plumbing",price:220,unit:"length",description:"PVC pipe for plumbing applications.",image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",seller:"BUILT-UP Store"}
  ]
};
function readStore(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v??fallback}catch{return fallback}}
function getProducts(){let p=readStore(BUILTUP.productsKey,null);if(!Array.isArray(p)){p=BUILTUP.seed;localStorage.setItem(BUILTUP.productsKey,JSON.stringify(p))}return p}
function saveProducts(p){localStorage.setItem(BUILTUP.productsKey,JSON.stringify(p))}
function getCart(){return readStore(BUILTUP.cartKey,[])}
function saveCart(c){localStorage.setItem(BUILTUP.cartKey,JSON.stringify(c));updateCartCount()}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN",{maximumFractionDigits:2})}
function escapeHTML(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function updateCartCount(){const count=getCart().reduce((n,x)=>n+Number(x.qty||0),0);document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=count)}
function currentUser(){return readStore(BUILTUP.userKey,null)}
function setMessage(el,msg,kind=""){if(!el)return;el.textContent=msg;el.className=kind?kind:"notice"}
function addToCart(id){const p=getProducts().find(x=>x.id===id);if(!p)return;const c=getCart();const item=c.find(x=>x.id===id);if(item)item.qty+=1;else c.push({id,qty:1});saveCart(c);alert(p.name+" added to cart.")}
function productCard(p){return `<article class="card"><img class="product-image" src="${escapeHTML(p.image||"")}" alt="${escapeHTML(p.name)}" onerror="this.outerHTML='<div class=&quot;product-placeholder&quot;>🧱</div>'"><div class="card-body"><span class="tag">${escapeHTML(p.category)}</span><h3 class="product-title">${escapeHTML(p.name)}</h3><p class="muted small">${escapeHTML(p.description||"Construction material")}</p><div class="price">${money(p.price)} <span class="muted small">/ ${escapeHTML(p.unit||"unit")}</span></div><p class="muted small">Seller: ${escapeHTML(p.seller||"Marketplace seller")}</p><div class="actions"><button type="button" onclick="addToCart('${escapeHTML(p.id)}')">Add to cart</button></div></div></article>`}
document.addEventListener("DOMContentLoaded",()=>{getProducts();updateCartCount();const year=document.querySelectorAll("[data-year]");year.forEach(x=>x.textContent=new Date().getFullYear());const user=currentUser();document.querySelectorAll("[data-user-name]").forEach(x=>x.textContent=user?.name||"Guest");});
