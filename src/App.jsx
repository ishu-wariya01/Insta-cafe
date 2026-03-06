import { useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Login from "./pages/Login/Login";
import Success from "./pages/Success/Success";

function App() {

const [page,setPage] = useState("home");
const [cartItems,setCartItems] = useState([]);
const [search,setSearch] = useState("");


// ADD TO CART
const addToCart = (item)=>{

const exist = cartItems.find((x)=>x.name===item.name);

if(exist){

setCartItems(
cartItems.map((x)=>
x.name===item.name
? {...x,quantity:x.quantity+1}
: x
)
);

}else{

setCartItems([...cartItems,{...item,quantity:1}]);

}

};


// REMOVE
const removeFromCart = (index)=>{
setCartItems(cartItems.filter((_,i)=>i!==index));
};


// INCREASE
const increaseQty = (index)=>{
const updated = [...cartItems];
updated[index].quantity +=1;
setCartItems(updated);
};


// DECREASE
const decreaseQty = (index)=>{
const updated = [...cartItems];

if(updated[index].quantity>1){
updated[index].quantity -=1;
}else{
updated.splice(index,1);
}

setCartItems(updated);
};


return (

<div>
 <Navbar 
  setPage={setPage} 
  cartItems={cartItems}
  search={search}
  setSearch={setSearch}
/>

{page==="home" && (
<Home
addToCart={addToCart}
search={search}
/>
)}

{page==="cart" && (
<Cart
cartItems={cartItems}
setPage={setPage}
removeFromCart={removeFromCart}
increaseQty={increaseQty}
decreaseQty={decreaseQty}
/>
)}

{page==="checkout" && (
<Checkout
cartItems={cartItems}
setPage={setPage}
/>
)}

{page==="login" && <Login setPage={setPage}/>}

{page==="success" && <Success setPage={setPage}/>}

</div>

);

}

export default App;