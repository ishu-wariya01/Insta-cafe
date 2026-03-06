import "./Cart.css";

const Cart = ({
cartItems,
setPage,
removeFromCart,
increaseQty,
decreaseQty
}) => {

const totalPrice = cartItems.reduce(
(total,item)=> total + item.price * item.quantity,
0
);

return (

<div className="cart">

<button
className="back-btn"
onClick={()=>setPage("home")}
>
← Continue Shopping
</button>

<h2>Your Cart</h2>

{cartItems.length===0 ? (

<p>Your cart is empty</p>

) : (

<>

{cartItems.map((item,index)=>(

<div key={index} className="cart-item">

<img src={item.image}/>

<div className="cart-info">

<h3>{item.name}</h3>
<p>₹{item.price}</p>

</div>

<div className="qty-box">

<button onClick={()=>decreaseQty(index)}>−</button>

<span>{item.quantity}</span>

<button onClick={()=>increaseQty(index)}>+</button>

</div>

<button
className="remove-btn"
onClick={()=>removeFromCart(index)}
>
Remove
</button>

</div>

))}

<div className="cart-total">
<h3>Total: ₹{totalPrice}</h3>
</div>

<button
className="checkout-btn"
onClick={()=>setPage("checkout")}
>
Proceed to Checkout
</button>

</>

)}

</div>

);

};

export default Cart;