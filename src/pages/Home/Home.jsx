import Header from "../../components/Header/Header";
import Menu from "../../components/Menu/Menu";
import MobileApp from "../../components/MobileApp/MobileApp";
import Footer from "../../components/Footer/Footer";

const Home = ({ addToCart,search }) => {

  return (
    <>
      <Header />
   <Menu addToCart={addToCart} search={search}/>
      <MobileApp />
      <Footer />
    </>
  );

};

export default Home;