// CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  const item = cart.find(i => i.name === name);
  if(item) item.qty++;
  else cart.push({ name, price, qty:1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart`);
}

function removeItem(index){
  cart.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalBox = document.getElementById("total");
  if(!container) return;
  let total = 0;
  container.innerHTML = "";
  cart.forEach((item,index)=>{
    total += item.price*item.qty;
    container.innerHTML += `
      <div>
        ${item.name} x${item.qty} – ${item.price*item.qty} EGP
        <button onclick="removeItem(${index})">✖</button>
      </div>
    `;
  });
  totalBox.innerText = total + " EGP";
}

// CART COUNT
function updateCartCount(){
  const count = cart.reduce((sum,i)=>sum+i.qty,0);
  const span = document.getElementById("cartCount");
  if(span) span.innerText = count;
}

document.addEventListener("DOMContentLoaded", ()=>{
  renderCart();
  updateCartCount();
});

// EMAILJS INIT
if(typeof emailjs !== "undefined") emailjs.init("IWSGmjDh9RWMvFQ9ZY");

// CHECKOUT FORM
const form = document.getElementById("orderForm");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    let details = "";
    let total = 0;
    cart.forEach(i=>{ details+= `${i.name} x${i.qty} = ${i.price*i.qty} EGP\n`; total+= i.price*i.qty; });
    document.getElementById("order_details").value = details;
    document.getElementById("order_total").value = total + " EGP";

    emailjs.sendForm("service_x9zlshl","template_3st4655",this)
    .then(()=>{
      const orders = JSON.parse(localStorage.getItem("orders")) || [];
      orders.push({
        name:this.name.value,
        phone:this.phone.value,
        location:this.location.value,
        payment:this.payment.value,
        total: total+" EGP"
      });
      localStorage.setItem("orders",JSON.stringify(orders));
      localStorage.removeItem("cart");
      window.location.href="confirmation.html";
    }).catch(err=>{
      console.error(err);
      alert("Failed to send order. Check console.");
    });
  });
}
