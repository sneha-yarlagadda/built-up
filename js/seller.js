document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("seller-product-form");if(!form)return;
 const message=document.getElementById("seller-message"),preview=document.getElementById("image-preview"),fileInput=document.getElementById("product-image-file");
 let imageData="";
 fileInput?.addEventListener("change",()=>{const file=fileInput.files?.[0];if(!file)return;if(!file.type.startsWith("image/")){setMessage(message,"Please choose an image file.");fileInput.value="";return}if(file.size>900000){setMessage(message,"Please choose an image under 900 KB for this browser demo.");fileInput.value="";return}const reader=new FileReader();reader.onload=()=>{imageData=String(reader.result);preview.src=imageData;preview.classList.remove("hidden")};reader.readAsDataURL(file)});
 form.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);const name=String(data.get("name")||"").trim(),price=Number(data.get("price"));if(!name||!Number.isFinite(price)||price<=0){setMessage(message,"Enter a product name and a valid price.");return}
 const products=getProducts();products.push({id:"seller-"+Date.now(),name,category:String(data.get("category")||"Other"),price,unit:String(data.get("unit")||"unit"),description:String(data.get("description")||""),image:imageData||String(data.get("image-url")||""),seller:currentUser()?.name||"Local seller"});saveProducts(products);form.reset();imageData="";preview.classList.add("hidden");setMessage(message,"Product added to the marketplace demo. Open Materials to view it.","notice");});
});
