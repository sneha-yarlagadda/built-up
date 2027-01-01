document.addEventListener("DOMContentLoaded",()=>{
 const grid=document.getElementById("materials-grid");if(!grid)return;
 const search=document.getElementById("material-search"),category=document.getElementById("category-filter"),sort=document.getElementById("sort-filter");
 let active="All";
 const cats=["All",...new Set(getProducts().map(p=>p.category))];
 const row=document.getElementById("category-buttons");
 if(row)row.innerHTML=cats.map(c=>`<button class="category-btn ${c==="All"?"active":""}" data-category="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join("");
 function render(){let list=getProducts();const q=(search?.value||"").trim().toLowerCase();if(active!=="All")list=list.filter(p=>p.category===active);if(q)list=list.filter(p=>(p.name+" "+p.category+" "+p.description).toLowerCase().includes(q));if(sort?.value==="low")list.sort((a,b)=>a.price-b.price);if(sort?.value==="high")list.sort((a,b)=>b.price-a.price);grid.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty">No materials match your search.</div>'}
 row?.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;active=b.dataset.category;row.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));render()});
 search?.addEventListener("input",render);sort?.addEventListener("change",render);category?.addEventListener("change",()=>{active=category.value;render()});render();
});
