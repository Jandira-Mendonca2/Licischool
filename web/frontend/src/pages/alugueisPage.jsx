import React, {
  useEffect,
  useState,
} from "react";
import { FaSearch } from "react-icons/fa";
import { BsPlusLg } from "react-icons/bs";
import Navbar2 from "../components/navBar/navBar2";
import Footer from "../components/footer/footer";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";

function AlugueisPage() {
  const [search, setSearch] =
    useState("");
  const [showModal, setShowModal] =
    useState(false);
  const [items, setItems] = useState(
    [],
  );
  const [categorias, setCategorias] =
    useState([]);
  const [imagemFile, setImagemFile] =
    useState(null);
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    categoria: "",
    novaCategoria: "",
    tags: "",
    published: true,
    nome_produto: "",
    preco_dia: "",
    local_aluguel_text: "",
    possui_entrega: false,
    contacto: "",
    disponivel: true,
  });

  const fetchItems = () => {
    api
      .get("alugueis/")
      .then((res) => res.data)
      .then((data) => {
        const results =
          data.results || data;
        setItems(
          results.map((item) => ({
            ...item,
            imagem: toMediaUrl(
              item.imagem,
            ),
          })),
        );
      })
      .catch((err) =>
        console.error(
          "Erro ao carregar alugueis:",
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
        "titulo",
        form.titulo ||
          form.nome_produto ||
          "Aluguel",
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
        "nome_produto",
        form.nome_produto ||
          form.titulo ||
          "Produto para aluguel",
      );
      formData.append(
        "preco_dia",
        Number(form.preco_dia || 0),
      );
      if (form.local_aluguel_text) {
        formData.append(
          "local_aluguel_text",
          form.local_aluguel_text,
        );
      }
      formData.append(
        "possui_entrega",
        form.possui_entrega,
      );
      formData.append(
        "contacto",
        form.contacto ||
          "Não informado",
      );
      formData.append(
        "disponivel",
        form.disponivel,
      );
      if (imagemFile) {
        formData.append(
          "imagem",
          imagemFile,
        );
      }

      await api.post(
        "alugueis/",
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
        nome_produto: "",
        preco_dia: "",
        local_aluguel_text: "",
        possui_entrega: false,
        contacto: "",
        disponivel: true,
      });
      setImagemFile(null);
      setShowModal(false);
    } catch (err) {
      alert(
        "Erro ao publicar aluguel.",
      );
    }
  };

  const filtered = items.filter(
    (item) => {
      if (!search) return true;
      const text = [item.nome_produto, item.titulo, item.descricao, item.local_aluguel]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return text.includes(search.toLowerCase());
    }
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar2 />

      <section className="bg-gradient-to-r from-green-800 to-lime-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold">
            Aluguel Académico
          </h1>
          <p className="mt-4 text-white/80">
            Publique equipamentos,
            livros e materiais
            disponíveis para aluguel.
          </p>
          <button
            onClick={() =>
              setShowModal(true)
            }
            className="mt-6 flex items-center gap-2 bg-white text-green-800 px-5 py-3 rounded-xl font-semibold"
          >
            <BsPlusLg />
            Novo Aluguel
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="relative">
          <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Pesquisar itens para aluguel..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full h-12 pl-12 rounded-xl border dark:bg-gray-800 dark:border-gray-700"
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md flex flex-col h-full"
            >
              <img
                src={
                  item.imagem ||
                  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
                }
                className="aspect-video w-full object-cover"
              />
              <div className="p-5 flex flex-col flex-1">
                <h2 className="text-xl font-bold dark:text-white">
                  {item.nome_produto}
                </h2>
                <p className="text-sm text-gray-500 mt-1 flex-1">
                  {item.descricao}
                </p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="text-green-600 font-bold">
                    {item.preco_dia}{" "}
                    Kz/dia
                  </span>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      item.disponivel
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.disponivel
                      ? "Disponível"
                      : "Indisponível"}
                  </span>
                </div>
                <div className="mt-4 text-sm text-gray-500 dark:text-gray-300 space-y-1">
                  {item.local_aluguel
                    ?.endereco && (
                    <p>
                      Local:{" "}
                      {
                        item
                          .local_aluguel
                          .endereco
                      }
                    </p>
                  )}
                  {item.contacto && (
                    <p>
                      Contacto:{" "}
                      {item.contacto}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4 dark:text-white">
              Novo Aluguel
            </h2>
            <div className="space-y-3">
              <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-4 space-y-3">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  Dados da Publicação
                </h3>
                <label className="flex items-center gap-2">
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
                  placeholder="Título da publicação"
                  value={form.titulo}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      titulo:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-lg dark:bg-gray-900"
                />
                <textarea
                  placeholder="Descrição"
                  value={form.descricao}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      descricao:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-lg dark:bg-gray-900"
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
                  className="w-full p-3 border rounded-lg dark:bg-gray-900"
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
                  className="w-full p-3 border rounded-lg dark:bg-gray-900"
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
                  className="w-full p-3 border rounded-lg dark:bg-gray-900"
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
                  className="w-full p-3 border rounded-lg dark:bg-gray-900"
                />
              </div>

              <input
                placeholder="Nome do item"
                value={
                  form.nome_produto
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    nome_produto:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900"
              />
              <input
                placeholder="Local de aluguel"
                value={
                  form.local_aluguel_text
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    local_aluguel_text:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900"
              />
              <input
                placeholder="Telefone / WhatsApp"
                value={form.contacto}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contacto:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900"
              />
              <input
                placeholder="Preço por dia"
                type="number"
                value={form.preco_dia}
                onChange={(e) =>
                  setForm({
                    ...form,
                    preco_dia:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900"
              />
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={
                    form.possui_entrega
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      possui_entrega:
                        e.target
                          .checked,
                    })
                  }
                />
                Possui serviço de
                entrega
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={
                    form.disponivel
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      disponivel:
                        e.target
                          .checked,
                    })
                  }
                />
                Item disponível para
                aluguel
              </label>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex-1 h-8 border rounded-lg text-sm"
              >
                Cancelar
              </button>
              <button
                onClick={handlePublish}
                className="flex-1 h-8 bg-green-600 text-white rounded-lg text-sm"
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

export default AlugueisPage;
