import React, {
  useState,
  useEffect,
} from "react";
import {
  FaTrophy,
  FaUsers,
  FaSearch,
  FaMedal,
} from "react-icons/fa";
import { BsPlusLg } from "react-icons/bs";
import Navbar2 from "../components/navBar/navBar2";
import Footer from "../components/footer/footer";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";

function CompeticoesPage() {
  const [search, setSearch] =
    useState("");
  const [competicoes, setCompeticoes] =
    useState([]);
  const [vencedores, setVencedores] =
    useState([]);
  const [categorias, setCategorias] =
    useState([]);
  const [showModal, setShowModal] =
    useState(false);
  const [imagemFile, setImagemFile] =
    useState(null);

  // Form State
  const [form, setForm] = useState({
    title: "",
    descricao: "",
    categoria: "",
    novaCategoria: "",
    tags: "",
    published: true,
    dias: "",
    horario: "",
    publico:
      "Estudantes Universitários",
    tema: "",
    requisitos: "",
    turma: "",
    disciplina: "",
    curso: "",
    premio: "",
  });

  const fetchCompeticoes = () => {
    api
      .get("competicoes/")
      .then((res) =>
        setCompeticoes(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching competitions:",
          err,
        ),
      );
  };

  const fetchVencedores = () => {
    api
      .get("vencedores/")
      .then((res) =>
        setVencedores(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching winners:",
          err,
        ),
      );
  };

  useEffect(() => {
    fetchCompeticoes();
    fetchVencedores();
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

  const handleAddCompeticao =
    async () => {
      try {
        const formData = new FormData();
        formData.append(
          "title",
          form.title || "Competição",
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
          "dias",
          form.dias || "A definir",
        );
        formData.append(
          "horario",
          form.horario || "A definir",
        );
        formData.append(
          "publico",
          form.publico ||
            "Não informado",
        );
        formData.append(
          "tema",
          form.tema ||
            form.title ||
            "Tema livre",
        );
        formData.append(
          "requisitos",
          form.requisitos ||
            "Sem requisitos informados",
        );
        formData.append(
          "turma",
          form.turma,
        );
        formData.append(
          "disciplina",
          form.disciplina,
        );
        formData.append(
          "curso",
          form.curso,
        );
        formData.append(
          "premio",
          form.premio ||
            "Sem prémio definido",
        );
        if (imagemFile) {
          formData.append(
            "imagem",
            imagemFile,
          );
        }

        await api.post(
          "competicoes/",
          formData,
        );
        fetchCompeticoes();
        setForm({
          title: "",
          descricao: "",
          categoria: "",
          novaCategoria: "",
          tags: "",
          published: true,
          dias: "",
          horario: "",
          publico:
            "Estudantes Universitários",
          tema: "",
          requisitos: "",
          turma: "",
          disciplina: "",
          curso: "",
          premio: "",
        });
        setImagemFile(null);
        setShowModal(false);
      } catch (err) {
        alert(
          "Erro ao publicar competição.",
        );
      }
    };

  const filtered = competicoes.filter(
    (c) => {
      if (!search) return true;
      const text = [c.title, c.descricao, c.categoria_nome, c.tipo]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return text.includes(search.toLowerCase());
    }
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar2 />

      {/* HERO */}
      <section className="min-h-screen flex items-center bg-gradient-to-r from-green-800 via-green-700 to-lime-500 dark:from-gray-950 dark:via-gray-900 dark:to-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold">
                Competições
                <span className="block text-lime-200">
                  Académicas & Desafios
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-100">
                Participa em competições
                académicas, ganha
                prémios e mostra as tuas
                habilidades.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <a
                  href="#competicoes-section"
                  className="bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
                >
                  Ver Competições
                </a>
                <a
                  href="#vencedores-section"
                  className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition"
                >
                  Vencedores
                </a>
              </div>
            </div>

            {/* RIGHT STATS */}
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white/10 p-6 rounded-3xl">
                <FaTrophy className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-3xl font-bold">
                  {competicoes.length}+
                </h2>
                <p>Competições</p>
              </div>

              <div className="bg-white/10 p-6 rounded-3xl">
                <FaUsers className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-3xl font-bold">
                  1000+
                </h2>
                <p>Participantes</p>
              </div>

              <div className="bg-white/10 p-6 rounded-3xl col-span-2">
                <FaMedal className="text-4xl text-lime-200 mb-4" />
                <h2 className="text-3xl font-bold">
                  Prémios Reais
                </h2>
                <p>
                  Reconhecimento
                  académico e financeiro
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH + ADD */}
      <section
        className="max-w-7xl mx-auto px-6 py-12"
        id="competicoes-section"
      >
        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* SEARCH */}
            <div className="relative flex-1 w-full">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Pesquisar competições..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value,
                  )
                }
                className="w-full border rounded-xl p-4 pl-12 dark:bg-gray-900 dark:text-white dark:border-gray-700 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* ADD COMPETITION */}
            <button
              onClick={() =>
                setShowModal(true)
              }
              className="flex items-center gap-2 bg-gradient-to-r from-green-700 to-lime-500 text-white px-6 py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              <BsPlusLg />
              Add Competição
            </button>
          </div>
        </div>
      </section>

      {/* LISTA COMPETIÇÕES */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="bg-white dark:bg-gray-800 rounded-3xl p-7 shadow-lg hover:-translate-y-2 transition border border-gray-100 dark:border-gray-700 h-full flex flex-col"
            >
              {c.imagem && (
                <img
                  src={toMediaUrl(
                    c.imagem,
                  )}
                  alt={c.title}
                  className="w-full aspect-video object-cover rounded-2xl mb-5"
                />
              )}

              <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {c.title}
              </h3>

              {c.descricao && (
                <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm">
                  {c.descricao}
                </p>
              )}

              <div className="mt-5 space-y-3 text-gray-600 dark:text-gray-300 text-sm">
                <p>
                  <strong>Dias:</strong>{" "}
                  {c.dias}
                </p>
                <p>
                  <strong>
                    Horário:
                  </strong>{" "}
                  {c.horario}
                </p>
                <p>
                  <strong>
                    Público:
                  </strong>{" "}
                  {c.publico}
                </p>
                <p>
                  <strong>Tema:</strong>{" "}
                  {c.tema}
                </p>
                <p>
                  <strong>
                    Requisitos:
                  </strong>{" "}
                  {c.requisitos}
                </p>

                {c.turma && (
                  <p>
                    <strong>
                      Turma:
                    </strong>{" "}
                    {c.turma}
                  </p>
                )}
                {c.disciplina && (
                  <p>
                    <strong>
                      Disciplina:
                    </strong>{" "}
                    {c.disciplina}
                  </p>
                )}
                {c.curso && (
                  <p>
                    <strong>
                      Curso:
                    </strong>{" "}
                    {c.curso}
                  </p>
                )}

                <p className="text-green-700 dark:text-lime-300 font-bold text-lg mt-4">
                  Prémio: {c.premio}
                </p>
              </div>
              </div>

              <button className="mt-auto w-full bg-gradient-to-r from-green-700 to-lime-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition text-sm">
                Participar
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* VENCEDORES */}
      <section
        className="bg-white dark:bg-black py-20 border-t border-gray-100 dark:border-gray-900"
        id="vencedores-section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <FaMedal className="text-green-700 text-3xl" />
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
              Vencedores Anteriores
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {vencedores.map((v) => (
              <div
                key={v.id}
                className="border rounded-3xl p-6 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50"
              >
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {v.nome}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">
                  Competição:{" "}
                  {v.competencia}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Ano: {v.ano}
                </p>
                <p className="text-green-700 dark:text-lime-300 font-bold mt-2">
                  Prémio: {v.premio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL ADICIONAR COMPETIÇÃO */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-3xl p-8 shadow-2xl border dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              Nova Competição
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
                  Título da Competição *
                </label>
                <input
                  placeholder="Ex: Olimpíadas de Física"
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Dias / Data *
                </label>
                <input
                  placeholder="Ex: 25 de Junho"
                  value={form.dias}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      dias: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Horário *
                </label>
                <input
                  placeholder="Ex: 09h - 13h"
                  value={form.horario}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      horario:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Público-Alvo
                </label>
                <input
                  placeholder="Ex: Estudantes de Engenharia"
                  value={form.publico}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      publico:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Tema da Competição *
                </label>
                <input
                  placeholder="Ex: Termodinâmica e Eletromagnetismo"
                  value={form.tema}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      tema: e.target
                        .value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Requisitos *
                </label>
                <textarea
                  placeholder="Requisitos para participar..."
                  value={
                    form.requisitos
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      requisitos:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white h-20 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Prémio *
                </label>
                <input
                  placeholder="Ex: 300.000 Kz"
                  value={form.premio}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      premio:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Turma (Opcional)
                </label>
                <input
                  placeholder="Ex: LEI-3A"
                  value={form.turma}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      turma:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Disciplina (Opcional)
                </label>
                <input
                  placeholder="Ex: Física II"
                  value={
                    form.disciplina
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      disciplina:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Curso (Opcional)
                </label>
                <input
                  placeholder="Ex: Eng. Informática"
                  value={form.curso}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      curso:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex-1 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={
                  handleAddCompeticao
                }
                className="flex-1 py-1.5 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-lg hover:opacity-95 transition font-semibold"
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

export default CompeticoesPage;
