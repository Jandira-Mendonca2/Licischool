// import React from 'react';
// import Slider from "react-slick";

// const Hero = () => {
//     console.log(Slider);
//     const settings = {
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow: 1,
//         slidesToScroll: 1,
//         // autoplay: true,
//         autoplaySpeed: 4000,
//         cssEase: "ease-in-out",
//         pauseOnHover: false,
//         pauseOnFocus: true,
//     }
//     return (
//         <div>
//             <div>
//             </div>
//             {/* Hero section */}
//             <Slider {...settings}>
//                 <div>
//                     <h3>1</h3>
//                 </div>
//                 <div>
//                     <h3>2</h3>
//                 </div>
//                 <div>
//                     <h3>3</h3>
//                 </div>
//                 <div>
//                     <h3>4</h3>
//                 </div>
//                 <div>
//                     <h3>5</h3>
//                 </div>
//                 <div>
//                     <h3>6</h3>
//                 </div>
//             </Slider>
//             </div>
//     )
// };

// export default Hero;

import React from "react";
import { useNavigate } from "react-router-dom";
import SliderImport from "react-slick";
import carrinho from "../../assets/image/carrinho.png";
import competicao from "../../assets/image/competicao.png";
import Button from "../shared/button";

const Slider =
  SliderImport.default || SliderImport;

const HeroData = [
  {
    id: 1,
    img: carrinho,
    subtitle: "Compra",
    title: "Venda",
    title2: "E-commerce",
    // description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
  },
  {
    id: 2,
    img: competicao,
    subtitle: "Medalhas",
    title: "Atletismo",
    title2: "Competicoes",
    // description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
  },
];

const Hero = () => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div className="container mt-4 sm:mt-1">
      <div className="overflow-hidden rounded-3xl min-h-[350px] sm:min-h-[450px] hero-bg-color flex justify-center items-center">
        <div className="container pb-8 sm:pb-0">
          <Slider {...settings}>
            {HeroData.map((data) => (
              <div key={data.id}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0">
                  {/* text content section */}
                  <div className="flex flex-col justify-center gap-4 px-4 sm:pl-3 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10 ">
                    <h1
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-2xl sm:text-6xl lg:text-2xl font-bold"
                    >
                      {data.subtitle}
                    </h1>
                    <h1
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
                    >
                      {data.title}
                    </h1>
                    <h1
                      data-aos="zoom-out"
                      data-aos-duration="500"
                      data-aos-once="true"
                      className="text-5xl uppercase text-white dark:text-white/10 text-[clamp(40px,10vw,150px)] font-bold"
                    >
                      {data.title2}
                    </h1>
                    <div
                      data-aos="fade-up"
                      data-aos-offset="0"
                      data-aos-duration="500"
                      data-aos-delay="300"
                    >
                      <Button
                        text="Entrar"
                        bgColor="bg-primary"
                        textColor="text-white"
                        handler={() =>
                          navigate(
                            "/login",
                          )
                        }
                      />
                    </div>
                  </div>
                  {/* Imgsection */}
                  <div className="order-1 sm:order-2 flex justify-center items-center p-4 sm:p-0">
                    <img
                      data-aos="zoom-in"
                      data-aos-once="true"
                      src={data.img}
                      alt=""
                      className="w-full max-w-[200px] sm:max-w-[350px] md:max-w-[450px] h-auto object-contain mx-auto drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)] relative z-40 transition-transform duration-300 hover:scale-105 lg:scale-110 lg:hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Hero;
