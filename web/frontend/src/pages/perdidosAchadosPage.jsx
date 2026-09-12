import React, {
  useState,
  useEffect,
} from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCalendarAlt,
  FaGift,
  FaBoxOpen,
} from "react-icons/fa";
import {
  BsPlusLg,
  BsImage,
} from "react-icons/bs";
import Navbar2 from "../components/navBar/navBar2";
import Footer from "../components/footer/footer";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";

function PerdidosAchadosPage() {
  const [search, setSearch] =
    useState("");
  const [items, setItems] = useState(
    [],
  );
  const [categorias, setCategorias] =
    useState([]);
  const [imagemFile, setImagemFile] =
    useState(null);

  // Modals
  const [showModal, setShowModal] =
    useState(false);
  const [modalType, setModalType] =
    useState("perdido"); // "perdido" or "achado"

  // Form State
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    categoria: "",
    novaCategoria: "",
    tags: "",
    published: true,
    local: "",
    data: "",
    contacto: "",
    recompensa: "",
    devolucao: "",
    onde: "",
    imagem: "",
  });

  const fetchItems = () => {
    api
      .get("lostfound/")
      .then((res) =>
        setItems(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching lost & found items:",
          err,
        ),
      );
  };

  useEffect(() => {
    fetchItems();
    getCategorias()
      .then((res) =>
        setCategorias(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Erro ao carregar categorias:",
          err,
        ),
      );
  }, []);

  const handlePublish = async () => {
    try {
      const formData = new FormData();
      formData.append(
        "type",
        modalType,
      );
      formData.append(
        "titulo",
        form.titulo || "Objeto",
      );
      formData.append(
        "descricao",
        form.descricao ||
          "Sem descrição informada",
      );
      formData.append(
        "categoria",
        form.novaCategoria.trim() ||
          form.categoria,
      );
      formData.append(
        "tags",
        form.tags || "",
      );
      formData.append(
        "published",
        form.published,
      );
      formData.append(
        "local",
        form.local || "Não informado",
      );
      formData.append(
        "data",
        form.data || "Não informada",
      );
      formData.append(
        "contacto",
        form.contacto ||
          "Não informado",
      );
      if (modalType === "perdido") {
        formData.append(
          "recompensa",
          form.recompensa || "",
        );
      }
      if (modalType === "achado") {
        formData.append(
          "devolucao",
          form.devolucao || "",
        );
      }
      formData.append(
        "onde",
        form.onde || "Não informado",
      );
      if (imagemFile) {
        formData.append(
          "imagem",
          imagemFile,
        );
      }

      await api.post(
        "lostfound/",
        formData,
      );
      fetchItems();
      setForm({
        titulo: "",
        descricao: "",
        categoria: "",
        novaCategoria: "",
        tags: "",
        published: true,
        local: "",
        data: "",
        contacto: "",
        recompensa: "",
        devolucao: "",
        onde: "",
        imagem: "",
      });
      setImagemFile(null);
      setShowModal(false);
    } catch (err) {
      console.error(
        "Error creating item:",
        err,
      );
      alert("Erro ao publicar objeto.");
    }
  };

  const perdidos = items.filter(
    (item) => item.type === "perdido",
  );
  const achados = items.filter(
    (item) => item.type === "achado",
  );

  const filterFn = (item) => {
    if (!search) return true;
    const text = [item.titulo, item.local, item.descricao, item.contacto]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return text.includes(search.toLowerCase());
  };

  const filteredPerdidos =
    perdidos.filter(filterFn);

  const filteredAchados =
    achados.filter(filterFn);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar2 />

      {/* HERO */}
      <section className="min-h-screen flex items-center bg-gradient-to-r from-green-800 via-green-700 to-lime-500 dark:from-gray-950 dark:via-gray-900 dark:to-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Perdidos &
                <span className="block text-lime-200">
                  Achados
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-100 leading-relaxed">
                Plataforma para publicar
                objectos perdidos ou
                encontrados dentro da
                universidade.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <a
                  href="#perdidos-section"
                  className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
                >
                  Ver Perdidos
                </a>
                <a
                  href="#achados-section"
                  className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition"
                >
                  Ver Achados
                </a>
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                <FaBoxOpen className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-4xl font-bold">
                  {perdidos.length}+
                </h2>
                <p className="mt-2 text-gray-100">
                  Objectos Perdidos
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                <BsImage className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-4xl font-bold">
                  {achados.length}+
                </h2>
                <p className="mt-2 text-gray-100">
                  Objectos Encontrados
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 col-span-2">
                <FaGift className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-4xl font-bold">
                  Recompensas
                </h2>
                <p className="mt-2 text-gray-100">
                  Opcional para quem
                  perdeu o objecto.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH & ADD CONTROLS */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* SEARCH */}
            <div className="relative flex-1 w-full">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Pesquisar objecto ou local..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value,
                  )
                }
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* BOTÃO PERDIDO */}
            <button
              onClick={() => {
                setModalType("perdido");
                setShowModal(true);
              }}
              className="flex items-center gap-3 bg-gradient-to-r from-green-700 to-lime-500 text-white px-6 py-4 rounded-xl font-semibold hover:scale-105 transition whitespace-nowrap"
            >
              <BsPlusLg />
              Publicar Perdido
            </button>

            {/* BOTÃO ACHADO */}
            <button
              onClick={() => {
                setModalType("achado");
                setShowModal(true);
              }}
              className="flex items-center gap-3 border border-green-600 text-green-700 dark:text-white dark:border-green-500 px-6 py-4 rounded-xl font-semibold hover:bg-green-700 hover:text-white transition whitespace-nowrap"
            >
              <BsPlusLg />
              Publicar Achado
            </button>
          </div>
        </div>
      </section>

      {/* PERDIDOS SECTION */}
      <section
        className="max-w-7xl mx-auto px-6 pb-20"
        id="perdidos-section"
      >
        <div className="flex items-center gap-3 mb-10">
          <FaBoxOpen className="text-green-700 text-3xl" />
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
            Objectos Perdidos
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPerdidos.map(
            (item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300 border border-gray-100 dark:border-gray-700 h-full flex flex-col"
              >
                {item.imagem && (
                  <img
                    src={toMediaUrl(
                      item.imagem,
                    )}
                    alt={item.titulo}
                    className="w-full aspect-video object-cover"
                  />
                )}

                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm font-semibold">
                      Perdido
                    </span>
                    {item.recompensa && (
                      <span className="bg-lime-100 text-lime-700 px-4 py-1 rounded-full text-sm font-bold">
                        {
                          item.recompensa
                        }
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mt-6 text-gray-800 dark:text-white">
                    {item.titulo}
                  </h3>

                  <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm">
                    {item.descricao}
                  </p>

                  <div className="mt-6 space-y-4 text-sm">
                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <FaMapMarkerAlt className="text-green-700" />
                      <span>
                        {item.local}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <FaCalendarAlt className="text-green-700" />
                      <span>
                        {item.data}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <FaPhoneAlt className="text-green-700" />
                      <span>
                        {item.contacto}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300">
                      <strong>
                        Onde encontrar:
                      </strong>{" "}
                      {item.onde}
                    </p>
                  </div>
                  </div>

                  <a
                    href={`tel:${item.contacto}`}
                    className="mt-auto block text-center bg-gradient-to-r from-green-700 to-lime-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition text-sm"
                  >
                    Entrar em Contacto
                  </a>
                </div>
              </div>
            ),
          )}
        </div>
      </section>

      {/* ACHADOS SECTION */}
      <section
        className="bg-white dark:bg-gray-950 py-20"
        id="achados-section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <BsImage className="text-green-700 text-3xl" />
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
              Objectos Encontrados
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAchados.map(
              (item) => (
              <div
                key={item.id}
                className="bg-gray-50 dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300 border border-gray-200 dark:border-gray-700 h-full flex flex-col"
              >
                {item.imagem && (
                  <img
                    src={toMediaUrl(
                      item.imagem,
                    )}
                    alt={item.titulo}
                    className="w-full aspect-video object-cover"
                  />
                )}

                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold">
                      Encontrado
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold">
                      Disponível
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mt-6 text-gray-800 dark:text-white">
                    {item.titulo}
                  </h3>

                  <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm">
                    {item.descricao}
                  </p>

                  <div className="mt-6 space-y-4 text-sm">
                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <FaMapMarkerAlt className="text-green-700" />
                      <span>
                        {item.local}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <FaCalendarAlt className="text-green-700" />
                      <span>
                        {item.data}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <FaPhoneAlt className="text-green-700" />
                      <span>
                        {
                          item.contacto
                        }
                      </span>
                    </div>

                    {item.devolucao && (
                      <p className="text-gray-600 dark:text-gray-300">
                        <strong>
                          Quando
                          devolver:
                        </strong>{" "}
                        {
                          item.devolucao
                        }
                      </p>
                    )}

                    <p className="text-gray-600 dark:text-gray-300">
                      <strong>
                        Onde
                        encontrar:
                      </strong>{" "}
                      {item.onde}
                    </p>
                  </div>
                  </div>

                  <a
                    href={`tel:${item.contacto}`}
                    className="mt-auto block text-center border border-green-600 text-green-700 dark:text-white py-2 rounded-lg font-semibold hover:bg-green-700 hover:text-white transition text-sm"
                  >
                    Contactar Pessoa
                  </a>
                </div>
              </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* MODAL PUBLICAR PERDIDO/ACHADO */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-3xl p-8 shadow-2xl border dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              Publicar Objeto{" "}
              {modalType === "perdido"
                ? "Perdido"
                : "Encontrado"}
            </h2>

            <div className="space-y-4">
              <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-4 space-y-3">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  Dados da Publicação
                </h3>
                <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                  <input
                    type="checkbox"
                    checked={
                      form.published
                    }
                    onChange={(e) =>
                      setForm({
                        ...form,
                        published:
                          e.target
                            .checked,
                      })
                    }
                  />
                  Publicar imediatamente
                </label>
                <input
                  placeholder="Título da publicação / objeto *"
                  value={form.titulo}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      titulo:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
                <textarea
                  placeholder="Descrição / detalhes do objeto"
                  value={form.descricao}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      descricao:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white h-20 resize-none"
                />
                <select
                  value={form.categoria}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      categoria:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                >
                  <option value="">
                    Categoria existente
                    (opcional)
                  </option>
                  {categorias.map(
                    (categoria) => (
                      <option
                        key={
                          categoria.id
                        }
                        value={
                          categoria.id
                        }
                      >
                        {categoria.name}
                      </option>
                    ),
                  )}
                </select>
                <input
                  placeholder="Nova categoria (opcional)"
                  value={
                    form.novaCategoria
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      novaCategoria:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
                <input
                  placeholder="Tags separadas por vírgula"
                  value={form.tags}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      tags: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
                {imagemFile && (
                  <p className="text-sm text-green-600 mb-1">
                    Ficheiro:{" "}
                    {imagemFile.name}
                  </p>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setImagemFile(
                      e.target
                        .files[0] ||
                        null,
                    )
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Local onde{" "}
                  {modalType ===
                  "perdido"
                    ? "perdeu"
                    : "encontrou"}{" "}
                  *
                </label>
                <input
                  placeholder="Ex: Auditório Principal"
                  value={form.local}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      local:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Data *
                </label>
                <input
                  placeholder="Ex: 10 de Junho"
                  value={form.data}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      data: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Telemóvel de Contacto
                  *
                </label>
                <input
                  placeholder="Ex: 923 000 000"
                  value={form.contacto}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      contacto:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              {modalType ===
              "perdido" ? (
                <div>
                  <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                    Recompensa
                    (Opcional)
                  </label>
                  <input
                    placeholder="Ex: 5.000 Kz"
                    value={
                      form.recompensa
                    }
                    onChange={(e) =>
                      setForm({
                        ...form,
                        recompensa:
                          e.target
                            .value,
                      })
                    }
                    className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                    Horário de Devolução
                    (Opcional)
                  </label>
                  <input
                    placeholder="Ex: Seg - Sex | 08h às 14h"
                    value={
                      form.devolucao
                    }
                    onChange={(e) =>
                      setForm({
                        ...form,
                        devolucao:
                          e.target
                            .value,
                      })
                    }
                    className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Onde se encontra o
                  objeto atualmente *
                </label>
                <input
                  placeholder="Ex: Secretaria Geral ou Comigo"
                  value={form.onde}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      onde: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6 justify-around items-center">
              <button
                onClick={() =>
                  setShowModal(false)
                }
                // className="flex-1 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold"
                className=" ml-2 mb-2 px-20 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handlePublish}
                // className="flex-1 py-1.5 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-lg hover:opacity-95 transition font-semibold"
                className="ml-2 mb-2 px-20 py-3 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-xl hover:opacity-95 transition font-semibold"
              >
                Publicar
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default PerdidosAchadosPage;
