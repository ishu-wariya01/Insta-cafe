import "./Menu.css";
import { menuList } from "../../assets/assets";

const Menu = ({addToCart}) => {

  return (

    <div className="menu" id="menu">

      <h2>Our Menu</h2>

      <div className="menu-grid">

        {menuList.map((item)=>(
          
          <div key={item.id} className="menu-card">

            <img src={item.image} alt={item.name}/>

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button onClick={()=>addToCart(item)}>
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>

  );
};

export default Menu;