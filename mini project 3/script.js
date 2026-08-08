const products = [
    {
        id:1,
        name:"Laptop",
        price:50000
    },
    {
        id:2,
        name:"Mobile",
        price:20000
    },
    {
        id:3,
        name:"Headphones",
        price:3000
    },
    {
        id:4,
        name:"Smart Watch",
        price:5000
    }
];

let cart=[];

const productDiv=document.getElementById("products");

products.forEach(product=>{

    productDiv.innerHTML+=`
    <div class="product">
        <h3>${product.name}</h3>
        <p>Price : ₹${product.price}</p>
        <button onclick="addToCart(${product.id})">
        Add to Cart
        </button>
    </div>
    `;
});

function addToCart(id){

    const item=cart.find(product=>product.id===id);

    if(item){
        item.quantity++;
    }
    else{

        const product=products.find(product=>product.id===id);

        cart.push({
            ...product,
            quantity:1
        });
    }

    displayCart();
}

function displayCart(){

    const cartDiv=document.getElementById("cart");

    cartDiv.innerHTML="";

    let total=0;

    cart.forEach(item=>{

        total+=item.price*item.quantity;

        cartDiv.innerHTML+=`

        <div class="cart-item">

        <div>

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

        </div>

        <div class="quantity">

        <button onclick="decrease(${item.id})">-</button>

        <span>${item.quantity}</span>

        <button onclick="increase(${item.id})">+</button>

        </div>

        </div>

        `;

    });

    document.getElementById("total").innerText=total;

}

function increase(id){

    const item=cart.find(product=>product.id===id);

    item.quantity++;

    displayCart();

}

function decrease(id){

    const item=cart.find(product=>product.id===id);

    item.quantity--;

    if(item.quantity===0){

        cart=cart.filter(product=>product.id!==id);

    }

    displayCart();

}