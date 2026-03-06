import { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logos.png";
import basket_icon from "../../assets/basket_icon.jpg";
import search_icon from "../../assets/search_icon.png";

const Navbar = ({ setPage, cartItems, setSearch }) => {

const [showSearch,setShowSearch] = useState(false);

return (

<div className="Navbar">

<img
src={logo}
className="logos"
onClick={()=>setPage("home")}
/>

<ul className="Navbar-menu">

<li onClick={()=>setPage("home")}>Home</li>
<li onClick={()=>document.getElementById("menu").scrollIntoView({behavior:"smooth"})}>Menu</li>
<li onClick={()=>document.getElementById("mobile-app").scrollIntoView({behavior:"smooth"})}>Mobile App</li>
<li onClick={()=>document.getElementById("footer").scrollIntoView({behavior:"smooth"})}>Contact Us</li>

</ul>

<div className="Navbar-right">

<div className="search-box">

<img
src={search_icon}
className="search-icon"
onClick={()=>setShowSearch(!showSearch)}
/>

{showSearch && (

<input
type="text"
placeholder="Search coffee..."
className="search-input"
onChange={(e)=>setSearch(e.target.value)}
/>

)}

</div>

<div
className="Navbar-search-icon"
onClick={()=>setPage("cart")}
>

<img src={basket_icon}/>

{cartItems.length>0 && (
<span className="cart-count">
{cartItems.length}
</span>
)}

</div>

<button
className="signin-btn"
onClick={()=>setPage("login")}
>
Sign In
</button>

</div>

</div>

);

};

export default Navbar;