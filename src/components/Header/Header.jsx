import "./Header.css";
import banner from "../../assets/banner.jpg";

const Header = () => {

  const scrollToMenu = () => {
    const menu = document.getElementById("menu");
    if (menu) {
      menu.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (

    <div
      className="header"
      id="home"
      style={{ backgroundImage: `url(${banner})` }}
    >

      <div className="header-content">

        <h2>Order your favourite coffee here</h2>

        <p>
          Freshly brewed happiness delivered to your door
        </p>

        <button onClick={scrollToMenu}>
          View Menu
        </button>

      </div>

    </div>

  );
};

export default Header;