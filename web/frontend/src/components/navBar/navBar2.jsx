import React, {
  useState,
  useEffect,
} from "react";
import {
  IoIosCart,
  IoIosLogIn,
  IoIosLogOut,
  IoMdArrowDropdown,
  IoMdSearch,
  IoMdMenu,
  IoMdClose,
} from "react-icons/io";
import DarkMode from "../navBar/DarkMode";
import {
  Link,
  useNavigate,
} from "react-router-dom";

const MenuLinks = [
  {
    id: 1,
    name: "Inicio",
    link: "/landingPageP",
  },
  {
    id: 2,
    name: "Competições",
    link: "/competicoes",
  },
  {
    id: 3,
    name: "Explicações",
    link: "/explicacoes",
  },
  {
    id: 4,
    name: "Inquéritos",
    link: "/inqueritos",
  },
  {
    id: 5,
    name: "Perdidos e achados",
    link: "/perdidosAchados",
  },
  {
    id: 6,
    name: "Tutoria",
    link: "/tutoria",
  },
  {
    id: 7,
    name: "Dashboard",
    link: "/dashboard",
  },
];

const DropdownLinks = [
  {
    id: 1,
    name: "Venda",
    link: "/venda",
  },
  {
    id: 2,
    name: "Aluguel",
    link: "/aluguel",
  },
];

const Navbar2 = () => {
  const navigate = useNavigate();
  const hasToken = Boolean(
    localStorage.getItem("token"),
  );
  const role = localStorage.getItem("role");
  const [
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  ] = useState(false);
  const [searchQuery, setSearchQuery] =
    useState("");
  const [
    searchResults,
    setSearchResults,
  ] = useState([]);
  const [
    openDropdown,
    setOpenDropdown,
  ] = useState(false);

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      fetch(
        `http://127.0.0.1:8000/api/v1/products/?search=${searchQuery}`,
      )
        .then((res) => res.json())
        .then((data) =>
          setSearchResults(
            data.results || data,
          ),
        )
        .catch((err) =>
          console.error(err),
        );
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  return (
    <div className="bg-slate-300 dark:bg-gray-700 dark:text-white duration-200 relative z-40">
      <div className="py-4">
        <div className="container flex justify-between items-center">
          {/* secção de logos e links */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-primary font-semibold tracking-widest text-2xl  sm:text-3xl"
            >
              LiciSchool
            </Link>
            {/* Itens do menu */}
            <div className="hidden lg:block">
              <ul className="flex items-center gap-2">
                {MenuLinks.filter(
                  (data) => data.name !== "Dashboard" || role === "admin"
                ).map(
                  (data) => (
                    <li key={data.id}>
                      <Link
                        to={data.link}
                        className="inline-block px-4 font-semibold text-gray-500 hover:text-black  dark:text-white dark:hover:text-primary duration-200"
                      >
                        {data.name}
                      </Link>
                    </li>
                  ),
                )}

                {/* Dropdown */}
                {/* <li className='relative cursor-pointer group'>
                    <Link to="/" className='flex items-center gap-[2px] font-semibold text-gray-500 dark:hover:text-primary dark:text-white py-2'>
                      E-commerce

                      <span>

                      <IoMdArrowDropdown className='group-hover:rotate-180 duration-300'/>
                      </span>
                    </Link>
                    {/* Dropdown links
                    <div className='absolute z-[9999] hidden group-hover:block w-[100px] rounded-md bg-white shadow-md dark:bg-gray-900 p-2 dark:text-white '>
                      <ul className='space-y-2'>
                        {
                          DropdownLinks.map((data)=>(
                            <li key={data.id}>
                               <Link className='text-gray-500
                              hover:text-black dark:hover:text-primary dark:text-white duration-200 p-2 inline-block w-full hover:bg-primary/20 rounded-md
                              font-semibold '
                               to={data.link}>{data.name}</Link>
                               <Link
                                to={data.link}
                                className="text-gray-500 hover:text-black dark:hover:text-primary dark:text-white duration-200 p-2 inline-block w-full hover:bg-primary/20 rounded-md font-semibold"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {data.name}
                              </Link>
                            </li>
                          ))
                        }
                      </ul>
                    </div>
                  </li> */}
                <li className="relative">
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        !openDropdown,
                      )
                    }
                    className="flex items-center gap-1 font-semibold text-gray-500 dark:text-white"
                  >
                    E-commerce
                    <IoMdArrowDropdown />
                  </button>

                  {openDropdown && (
                    <div className="absolute mt-2 w-40 bg-white dark:bg-gray-900 shadow-md rounded-md p-2">
                      {DropdownLinks.map(
                        (item) => (
                          <Link
                            key={
                              item.id
                            }
                            to={
                              item.link
                            }
                            className="block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                            onClick={() =>
                              setOpenDropdown(
                                false,
                              )
                            }
                          >
                            {item.name}
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </li>
              </ul>
            </div>
          </div>

          {/* Menu a direita */}
          <div className="flex justify-between  items-center gap-4">
            {/* Area de pesquisa */}
            <div className="relative group flex items-center justify-center w-[40px] h-[40px] max-sm:w-[35px]">
              <input
                type="text"
                placeholder="Pesquisar"
                className="search-bar dark:bg-transparent"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(
                    e.target.value,
                  )
                }
              />
              <IoMdSearch className="text-xl cursor-pointer bg-transparent text-gray-600 group-hover:text-primary dark:text-gray-400 absolute top-1/2 -translate-y-1/2 right-2 duration-200 pointer-events-none z-50" />

              {/* Resultados da Pesquisa */}
              {searchQuery.trim()
                .length > 0 && (
                <div className="absolute top-[100%] right-0 mt-2 w-[250px] bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 z-[9999] overflow-hidden">
                  {searchResults.length >
                  0 ? (
                    <ul className="max-h-[300px] overflow-y-auto">
                      {searchResults.map(
                        (product) => (
                          <li
                            key={
                              product.id
                            }
                            className="border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer p-3"
                          >
                            <Link
                              to="/"
                              onClick={() =>
                                setSearchQuery(
                                  "",
                                )
                              }
                              className="flex flex-col"
                            >
                              <span className="font-semibold text-gray-800 dark:text-white line-clamp-1">
                                {
                                  product.title
                                }
                              </span>
                              <span className="text-sm text-primary font-bold">
                                {
                                  product.price
                                }{" "}
                                Kz
                              </span>
                            </Link>
                          </li>
                        ),
                      )}
                    </ul>
                  ) : (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
                      Nenhum produto
                      encontrado.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* order-button seccao */}
            <button className="relative p-3">
              <IoIosCart className="text-xl text-gray-600 dark:text-gray-400" />
              <div className="w-4 h-4 bg-red-500 text-white rounded-full absolute top-0 right-0 flex items-center justify-center text-xs">
                4
              </div>
            </button>
            {hasToken ? (
              <div className="relative p-3">
                <button
                  onClick={() => {
                    localStorage.removeItem(
                      "token",
                    );
                    localStorage.removeItem(
                      "role",
                    );
                    navigate("/");
                  }}
                  className="hover:scale-105 transition"
                >
                  <IoIosLogOut className="text-2xl text-gray-600 dark:text-gray-400 hover:text-red-500" />
                </button>
              </div>
            ) : (
              <div className="relative p-3">
                <button
                  onClick={() =>
                    navigate("/login")
                  }
                  className="hover:scale-105 transition"
                  title="Entrar"
                  aria-label="Entrar"
                >
                  <IoIosLogIn className="text-2xl text-gray-600 dark:text-gray-400 hover:text-green-600" />
                </button>
              </div>
            )}
            {/* Area dos temas */}
            <div>
              <DarkMode />
            </div>

            {/* Botão de Menu Mobile */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() =>
                  setIsMobileMenuOpen(
                    !isMobileMenuOpen,
                  )
                }
                className="text-3xl text-gray-600 dark:text-white transition-all duration-200 hover:text-primary"
              >
                {isMobileMenuOpen ? (
                  <IoMdClose />
                ) : (
                  <IoMdMenu />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Dropdown Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-300 dark:bg-gray-700 w-full absolute top-[100%] left-0 shadow-lg border-t border-gray-400 dark:border-gray-600  p-4 z-50 transition-all duration-300">
          <ul className="flex flex-col gap-4">
            {MenuLinks.filter(
              (data) => data.name !== "Dashboard" || role === "admin"
            ).map((data) => (
              <li key={data.id}>
                <Link
                  to={data.link}
                  className="inline-block w-full font-semibold text-gray-500 hover:text-black dark:text-white dark:hover:text-primary duration-200 text-lg"
                  onClick={() =>
                    setIsMobileMenuOpen(
                      false,
                    )
                  }
                >
                  {data.name}
                </Link>
              </li>
            ))}
            <li className="flex flex-col text-lg font-semibold text-gray-500 dark:text-white border-t border-gray-400 dark:border-gray-500 pt-2 mt-2">
              <div className="py-2">
                E-commerce
              </div>
              <ul className="pl-6 space-y-3 mt-2">
                {DropdownLinks.map(
                  (data) => (
                    <li key={data.id}>
                      <Link
                        className="text-gray-500 hover:text-black dark:hover:text-primary dark:text-white duration-200 inline-block w-full"
                        to={data.link}
                        onClick={() =>
                          setIsMobileMenuOpen(
                            false,
                          )
                        }
                      >
                        {data.name}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar2;
