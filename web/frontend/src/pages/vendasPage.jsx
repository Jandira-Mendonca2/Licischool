import React, {
  useState,
  useEffect,
} from "react";
import {
  FaSearch,
  FaShoppingCart,
} from "react-icons/fa";
import { BsPlusLg } from "react-icons/bs";
import Navbar2 from "../components/navBar/navBar2";
import api from "../services/api";
import { getCategorias } from "../services/categoryService";
import { toMediaUrl } from "../utils/media";

function VendasPage() {
  const [search, setSearch] =
    useState("");
  const [showModal, setShowModal] =
    useState(false);
  const [products, setProducts] =
    useState([]);
  const [categorias, setCategorias] =
    useState([]);
  const [imagemFile, setImagemFile] =
    useState(null);

  // const [form, setForm] = useState({
  //   nome: "",
  //   descricao: "",
  //   preco: "",
  //   imagem: "",
  //   status: "Disponível",
  // });
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    categoria: "",
    novaCategoria: "",
    tags: "",
    imagem: "",

    nome_produto: "",
    preco: "",

    published: true,

    local_venda_text: "",
    possui_entrega: false,

    contacto: "",

    status: "Disponível",
  });

  const fetchProducts = () => {
    api
      .get("vendas/")
      .then((res) => res.data)
      .then((data) => {
        const items =
          data.results || data;

        const mapped = items.map(
          (p) => ({
            id: p.id,

            titulo: p.titulo,
            descricao: p.descricao,

            nome: p.nome_produto,

            preco: Number(p.preco),

            imagem:
              toMediaUrl(p.imagem) ||
              "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",

            local_venda: p.local_venda,

            possui_entrega:
              p.possui_entrega,

            contacto: p.contacto,

            status: p.status,
          }),
        );
        setProducts(mapped);
      })
      .catch((err) =>
        console.error(
          "Error fetching products:",
          err,
        ),
      );
  };

  useEffect(() => {
    fetchProducts();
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

  const handleAddProduct = async () => {
    try {
      const formData = new FormData();
      formData.append(
        "titulo",
        form.titulo ||
          form.nome_produto ||
          "Venda",
      );
      formData.append(
        "descricao",
        form.descricao,
      );
      formData.append(
        "published",
        form.published,
      );
      formData.append(
        "nome_produto",
        form.nome_produto ||
          form.titulo ||
          "Produto para venda",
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
        "preco",
        Number(form.preco || 0),
      );
      if (form.local_venda_text) {
        formData.append(
          "local_venda_text",
          form.local_venda_text,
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
        "status",
        form.status,
      );
      if (imagemFile) {
        formData.append(
          "imagem",
          imagemFile,
        );
      }

      await api.post(
        "vendas/",
        formData,
      );

      fetchProducts();

      setForm({
        titulo: "",
        descricao: "",
        categoria: "",
        novaCategoria: "",
        tags: "",
        imagem: "",

        nome_produto: "",
        preco: "",

        published: true,

        local_venda_text: "",
        possui_entrega: false,

        contacto: "",

        status: "Disponível",
      });
      setImagemFile(null);

      setShowModal(false);
    } catch (err) {
      alert("Erro ao publicar");
    }
  };

  // const handleAddProduct = async () => {
  //   if (!form.nome || !form.preco) return;

  //   try {
  //     const response = await fetch("http://127.0.0.1:8000/api/v1/products/", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         title: form.nome,
  //         subtitle: form.descricao,
  //         author: "Estudante",
  //         price: Number(form.preco),
  //         image_url: form.imagem,
  //         status: form.status,
  //         aos_delay: "0",
  //       }),
  //     });

  //     if (response.ok) {
  //       fetchProducts();
  //       setForm({
  //         nome: "",
  //         descricao: "",
  //         preco: "",
  //         imagem: "",
  //         status: "Disponível",
  //       });
  //       setShowModal(false);
  //     } else {
  //       alert("Erro ao publicar produto.");
  //     }
  //   } catch (err) {
  //     console.error("Error creating product:", err);
  //   }
  // };
  const filtered = products.filter(
    (p) => {
      if (!search) return true;
      const text = [p.nome, p.titulo, p.descricao, p.local_venda, p.contacto]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return text.includes(search.toLowerCase());
    }
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar2 />

      {/* HERO */}
      <section className="bg-gradient-to-r from-green-800 to-lime-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 ">
          <h1 className="text-4xl md:text-5xl font-bold">
            Marketplace Escolar
          </h1>

          <p className="mt-4 text-white/80">
            Compra, vende , alugue e
            encomende produtos
            académicos, tecnológicos
            entre outros.
          </p>

          <button
            onClick={() =>
              setShowModal(true)
            }
            className="mt-6 flex items-center gap-2 bg-white text-green-800 px-5 py-3 rounded-xl font-semibold"
          >
            <BsPlusLg />
            Nova Publicação
          </button>
        </div>
      </section>

      {/* SEARCH */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="relative">
          <FaSearch className="absolute left-4 top-3.5 text-gray-400" />

          <input
            type="text"
            placeholder="Pesquisar produtos..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full h-12 pl-12 rounded-xl border dark:bg-gray-800 dark:border-gray-700"
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md flex flex-col h-full"
            >
              <img
                src={p.imagem}
                className="aspect-video w-full object-cover"
              />

              <div className="p-5 flex flex-col flex-1">
                <h2 className="text-xl font-bold dark:text-white">
                  {p.nome}
                </h2>

                <p className="text-sm text-gray-500 mt-1 flex-1">
                  {p.descricao}
                </p>

                {/* <div className="mt-3 flex justify-between items-center"> */}
                <div className="mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-green-600 font-bold">
                      {p.preco} Kz
                    </span>

                    <span
                      className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        p.status ===
                        "Disponível"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                </div>
                <button
                  disabled={
                    p.status !==
                    "Disponível"
                  }
                  className="mt-4 w-full flex items-center justify-center gap-2 h-9 rounded-lg bg-green-600 text-white disabled:opacity-40 text-sm"
                >
                  <FaShoppingCart />
                  Comprar / Encomendar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
          {/* <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-2xl p-6"> */}
          <div
            className="
            bg-white
            dark:bg-gray-800
            w-full
            max-w-2xl
            rounded-2xl
            p-6
            max-h-[90vh]
            overflow-y-auto
            "
          >
            <h2 className="text-xl font-bold mb-4 dark:text-white">
              Nova Publicação
            </h2>

            <h3 className="font-bold text-lg mb-2">
              Dados da Publicação
            </h3>

            {/* <input
                placeholder="Título da publicação"
                value={form.titulo}
                onChange={(e)=>
                  setForm({
                    ...form,
                    titulo:e.target.value
                  })
                }
                className="w-full p-3 border rounded-lg"
              />

              <textarea
                placeholder="Descrição"
                value={form.descricao}
                onChange={(e)=>
                  setForm({
                    ...form,
                    descricao:e.target.value
                  })
                }
                className="w-full p-3 border rounded-lg"
              />

              <input
                placeholder="URL da imagem"
                value={form.imagem}
                onChange={(e)=>
                  setForm({
                    ...form,
                    imagem:e.target.value
                  })
                }
                className="w-full p-3 border rounded-lg"
              />

              <select
                value={form.categoria}
                onChange={(e)=>
                  setForm({
                    ...form,
                    categoria:e.target.value
                  })
                }
                className="w-full p-3 border rounded-lg"
              >
                <option value="">
                  Selecione a categoria
                </option>

                <option value="Tecnologia">
                  Tecnologia
                </option>

                <option value="Livros">
                  Livros
                </option>

                <option value="Material Escolar">
                  Material Escolar
                </option>

                <option value="Outros">
                  Outros
                </option>
              </select> */}

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm({
                    ...form,
                    published:
                      e.target.checked,
                  })
                }
              />
              Publicar imediatamente
            </label>
            <div className="space-y-3">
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
              <input
                placeholder="Nome do produto"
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

              {/* <input
                placeholder="Nome do produto"
                value={form.nome}
                onChange={(e) =>
                  setForm({ ...form, nome: e.target.value })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900"
              /> */}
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
                      key={categoria.id}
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
              {/* <input
                placeholder="Descrição"
                value={form.descricao}
                onChange={(e) =>
                  setForm({ ...form, descricao: e.target.value })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900" */}
              {/* /> */}
              <input
                placeholder="Local de venda"
                value={
                  form.local_venda_text
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    local_venda_text:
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
                placeholder="Preço (obrigatório)"
                type="number"
                value={form.preco}
                onChange={(e) =>
                  setForm({
                    ...form,
                    preco:
                      e.target.value,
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
                    e.target.files[0] ||
                      null,
                  )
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

              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg dark:bg-gray-900"
              >
                <option>
                  Disponível
                </option>
                <option>
                  Esgotado
                </option>
              </select>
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
                onClick={
                  handleAddProduct
                }
                className="flex-1 h-8 bg-green-600 text-white rounded-lg text-sm"
              >
                Publicar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VendasPage;
