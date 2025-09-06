import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import HeroSection from "./components/HeroSection";
import PopularCategories from "./components/PopularCategories";
import SpecialOffers from "./components/SpecialOffers";
import FoodMenu from "./components/FoodMenu";
import Checkout from "./components/Checkout";
import CustomerReviews from "./components/CustomerReviews";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Toaster position="top-right" reverseOrder={false} />
      <div className="pt-20">
        {/* Baaki website sections yaha ayenge */}
            <HeroSection />
             <PopularCategories />
              <SpecialOffers />
              <FoodMenu/>
              <CustomerReviews/>
              <AboutUs/>
             
              <Checkout/>
              <Footer/>
             
      </div>
    </>
  );
}

export default App;
