import React from "react";
import Navbar2 from "../components/navBar/navBar2";
import Hero from "../components/hero/hero";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Category from "../components/category/category";
import Category2 from "../components/category/category2";
import Services from "../components/services/services";
import Banner from "../components/banner/banner";
import pc from "../assets/image/Laptop.png";
import avatar from "../assets/cardsProducts/avatar1.jpeg";
import Products from "../components/products/products";
import Tutoria from "../components/tutoria/tutoria";
import Footer from "../components/footer/footer";
const BannerData = {
  discount: "15% OFF",
  title: "E-Commerce",
  date: "07 Apr to 20 Apr",
  image: pc,
  title2: "Electronico",
  title3: "Computador",
  title4:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  bgColor: "#7dcf5d",
};
const BannerData2 = {
  discount: "15% OFF",
  title: "E-Commerce",
  date: "07 Apr to 20 Apr",
  image: avatar,
  title2: "Electronico",
  title3: "Computador",
  title4:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
  bgColor: "#2a5f5d",
};

function LandingPage() {
  return (
    <div className="dark:bg-gray-700 dark:text-white duration-200 overflow-hidden">
      <Navbar2 />
      <Hero />
      <Category />
      <Category2 />
      <Banner data={BannerData} />
      <Products/>
      <Banner data={BannerData2} />
      
      <Tutoria />
      <Footer />
    </div>
  );
}

export default LandingPage;
