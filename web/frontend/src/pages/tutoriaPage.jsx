import React, {
  useState,
  useEffect,
} from "react";
import {
  FaBookOpen,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaDownload,
} from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { BsUpload } from "react-icons/bs";
import Navbar2 from "../components/navBar/navBar2";
import Footer from "../components/footer/footer";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";

function TutoriaPage() {
  const [search, setSearch] =
    useState("");
  const [sortOrder, setSortOrder] =
    useState("desc");
  const [monografias, setMonografias] =
    useState([]);
  const [tutores, setTutores] =
    useState([]);
  const [tutorSearch, setTutorSearch] =
    useState("");
  const [showModal, setShowModal] =
    useState(false);
  const [categorias, setCategorias] =
    useState([]);
  const [
    monografiaFile,
    setMonografiaFile,
  ] = useState(null);
  const [imagemFile, setImagemFile] =
    useState(null);
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    categoria: "",
    novaCategoria: "",
    tags: "",
    published: true,
    autor: "",
    nota: "",
    area: "",
  });

  const fetchMonografias = () => {
    api
      .get("monografias/")
      .then((res) =>
        setMonografias(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching monografias:",
          err,
        ),
      );
  };

  const fetchTutores = () => {
    api
      .get("tutores/")
      .then((res) =>
        setTutores(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching tutores:",
          err,
        ),
      );
  };

  useEffect(() => {
    fetchMonografias();
    fetchTutores();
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

  const handleUploadMonografia =
    async () => {
      if (!monografiaFile) {
        alert(
          "Selecione o documento da monografia.",
        );
        return;
      }

      try {
        const formData = new FormData();
        formData.append(
          "titulo",
          form.titulo || "Monografia",
        );
        formData.append(
          "descricao",
          form.descricao,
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
          "autor",
          form.autor || "Não informado",
        );
        formData.append(
          "nota",
          Number(form.nota || 0),
        );
        formData.append(
          "area",
          form.area || "Não informada",
        );
        if (monografiaFile) {
          formData.append(
            "file_url",
            monografiaFile,
          );
        }
        if (imagemFile) {
          formData.append(
            "imagem",
            imagemFile,
          );
        }

        await api.post(
          "monografias/",
          formData,
        );
        fetchMonografias();
        setForm({
          titulo: "",
          descricao: "",
          categoria: "",
          novaCategoria: "",
          tags: "",
          published: true,
          autor: "",
          nota: "",
          area: "",
        });
        setMonografiaFile(null);
        setImagemFile(null);
        setShowModal(false);
      } catch (err) {
        console.error(
          "Error uploading monografia:",
          err,
        );
        alert(
          "Erro ao enviar monografia.",
        );
      }
    };

  const handleSolicitarTutoria = async (
    tutorId,
    currentAlunos,
  ) => {
    try {
      await api.patch(
        `tutores/${tutorId}/`,
        { alunos: currentAlunos + 1 },
      );
      alert(
        "Solicitação de tutoria enviada com sucesso!",
      );
      fetchTutores();
    } catch (err) {
      console.error(
        "Error requesting tutor:",
        err,
      );
      alert(
        "Erro ao solicitar tutoria.",
      );
    }
  };

  const filteredMonografias = [
    ...monografias,
  ]
    .filter(
      (m) => {
        if (!search) return true;
        const text = [m.titulo, m.area, m.autor, m.descricao]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return text.includes(search.toLowerCase());
      }
    )
    .sort((a, b) =>
      sortOrder === "desc"
        ? b.nota - a.nota
        : a.nota - b.nota,
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar2 />

      {/* HERO SECTION */}
      <section className="min-h-screen bg-gradient-to-r from-green-800 via-green-700 to-lime-500 text-white flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Plataforma de
                <span className="block text-lime-200">
                  Tutoria Académica
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-100 leading-relaxed">
                Pesquise monografias,
                encontre tutores
                disponíveis e faça
                upload dos seus
                trabalhos académicos
                numa única plataforma
                moderna.
              </p>

              <div className="flex gap-4 mt-8">
                <button className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
                  Explorar Monografias
                </button>

                <button className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition">
                  Encontrar Tutor
                </button>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-white/10 p-6 rounded-2xl">
                  <FaBookOpen className="text-4xl mb-4 text-lime-200" />
                  <h2 className="text-3xl font-bold">
                    {monografias.length}
                    +
                  </h2>
                  <p className="text-gray-200 mt-2">
                    Monografias
                  </p>
                </div>

                <div className="bg-white/10 p-6 rounded-2xl">
                  <FaChalkboardTeacher className="text-4xl mb-4 text-lime-200" />
                  <h2 className="text-3xl font-bold">
                    {tutores.length}+
                  </h2>
                  <p className="text-gray-200 mt-2">
                    Tutores
                  </p>
                </div>

                <div className="bg-white/10 p-6 rounded-2xl col-span-2">
                  <FaUserGraduate className="text-4xl mb-4 text-lime-200" />
                  <h2 className="text-3xl font-bold">
                    1200+
                  </h2>
                  <p className="text-gray-200 mt-2">
                    Estudantes
                    registados
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PESQUISA */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* SEARCH */}
            <div className="relative flex-1 w-full">
              <IoSearch className="absolute left-4 top-4 text-gray-400 text-xl" />
              <input
                type="text"
                placeholder="Pesquisar monografia ou área..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value,
                  )
                }
                className="w-full border border-gray-300 rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* ORDER */}
            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(
                  e.target.value,
                )
              }
              className="border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="desc">
                Maiores notas
              </option>
              <option value="asc">
                Menores notas
              </option>
            </select>

            {/* UPLOAD BUTTON */}
            <button
              onClick={() =>
                setShowModal(true)
              }
              className="flex items-center gap-2 bg-gradient-to-r from-green-700 to-lime-500 text-white px-6 py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              <BsUpload className="text-lg" />
              Upload
            </button>
          </div>
        </div>
      </section>

      {/* MONOGRAFIAS */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center gap-3 mb-8">
          <FaBookOpen className="text-green-700 text-2xl" />
          <h2 className="text-3xl font-bold text-gray-800">
            Monografias em Destaque
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonografias.map(
            (mono) => (
              <div
                key={mono.id}
                className="bg-white rounded-3xl shadow-lg p-6 hover:-translate-y-2 hover:shadow-2xl transition h-full flex flex-col"
              >
                <div className="flex justify-between items-start">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {mono.categoria_nome ||
                      mono.area}
                  </span>

                  <span className="bg-lime-100 text-lime-700 px-3 py-1 rounded-full text-sm font-bold">
                    {mono.nota}/20
                  </span>
                </div>

                {mono.imagem && (
                  <img
                    src={toMediaUrl(
                      mono.imagem,
                    )}
                    alt={mono.titulo}
                    className="w-full aspect-video object-cover rounded-2xl mt-5"
                  />
                )}

                <div className="flex-1">
                  <h3 className="text-2xl font-bold mt-5 text-gray-800">
                    {mono.titulo}
                  </h3>

                  {mono.descricao && (
                    <p className="mt-3 text-gray-600">
                      {mono.descricao}
                    </p>
                  )}

                  <p className="mt-4 text-gray-600">
                    Autor: {mono.autor}
                  </p>
                </div>

                <div className="mt-auto flex gap-3">
                  <a
                    href={
                      mono.file_url
                        ? toMediaUrl(
                            mono.file_url,
                          )
                        : undefined
                    }
                    target="_blank"
                    rel="noreferrer"
                    className={`flex-1 text-center py-2 rounded-lg font-semibold transition text-sm ${
                      mono.file_url
                        ? "bg-gradient-to-r from-green-700 to-lime-500 text-white hover:opacity-90"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    Ver Monografia
                  </a>
                  <a
                    href={
                      mono.file_url
                        ? toMediaUrl(
                            mono.file_url,
                          )
                        : undefined
                    }
                    download
                    className={`w-14 flex items-center justify-center rounded-lg transition ${
                      mono.file_url
                        ? "border border-green-600 text-green-700 hover:bg-green-700 hover:text-white"
                        : "border border-gray-300 text-gray-400 cursor-not-allowed pointer-events-none"
                    }`}
                  >
                    <FaDownload />
                  </a>
                </div>
              </div>
            ),
          )}
        </div>
      </section>

      {/* TUTORES */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <FaChalkboardTeacher className="text-green-700 text-2xl" />
            <h2 className="text-3xl font-bold text-gray-800">
              Tutores Disponíveis
            </h2>
          </div>

          <div className="relative mb-6">
            <IoSearch className="absolute left-4 top-4 text-gray-400 text-xl" />
            <input
              type="text"
              value={tutorSearch}
              onChange={(e) =>
                setTutorSearch(
                  e.target.value,
                )
              }
              placeholder="Pesquisar tutores por nome ou área..."
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutores
              .filter((tutor) => {
                if (
                  !tutorSearch
                )
                  return true;
                const text = [
                  tutor.nome,
                  tutor.area,
                ]
                  .filter(Boolean)
                  .join(" ")
                  .toLowerCase();
                return text.includes(
                  tutorSearch.toLowerCase(),
                );
              })
              .map((tutor) => (
              <div
                key={tutor.id}
                className="border border-gray-200 rounded-3xl p-6 hover:shadow-xl transition"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-700 to-lime-500 flex items-center justify-center text-white text-3xl font-bold mb-5">
                  {tutor.nome.charAt(0)}
                </div>

                <h3 className="text-2xl font-bold text-gray-800">
                  {tutor.nome}
                </h3>

                <p className="text-gray-600 mt-3">
                  Área: {tutor.area}
                </p>

                <p className="text-gray-600 mt-1">
                  Alunos orientados:{" "}
                  {tutor.alunos}
                </p>

                <button
                  onClick={() =>
                    handleSolicitarTutoria(
                      tutor.id,
                      tutor.alunos,
                    )
                  }
                  className="mt-6 w-full border border-green-600 text-green-700 py-2 rounded-lg font-semibold hover:bg-green-700 hover:text-white text-sm transition"
                >
                  Solicitar Tutoria
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPLOAD MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl border dark:border-gray-700 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Upload de Monografia
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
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
                <textarea
                  placeholder="Descrição da publicação"
                  value={form.descricao}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      descricao:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white h-24 resize-none"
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
                  <p className="text-sm text-green-600">
                    Capa:{" "}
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
                  Título da Monografia *
                </label>
                <input
                  placeholder="Ex: Segurança em Redes IoT"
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
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Autor *
                </label>
                <input
                  placeholder="Nome do Estudante"
                  value={form.autor}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      autor:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Nota (0-20)
                </label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  placeholder="Nota final obtida"
                  value={form.nota}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      nota: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Área Temática *
                </label>
                <input
                  placeholder="Ex: Cibersegurança"
                  value={form.area}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      area: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Documento (PDF)
                </label>
                {monografiaFile && (
                  <p className="text-sm text-green-600 mb-1">
                    Ficheiro:{" "}
                    {
                      monografiaFile.name
                    }
                  </p>
                )}
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) =>
                    setMonografiaFile(
                      e.target
                        .files[0] ||
                        null,
                    )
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
                onClick={
                  handleUploadMonografia
                }
                // className="flex-1 py-1.5 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-lg hover:opacity-95 transition font-semibold"
                 className="ml-2 mb-2 px-20 py-3 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-xl hover:opacity-95 transition font-semibold"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default TutoriaPage;
