import "./Checkout.css";

const Checkout = ({ cartItems, setPage }) => {

const total = cartItems.reduce(
(total,item)=> total + item.price * item.quantity,
0
);

return (

<div className="checkout">

<h2>Checkout</h2>

<div className="order-summary">

<h3>Order Summary</h3>

{cartItems.map((item,index)=>(
<p key={index}>
{item.name} x {item.quantity} = ₹{item.price*item.quantity}
</p>
))}

<h3>Total: ₹{total}</h3>

</div>

<button onClick={()=>setPage("success")}>
Place Order
</button>

</div>

);

};

export default Checkout;