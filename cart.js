let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCart(){

let container = document.getElementById("cartItems");

container.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{

let itemTotal = item.price * item.qty;

total += itemTotal;

let row = document.createElement("tr");

row.innerHTML = `

<td>
<img src="${item.image}">
<br>${item.name}
</td>

<td>$${item.price}</td>

<td>

<button class="qty-btn" onclick="changeQty(${index},-1)">-</button>

${item.qty}

<button class="qty-btn" onclick="changeQty(${index},1)">+</button>

</td>

<td>$${itemTotal.toFixed(2)}</td>

<td class="remove" onclick="removeItem(${index})">X</td>

`;

container.appendChild(row);

});

document.getElementById("cartTotal").innerText = total.toFixed(2);

}

function changeQty(index,value){

cart[index].qty += value;

if(cart[index].qty <= 0){

cart.splice(index,1);

}

saveCart();

}

function removeItem(index){

cart.splice(index,1);

saveCart();

}

function saveCart(){

localStorage.setItem("cart", JSON.stringify(cart));

loadCart();

}

loadCart();
