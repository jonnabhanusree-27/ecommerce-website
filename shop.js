const products=[
{id:1,name:"Classic T-Shirt",price:799,category:"fashion",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{id:2,name:"Smart Watch",price:2499,category:"electronics",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30"},
{id:3,name:"Wireless Headphones",price:1999,category:"electronics",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"},
{id:4,name:"Beauty Product",price:999,category:"beauty",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348"},
{id:5,name:"Denim Jacket",price:1499,category:"fashion",image:"https://images.unsplash.com/photo-1551028719-00167b16eac5"},
{id:6,name:"Sneakers",price:2199,category:"fashion",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"}
];
let cart=[];
const productContainer=document.getElementById("productContainer");
const searchInput=document.getElementById("searchInput");
const categoryFilter=document.getElementById("categoryFilter");
const cartCount=document.getElementById("cartCount");

function displayProducts(list){
 productContainer.innerHTML="";
 if(!list.length){productContainer.innerHTML="<h3>No products found.</h3>";return;}
 list.forEach(product=>{
  const card=document.createElement("div");
  card.className="product-card";
  card.innerHTML=`<img src="${product.image}" alt="${product.name}"><h3>${product.name}</h3><p>₹${product.price}</p><button onclick="addToCart(${product.id})">Add to Cart</button>`;
  productContainer.appendChild(card);
 });
}
function addToCart(id){
 const product=products.find(p=>p.id===id);
 cart.push(product);
 cartCount.textContent=cart.length;
 alert(product.name+" added to cart!");
}
function filterProducts(){
 const search=searchInput.value.toLowerCase();
 const category=categoryFilter.value;
 const filtered=products.filter(p=>p.name.toLowerCase().includes(search)&&(category==="all"||p.category===category));
 displayProducts(filtered);
}
searchInput.addEventListener("input",filterProducts);
categoryFilter.addEventListener("change",filterProducts);
displayProducts(products);
