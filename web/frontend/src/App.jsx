// import React from 'react';
// import Navbar from "./components/navBar/navBar";
// import Navbar2 from "./components/navBar/navBar2";
// import Hero from './components/hero/hero'
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Category from './components/category/category';
// import Category2 from './components/category/category2';
// // import Services from './components/services/services';
// import Banner from './components/banner/banner';
// import pc from './assets/image/Laptop.png';
// import avatar from './assets/cardsProducts/avatar1.jpeg';
// import Products from './components/products/products';
// import Tutoria from './components/tutoria/tutoria';
// import Footer from './components/footer/footer';
// import LandingPage from './pages/landingPage';
// import Login from "./pages/login";
// import Dashboard from './pages/dashboard';
// import Sidebar from './components/dashboard/sidebar';
// import Header from './components/dashboard/header';
// import TutoriaPage from './pages/tutoriaPage';

// const BannerData = {
//   discount: "15% OFF",
//   title: "E-Commerce",
//   date: "07 Apr to 20 Apr",
//   image: pc,
//   title2: "Electronico",
//   title3: "Computador",
//   title4: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
//   bgColor: "#7dcf5d",
// };
// const BannerData2 = {
//   discount: "15% OFF",
//   title: "E-Commerce",
//   date: "07 Apr to 20 Apr",
//   image: avatar,
//   title2: "Electronico",
//   title3: "Computador",
//   title4: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. ",
//   bgColor: "#2a5f5d",
// };

// const App = () => {
//   return  <div>
//    {/* <div className='grid w-[100%] h-screen place-items-center bg-gradient-to-t from-green-700 via-lime-600 to-lime-200'> */}
//     {/* <Navbar/>
//     <Hero/>
//     <Category/>
//     <Category2/> */}
//     {/* <Services/> */}
//     {/* <Banner data={BannerData}/>
//     <Products />
//     <Banner data={BannerData2}/>
//     <Tutoria/>
//     <Footer/> */}
//     {/* <LandingPage/> */}
//     {/* <Sidebar/> */}
//     {/* <Dashboard/> */}
//     <TutoriaPage/>
//       {/* <div className='grid w-[100%] h-screen place-items-center bg-gradient-to-t from-green-700 via-lime-600 to-lime-200'>
//         <Login/>
//       </div> */}
//   </div>
//   // return(
//   //   <BrowserRouter>
//   //     <Route>
//   //       <Route path="/"/>
//   //     </Route>
//   //   </BrowserRouter>
//   // )
// }

// export default App;

import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Login from "./pages/login";
import LandingPage from "./pages/landingPage";
import LandingPageP from "./pages/landingPageP";
import Dashboard from "./pages/dashboard";
import VerifyOTP from "./pages/verifyOTP";
import TutoriaPage from "./pages/tutoriaPage";
import ExplicacoesPage from "./pages/explicacoesPage";
import PerdidosAchadosPage from "./pages/perdidosAchadosPage";
import CompeticoesPage from "./pages/competicoesPage";
import VendasPage from "./pages/vendasPage";
import AlugueisPage from "./pages/alugueisPage";
import InqueritosPage from "./pages/inqueritosPage";
import Cadastro from "./pages/cadastro";
import PublicacoesPage from "./components/dashboard/publicacoesPage";
import LicencaExpirada from "./pages/licencaExpirada";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      offset: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LandingPage />}
        />
        <Route
          path="/login"
          element={<Login />}
        />
        <Route
          path="/landingPageP"
          element={<LandingPageP />}
        />
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/verifyOTP"
          element={<VerifyOTP />}
        />
        <Route
          path="/tutoria"
          element={<TutoriaPage />}
        />
        <Route
          path="/explicacoes"
          element={<ExplicacoesPage />}
        />
        <Route
          path="/perdidosAchados"
          element={
            <PerdidosAchadosPage />
          }
        />
        <Route
          path="/competicoes"
          element={<CompeticoesPage />}
        />
        <Route
          path="/venda"
          element={<VendasPage />}
        />
        <Route
          path="/aluguel"
          element={<AlugueisPage />}
        />
        <Route
          path="/inqueritos"
          element={<InqueritosPage />}
        />
        <Route
          path="/cadastro"
          element={<Cadastro />}
        />
        <Route
          path="/dashboard/publicacoes"
          element={<PublicacoesPage />}
        />
        <Route
          path="/licenca-expirada"
          element={<LicencaExpirada />}
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
