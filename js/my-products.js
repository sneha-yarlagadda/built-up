document.addEventListener("DOMContentLoaded",()=>{
 const host=document.getElementById("my-products-list");if(!host)return;
 const user=currentUser();const name=user?.name||"Local seller";
 function render(){const list=getProducts().filter(p=>p.seller===name);host.innerHTML=list.length?`<div class="grid">${list.map(p=>`<article class="card"><img class="product-image" src="${escapeHTML(p.image||"")}" alt="${escapeHTML(p.name)}"><div class="card-body"><h3 class="product-title">${escapeHTML(p.name)}</h3><p>${money(p.price)} / ${escapeHTML(p.unit||"unit")}</p><button class="secondary" data-delete-product="${escapeHTML(p.id)}" type="button">Delete product</button></div></article>`).join("")}</div>`:'<div class="empty">You have not added any products yet. Visit the seller page to add your first product.</div>'}
 host.addEventListener("click",e=>{const id=e.target.dataset.deleteProduct;if(!id)return;if(!confirm("Delete this product?"))return;saveProducts(getProducts().filter(p=>p.id!==id));render()});render();
});
