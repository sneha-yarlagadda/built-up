document.addEventListener("DOMContentLoaded",()=>{
 const host=document.getElementById("cart-items");if(!host)return;
 const subtotalEl=document.getElementById("cart-subtotal"),totalEl=document.getElementById("cart-total"),message=document.getElementById("cart-message");
 function render(){const cart=getCart(),products=getProducts();let subtotal=0;const items=cart.map(i=>({...i,product:products.find(p=>p.id===i.id)})).filter(i=>i.product);
 if(!items.length){host.innerHTML='<div class="empty">Your cart is empty. <a href="materials.html">Browse materials</a>.</div>'}else{host.innerHTML=items.map(i=>{subtotal+=i.product.price*i.qty;return `<div class="cart-row"><img src="${escapeHTML(i.product.image)}" alt="${escapeHTML(i.product.name)}"><div><strong>${escapeHTML(i.product.name)}</strong><div class="muted small">${money(i.product.price)} / ${escapeHTML(i.product.unit||"unit")}</div></div><div class="cart-control"><label class="small">Qty <input class="qty" type="number" min="1" max="999" value="${i.qty}" data-qty="${escapeHTML(i.id)}"></label></div><div class="cart-control"><strong>${money(i.product.price*i.qty)}</strong><br><button class="secondary small" data-remove="${escapeHTML(i.id)}" type="button">Remove</button></div></div>`}).join("")}
 subtotalEl.textContent=money(subtotal);totalEl.textContent=money(subtotal);updateCartCount()}
 host.addEventListener("change",e=>{const id=e.target.dataset.qty;if(!id)return;const qty=Math.max(1,Math.min(999,Number(e.target.value)||1));const c=getCart();const i=c.find(x=>x.id===id);if(i)i.qty=qty;saveCart(c);render()});
 host.addEventListener("click",e=>{const id=e.target.dataset.remove;if(!id)return;saveCart(getCart().filter(x=>x.id!==id));render()});
 document.getElementById("checkout-button")?.addEventListener("click",()=>{if(!getCart().length){setMessage(message,"Your cart is empty.");return}if(!currentUser()){setMessage(message,"Please sign in before placing a demo order.");location.href="login.html?next=cart.html";return}setMessage(message,"Demo checkout complete! No payment was collected. Contact the seller to confirm availability, delivery and payment.","notice");saveCart([]);render()});
 render();
});
