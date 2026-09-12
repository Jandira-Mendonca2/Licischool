import React, {
  useMemo,
  useState,
  useEffect,
} from "react";
import {
  FaPoll,
  FaPlus,
  FaCheckCircle,
  FaUsers,
  FaSearch,
} from "react-icons/fa";
import Navbar2 from "../components/navBar/navBar2";
import Footer from "../components/footer/footer";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";

function InqueritosPage() {
  const [inqueritos, setInqueritos] =
    useState([]);
  const [showModal, setShowModal] =
    useState(false);
  const [categorias, setCategorias] =
    useState([]);
  const [imagemFile, setImagemFile] =
    useState(null);
  const [votedItems, setVotedItems] =
    useState({}); // Stores which item has been voted by id -> option key
  const [form, setForm] = useState({
    question: "",
    description: "",
    categoria: "",
    novaCategoria: "",
    tags: "",
    published: true,
    option1: "",
    option2: "",
    option3: "",
    option4: "",
  });

  const [search, setSearch] =
    useState("");

  const filteredInqueritos = useMemo(
    () => {
      return inqueritos.filter(
        (item) => {
          const text = [
            item.question,
            item.description,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return text.includes(
            search.toLowerCase(),
          );
        },
      );
    },
    [inqueritos, search],
  );

  const fetchInqueritos = () => {
    api
      .get("inqueritos/")
      .then((res) =>
        setInqueritos(
          res.data.results || res.data,
        ),
      )
      .catch((err) =>
        console.error(
          "Error fetching surveys:",
          err,
        ),
      );
  };

  useEffect(() => {
    fetchInqueritos();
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

  const handleVote = async (
    id,
    optionKey,
  ) => {
    try {
      const res = await api.post(
        `inqueritos/${id}/vote/`,
        { option: optionKey },
      );
      setInqueritos((prev) =>
        prev.map((item) =>
          item.id === id
            ? res.data
            : item,
        ),
      );
      setVotedItems((prev) => ({
        ...prev,
        [id]: optionKey,
      }));
    } catch (err) {
      console.error(
        "Error voting:",
        err,
      );
      alert("Erro ao registar voto.");
    }
  };

  const handleCreateInquerito =
    async () => {
      try {
        const formData = new FormData();
        formData.append(
          "question",
          form.question || "Inquérito",
        );
        formData.append(
          "description",
          form.description,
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
          "option1",
          form.option1 || "Opção 1",
        );
        formData.append(
          "option2",
          form.option2 || "Opção 2",
        );
        formData.append(
          "option3",
          form.option3 || "",
        );
        formData.append(
          "option4",
          form.option4 || "",
        );
        if (imagemFile) {
          formData.append(
            "imagem",
            imagemFile,
          );
        }

        await api.post(
          "inqueritos/",
          formData,
        );
        fetchInqueritos();
        setForm({
          question: "",
          description: "",
          categoria: "",
          novaCategoria: "",
          tags: "",
          published: true,
          option1: "",
          option2: "",
          option3: "",
          option4: "",
        });
        setImagemFile(null);
        setShowModal(false);
      } catch (err) {
        console.error(
          "Error creating survey:",
          err,
        );
        alert(
          "Erro ao criar inquérito.",
        );
      }
    };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar2 />

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-green-800 via-green-700 to-lime-500 dark:from-gray-950 dark:via-gray-900 dark:to-black text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center lg:text-left">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Sondagens &
                <span className="block text-lime-200">
                  Inquéritos de Opinião
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-100 leading-relaxed">
                Partilha a tua voz e
                ajuda a moldar a nossa
                comunidade académica.
                Vota nos inquéritos
                institucionais e vê os
                resultados ao vivo.
              </p>
              <button
                onClick={() =>
                  setShowModal(true)
                }
                className="mt-8 flex items-center gap-2 bg-white text-green-800 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition shadow-lg mx-auto lg:mx-0"
              >
                <FaPlus /> Novo
                Inquérito
              </button>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl w-full max-w-md">
                <div className="flex items-center gap-4 mb-6">
                  <FaPoll className="text-4xl text-lime-200" />
                  <h3 className="text-2xl font-bold">
                    Participação Ativa
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                    <span className="text-gray-100">
                      Total Sondagens
                    </span>
                    <span className="text-2xl font-bold text-lime-200">
                      {
                        filteredInqueritos.length
                      }
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                    <span className="text-gray-100">
                      Votos Registados
                    </span>
                    <span className="text-2xl font-bold text-lime-200">
                      {filteredInqueritos.reduce(
                        (acc, curr) =>
                          acc +
                          curr.votes1 +
                          curr.votes2 +
                          (curr.votes3 ||
                            0) +
                          (curr.votes4 ||
                            0),
                        0,
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SONDAGENS LIST */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-10">
          <FaPoll className="text-green-700 text-3xl" />
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white">
            Inquéritos Ativos
          </h2>
        </div>

        <div className="relative mb-8">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Pesquisar inquéritos..."
            className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white rounded-xl p-4 pl-12 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredInqueritos.map((item) => {
            const totalVotes =
              item.votes1 +
              item.votes2 +
              (item.votes3 || 0) +
              (item.votes4 || 0);

            const getPercentage = (
              votes,
            ) => {
              if (totalVotes === 0)
                return 0;
              return Math.round(
                (votes / totalVotes) *
                  100,
              );
            };

            const userVoted =
              votedItems[item.id];

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 h-full flex flex-col"
              >
                {item.imagem && (
                  <img
                    src={toMediaUrl(
                      item.imagem,
                    )}
                    alt={item.question}
                    className="w-full aspect-video object-cover rounded-2xl mb-5"
                  />
                )}
                <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {item.question}
                </h3>
                {item.description && (
                  <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                    {item.description}
                  </p>
                )}

                <div className="space-y-4">
                  {/* Opção 1 */}
                  <div className="relative">
                    {userVoted ? (
                      <div className="w-full bg-gray-100 dark:bg-gray-700 h-12 rounded-xl overflow-hidden relative flex items-center px-4 justify-between border dark:border-gray-600">
                        <div
                          className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500/20 to-lime-500/20 transition-all duration-1000"
                          style={{
                            width: `${getPercentage(item.votes1)}%`,
                          }}
                        />
                        <span className="font-semibold text-gray-700 dark:text-gray-200 z-10 flex items-center gap-2">
                          {item.option1}{" "}
                          {userVoted ===
                            "option1" && (
                            <FaCheckCircle className="text-green-600" />
                          )}
                        </span>
                        <span className="font-bold text-green-700 dark:text-lime-300 z-10">
                          {getPercentage(
                            item.votes1,
                          )}
                          % (
                          {item.votes1})
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          handleVote(
                            item.id,
                            "option1",
                          )
                        }
                        className="w-full h-10 border border-gray-300 dark:border-gray-600 hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950/20 text-gray-700 dark:text-gray-200 font-semibold rounded-lg text-left px-4 transition text-sm"
                      >
                        {item.option1}
                      </button>
                    )}
                  </div>

                  {/* Opção 2 */}
                  <div className="relative">
                    {userVoted ? (
                      <div className="w-full bg-gray-100 dark:bg-gray-700 h-12 rounded-xl overflow-hidden relative flex items-center px-4 justify-between border dark:border-gray-600">
                        <div
                          className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500/20 to-lime-500/20 transition-all duration-1000"
                          style={{
                            width: `${getPercentage(item.votes2)}%`,
                          }}
                        />
                        <span className="font-semibold text-gray-700 dark:text-gray-200 z-10 flex items-center gap-2">
                          {item.option2}{" "}
                          {userVoted ===
                            "option2" && (
                            <FaCheckCircle className="text-green-600" />
                          )}
                        </span>
                        <span className="font-bold text-green-700 dark:text-lime-300 z-10">
                          {getPercentage(
                            item.votes2,
                          )}
                          % (
                          {item.votes2})
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          handleVote(
                            item.id,
                            "option2",
                          )
                        }
                        className="w-full h-10 border border-gray-300 dark:border-gray-600 hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950/20 text-gray-700 dark:text-gray-200 font-semibold rounded-lg text-left px-4 transition text-sm"
                      >
                        {item.option2}
                      </button>
                    )}
                  </div>

                  {/* Opção 3 (opcional) */}
                  {item.option3 && (
                    <div className="relative">
                      {userVoted ? (
                        <div className="w-full bg-gray-100 dark:bg-gray-700 h-12 rounded-xl overflow-hidden relative flex items-center px-4 justify-between border dark:border-gray-600">
                          <div
                            className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500/20 to-lime-500/20 transition-all duration-1000"
                            style={{
                              width: `${getPercentage(item.votes3)}%`,
                            }}
                          />
                          <span className="font-semibold text-gray-700 dark:text-gray-200 z-10 flex items-center gap-2">
                            {
                              item.option3
                            }{" "}
                            {userVoted ===
                              "option3" && (
                              <FaCheckCircle className="text-green-600" />
                            )}
                          </span>
                          <span className="font-bold text-green-700 dark:text-lime-300 z-10">
                            {getPercentage(
                              item.votes3,
                            )}
                            % (
                            {
                              item.votes3
                            }
                            )
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={() =>
                            handleVote(
                              item.id,
                              "option3",
                            )
                          }
                          className="w-full h-10 border border-gray-300 dark:border-gray-600 hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950/20 text-gray-700 dark:text-gray-200 font-semibold rounded-lg text-left px-4 transition text-sm"
                        >
                          {item.option3}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Opção 4 (opcional) */}
                  {item.option4 && (
                    <div className="relative">
                      {userVoted ? (
                        <div className="w-full bg-gray-100 dark:bg-gray-700 h-12 rounded-xl overflow-hidden relative flex items-center px-4 justify-between border dark:border-gray-600">
                          <div
                            className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500/20 to-lime-500/20 transition-all duration-1000"
                            style={{
                              width: `${getPercentage(item.votes4)}%`,
                            }}
                          />
                          <span className="font-semibold text-gray-700 dark:text-gray-200 z-10 flex items-center gap-2">
                            {
                              item.option4
                            }{" "}
                            {userVoted ===
                              "option4" && (
                              <FaCheckCircle className="text-green-600" />
                            )}
                          </span>
                          <span className="font-bold text-green-700 dark:text-lime-300 z-10">
                            {getPercentage(
                              item.votes4,
                            )}
                            % (
                            {
                              item.votes4
                            }
                            )
                          </span>
                        </div>
                      ) : (
                        <button
                          onClick={() =>
                            handleVote(
                              item.id,
                              "option4",
                            )
                          }
                          className="w-full h-10 border border-gray-300 dark:border-gray-600 hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950/20 text-gray-700 dark:text-gray-200 font-semibold rounded-lg text-left px-4 transition text-sm"
                        >
                          {item.option4}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                </div>
                <div className="mt-auto flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <FaUsers />{" "}
                    {totalVotes} votos
                    totais
                  </span>
                  {userVoted && (
                    <span className="text-green-600 font-semibold">
                      Obrigado por
                      votar!
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MODAL CRIAR INQUÉRITO */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-3xl p-8 shadow-2xl border dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-2">
              <FaPoll className="text-green-600" />{" "}
              Criar Novo Inquérito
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
                  placeholder="Título / pergunta do inquérito *"
                  value={form.question}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      question:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
                <textarea
                  placeholder="Descrição / contexto da publicação"
                  value={
                    form.description
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description:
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
                  Opção 1 *
                </label>
                <input
                  placeholder="Opção 1"
                  value={form.option1}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      option1:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Opção 2 *
                </label>
                <input
                  placeholder="Opção 2"
                  value={form.option2}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      option2:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Opção 3 (Opcional)
                </label>
                <input
                  placeholder="Opção 3"
                  value={form.option3}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      option3:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
                  Opção 4 (Opcional)
                </label>
                <input
                  placeholder="Opção 4"
                  value={form.option4}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      option4:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6 items-center justify-around">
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
                  handleCreateInquerito
                }
                // className="flex-1 py-1.5 bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-lg hover:opacity-95 transition font-semibold shadow-lg"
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

export default InqueritosPage;
