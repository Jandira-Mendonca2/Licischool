import React, { useMemo } from "react";
import Navbar2 from "../components/navBar/navBar2";
import {
  useEffect,
  useState,
} from "react";
import { FaSearch } from "react-icons/fa";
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
import { getPublicacoes } from "../services/publicationService.js";
import { toMediaUrl } from "../utils/media";
import {
  FaUser,
  FaBookOpen,
} from "react-icons/fa";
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

function LandingPageP() {
  const [publicacoes, setPublicacoes] =
    useState([]);
  const [search, setSearch] =
    useState("");

  useEffect(() => {
    carregarPublicacoes();
  }, []);

  const carregarPublicacoes =
    async () => {
      try {
        const response =
          await getPublicacoes();

        setPublicacoes(
          response.data.results ||
            response.data,
        );
      } catch (error) {
      }
    };

  //   const [publicacoes, setPublicacoes] = useState([]);

  //     useEffect(() => {
  //         carregarPublicacoes();
  //     }, []);

  //     const carregarPublicacoes = async () => {
  //         try {
  //             const response = await fetch(
  //                 "http://127.0.0.1:8000/api/v1/explicacoes/"
  //             );

  //             const data = await response.json();

  //             console.log("PUBLICAÇÕES:", data);

  //             setPublicacoes(data);

  //         } catch (error) {
  //             console.error(error);
  //         }
  //     };
  return (
    <div className="dark:bg-gray-700 dark:text-white duration-200 overflow-hidden">
      <Navbar2 />
      {/* <Hero/> */}
      {/* <Category/>
        <Category2/>
        <Banner data={BannerData}/>
        <Products />
        <Banner data={BannerData2}/>
        <Tutoria/> */}
      <div
        className="
            min-h-screen
            bg-gray-100
            p-6 md:p-8
            "
      >
        {/* <h1 className="
            text-4xl
            font-bold
            text-green-700
            mb-8
            ">

            Publicações recentes

            </h1> */}

        <div className="relative mb-6">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Pesquisar publicações..."
            className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
            items-stretch
            "
        >
          {publicacoes
            .filter((pub) => {
              if (!search) return true;
              const text = [
                pub.titulo,
                pub.descricao,
                pub.categoria_nome,
                pub.tipo,
                pub.autor,
              ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
              return text.includes(
                search.toLowerCase(),
              );
            })
            .map((pub) => (
            <div
              key={pub.id}
              className="
            bg-white
            rounded-2xl
            shadow-lg
            overflow-hidden
            hover:scale-[1.02]
            transition
            h-full
            flex
            flex-col
            "
            >
              {pub.imagem ? (
                <img
                  src={toMediaUrl(pub.imagem)}
                  className="
            w-full
            aspect-video
            object-cover
            "
                />
              ) : (
                <div className="w-full aspect-video bg-gradient-to-br from-green-100 via-lime-100 to-slate-100 flex items-center justify-center text-sm font-medium text-slate-500">
                  Sem imagem
                </div>
              )}

              <div className="p-5 flex flex-col flex-1">
                <div
                  className="
            flex
            justify-between
            mb-3
            "
                >
                  <span
                    className="
            bg-green-100
            text-green-700
            px-3
            py-1
            rounded-full
            text-sm
            "
                  >
                    {pub.tipo}
                  </span>
                </div>

                <h2
                  className="
            text-xl
            font-bold
            min-h-[56px]
            line-clamp-2
            "
                >
                  {pub.titulo}
                </h2>

                <p
                  className="
            text-gray-600
            mt-3
            min-h-[72px]
            line-clamp-3
            "
                >
                  {pub.descricao}
                </p>

                <div
                  className="
            mt-auto
            pt-4
            text-sm
            text-gray-500
            space-y-2
            "
                >
                  <p className="flex items-center gap-2 min-h-[24px]">
                    <FaUser className="shrink-0" />

                    <span className="truncate">
                      {pub.autor ||
                        "Sistema"}
                    </span>
                  </p>

                  <p className="flex items-center gap-2 min-h-[24px]">
                    <FaBookOpen className="shrink-0" />

                    <span className="truncate">
                      {pub.categoria_nome ||
                        "Sem categoria"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Publicações Recentes
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {publicacoes.map((pub) => (

                    <div
                        key={pub.id}
                        className="bg-white rounded-2xl shadow-lg p-5"
                    >
                        <h2 className="text-xl font-bold">
                            {pub.disciplina}
                        </h2>

                        <p>
                            👨‍🏫 {pub.explicador}
                        </p>

                        <p>
                            🕒 {pub.horario}
                        </p>

                        <p>
                            🎓 {pub.nivel}
                        </p>

                        <p>
                            👥 {pub.vagas} vagas
                        </p>

                        {pub.localizacao && (
                            <>
                                <p>
                                    📍 {pub.localizacao.provincia}
                                </p>

                                <p>
                                    🏙️ {pub.localizacao.municipio}
                                </p>

                                <p>
                                    🏠 {pub.localizacao.endereco}
                                </p>
                            </>
                        )}

                    </div>

                ))}

            </div>

        </div> */}

      <Footer />
    </div>
  );
}
export default LandingPageP;
