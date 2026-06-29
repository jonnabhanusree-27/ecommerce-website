let cart = [];
let total = 0;

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    total += price;

    displayCart();
}

function removeItem(index){

    total -= cart[index].price;

    cart.splice(index,1);

    displayCart();

}

function displayCart(){

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML="";

    cart.forEach((item,index)=>{

        cartItems.innerHTML += `
        <li>
        ${item.name} - $${item.price}
        <button class="remove" onclick="removeItem(${index})">X</button>
        </li>
        `;

    });

    document.getElementById("total").innerText=total;

}