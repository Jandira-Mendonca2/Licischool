import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  FaBook,
  FaBoxOpen,
  FaChalkboardTeacher,
  FaEdit,
  FaFileAlt,
  FaPoll,
  FaTrashAlt,
  FaSearch,
  FaShoppingBag,
  FaSyncAlt,
  FaTrophy,
} from "react-icons/fa";
import {
  deletePublicacao,
  getPublicacoes,
  updatePublicacao,
} from "../../services/publicationService";
import { getCategorias } from "../../services/categoryService";
import { toMediaUrl } from "../../utils/media";

const TYPE_OPTIONS = [
  {
    value: "",
    label: "Todos os tipos",
  },
  {
    value: "explicacao",
    label: "Explicações",
  },
  { value: "venda", label: "Vendas" },
  {
    value: "aluguel",
    label: "Aluguéis",
  },
  {
    value: "competicao",
    label: "Competições",
  },
  {
    value: "inquerito",
    label: "Inquéritos",
  },
  {
    value: "perdidos-achados",
    label: "Perdidos e Achados",
  },
  {
    value: "monografia",
    label: "Monografias",
  },
];

const TYPE_ICONS = {
  explicacao: FaChalkboardTeacher,
  venda: FaShoppingBag,
  aluguel: FaShoppingBag,
  competicao: FaTrophy,
  inquerito: FaPoll,
  "perdidos-achados": FaBoxOpen,
  monografia: FaFileAlt,
  publicacao: FaBook,
};

function StatCard({
  title,
  value,
  subtitle,
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="text-3xl font-bold text-slate-800 dark:text-white mt-2">
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function PublicacoesPage() {
  const [publicacoes, setPublicacoes] =
    useState([]);
  const [categorias, setCategorias] =
    useState([]);
  const [loading, setLoading] =
    useState(true);
  const [saving, setSaving] =
    useState(false);
  const [error, setError] =
    useState("");
  const [search, setSearch] =
    useState("");
  const [tipoFiltro, setTipoFiltro] =
    useState("");
  const [
    statusFiltro,
    setStatusFiltro,
  ] = useState("todos");
  const [
    showEditModal,
    setShowEditModal,
  ] = useState(false);
  const [
    selectedPublication,
    setSelectedPublication,
  ] = useState(null);
  const [editForm, setEditForm] =
    useState({
      titulo: "",
      descricao: "",
      categoria: "",
      published: true,
    });
  const [imagemFile, setImagemFile] =
    useState(null);

  useEffect(() => {
    carregarPublicacoes();
    getCategorias()
      .then((res) =>
        setCategorias(
          res.data.results ||
            res.data ||
            [],
        ),
      )
      .catch((err) =>
        console.error(
          "Erro ao carregar categorias:",
          err,
        ),
      );
  }, []);

  async function carregarPublicacoes() {
    try {
      setLoading(true);
      setError("");
      const response =
        await getPublicacoes();
      setPublicacoes(
        response.data.results ||
          response.data ||
          [],
      );
    } catch (err) {
      console.error(
        "Erro ao carregar publicações:",
        err,
      );
      setError(
        "Não foi possível carregar o feed de publicações.",
      );
    } finally {
      setLoading(false);
    }
  }

  function abrirEdicao(pub) {
    setSelectedPublication(pub);
    setEditForm({
      titulo: pub.titulo || "",
      descricao: pub.descricao || "",
      categoria: pub.categoria_id || "",
      published: Boolean(pub.published),
    });
    setImagemFile(null);
    setShowEditModal(true);
  }

  async function handleDeletePublication(
    pub,
  ) {
    const confirmed = window.confirm(
      `Deseja excluir a publicação \"${pub.titulo}\"?`,
    );
    if (!confirmed) return;

    try {
      await deletePublicacao(
        pub.tipo,
        pub.resource_id,
      );
      await carregarPublicacoes();
      alert(
        "Publicação excluída com sucesso.",
      );
    } catch (err) {
      console.error(
        "Erro ao excluir publicação:",
        err,
      );
      alert(
        "Erro ao excluir publicação.",
      );
    }
  }

  async function handleUpdatePublication() {
    if (!selectedPublication) return;
    if (!editForm.titulo.trim()) {
      alert(
        "O título da publicação é obrigatório.",
      );
      return;
    }

    try {
      setSaving(true);
      const formData = new FormData();
      formData.append(
        "titulo",
        editForm.titulo,
      );
      formData.append(
        "descricao",
        editForm.descricao,
      );
      formData.append(
        "categoria",
        editForm.categoria,
      );
      formData.append(
        "published",
        editForm.published,
      );
      if (imagemFile) {
        formData.append(
          "imagem",
          imagemFile,
        );
      }

      await updatePublicacao(
        selectedPublication.tipo,
        selectedPublication.resource_id,
        formData,
      );

      await carregarPublicacoes();
      setShowEditModal(false);
      setSelectedPublication(null);
      setImagemFile(null);
      alert(
        "Publicação atualizada com sucesso.",
      );
    } catch (err) {
      console.error(
        "Erro ao atualizar publicação:",
        err,
      );
      alert(
        "Erro ao atualizar publicação.",
      );
    } finally {
      setSaving(false);
    }
  }

  const publicacoesFiltradas =
    useMemo(() => {
      return publicacoes.filter(
        (pub) => {
          const texto = [
            pub.titulo,
            pub.descricao,
            pub.categoria_nome,
            pub.tipo_label,
            pub.subtitulo,
            pub.autor,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          const matchSearch =
            texto.includes(
              search.toLowerCase(),
            );
          const matchTipo =
            !tipoFiltro ||
            pub.tipo === tipoFiltro;
          const matchStatus =
            statusFiltro === "todos" ||
            (statusFiltro ===
              "publicado" &&
              pub.published) ||
            (statusFiltro ===
              "rascunho" &&
              !pub.published);

          return (
            matchSearch &&
            matchTipo &&
            matchStatus
          );
        },
      );
    }, [
      publicacoes,
      search,
      tipoFiltro,
      statusFiltro,
    ]);

  const totalPublicacoes =
    publicacoes.length;
  const totalPublicadas =
    publicacoes.filter(
      (pub) => pub.published,
    ).length;
  const totalRascunhos =
    totalPublicacoes - totalPublicadas;
  const totalCategorias = new Set(
    publicacoes
      .map((pub) => pub.categoria_nome)
      .filter(Boolean),
  ).size;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Feed Global de Publicações
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Explicações, vendas,
            aluguéis, competições,
            inquéritos, perdidos e
            achados e monografias num só
            painel.
          </p>
        </div>

        <button
          onClick={carregarPublicacoes}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-green-600 to-lime-500 text-white font-semibold shadow-md hover:opacity-95 transition"
        >
          <FaSyncAlt /> Atualizar feed
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total"
          value={totalPublicacoes}
          subtitle="Todos os módulos"
        />
        <StatCard
          title="Publicadas"
          value={totalPublicadas}
          subtitle="Visíveis no sistema"
        />
        <StatCard
          title="Rascunhos"
          value={totalRascunhos}
          subtitle="Ainda não publicados"
        />
        <StatCard
          title="Categorias"
          value={totalCategorias}
          subtitle="Categorias com conteúdo"
        />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="relative lg:col-span-1">
            <FaSearch className="absolute left-4 top-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value,
                )
              }
              placeholder="Pesquisar título, descrição, categoria ou autor..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <select
            value={tipoFiltro}
            onChange={(e) =>
              setTipoFiltro(
                e.target.value,
              )
            }
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
          >
            {TYPE_OPTIONS.map(
              (option) => (
                <option
                  key={
                    option.value ||
                    "all"
                  }
                  value={option.value}
                >
                  {option.label}
                </option>
              ),
            )}
          </select>

          <select
            value={statusFiltro}
            onChange={(e) =>
              setStatusFiltro(
                e.target.value,
              )
            }
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="todos">
              Todos os estados
            </option>
            <option value="publicado">
              Apenas publicados
            </option>
            <option value="rascunho">
              Apenas rascunhos
            </option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center text-slate-500 dark:text-slate-400">
          Carregando publicações...
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-2xl p-6 text-red-700 dark:text-red-300">
          {error}
        </div>
      ) : publicacoesFiltradas.length ===
        0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center text-slate-500 dark:text-slate-400">
          Nenhuma publicação encontrada
          com os filtros atuais.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
          {publicacoesFiltradas.map(
            (pub) => {
              const Icon =
                TYPE_ICONS[pub.tipo] ||
                FaBook;

              return (
                <div
                  key={pub.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col"
                >
                  {pub.imagem ? (
                    <img
                      src={toMediaUrl(
                        pub.imagem,
                      )}
                      alt={pub.titulo}
                      className="w-full aspect-video object-cover"
                    />
                  ) : (
                    <div className="aspect-video bg-gradient-to-r from-green-700 to-lime-500 flex items-center justify-center">
                      <Icon className="text-white text-6xl" />
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
                        <Icon />{" "}
                        {pub.tipo_label}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          pub.published
                            ? "bg-lime-100 text-lime-700 dark:bg-lime-900/40 dark:text-lime-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
                        }`}
                      >
                        {pub.published
                          ? "Publicado"
                          : "Rascunho"}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-800 dark:text-white mt-4">
                      {pub.titulo}
                    </h2>

                    {pub.subtitulo && (
                      <p className="text-sm text-green-700 dark:text-green-300 mt-2 font-medium">
                        {pub.subtitulo}
                      </p>
                    )}

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 flex-1">
                      {pub.descricao ||
                        "Sem descrição disponível."}
                    </p>

                    <div className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                      <p>
                        <span className="font-semibold">
                          Categoria:
                        </span>{" "}
                        {pub.categoria_nome ||
                          "Sem categoria"}
                      </p>
                      <p>
                        <span className="font-semibold">
                          Autor:
                        </span>{" "}
                        {pub.autor ||
                          "Sistema"}
                      </p>
                      {pub.created_at && (
                        <p>
                          <span className="font-semibold">
                            Criado em:
                          </span>{" "}
                          {new Date(
                            pub.created_at,
                          ).toLocaleString(
                            "pt-PT",
                          )}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <button
                        onClick={() =>
                          abrirEdicao(
                            pub,
                          )
                        }
                        className="text-center py-2 rounded-lg border border-green-600 text-green-700 dark:text-green-300 text-sm font-semibold hover:bg-green-50 dark:hover:bg-green-950/30 transition inline-flex items-center justify-center gap-1"
                      >
                        <FaEdit className="text-xs" />{" "}
                        Actualizar
                      </button>
                      <button
                        onClick={() =>
                          handleDeletePublication(
                            pub,
                          )
                        }
                        className="text-center py-2 rounded-lg border border-red-500 text-red-600 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 transition inline-flex items-center justify-center gap-1"
                      >
                        <FaTrashAlt className="text-xs" />{" "}
                        Excluir
                      </button>
                      <Link
                        to={
                          pub.link ||
                          "/dashboard/publicacoes"
                        }
                        className="text-center py-2 rounded-lg bg-gradient-to-r from-green-600 to-lime-500 text-white text-sm font-semibold hover:opacity-95 transition"
                      >
                        Abrir módulo
                      </Link>
                    </div>
                  </div>
                </div>
              );
            },
          )}
        </div>
      )}

      {showEditModal &&
        selectedPublication && (
          <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                Atualizar publicação
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Tipo:{" "}
                {
                  selectedPublication.tipo_label
                }
              </p>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={
                      editForm.published
                    }
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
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
                  value={
                    editForm.titulo
                  }
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      titulo:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />

                <textarea
                  placeholder="Descrição"
                  value={
                    editForm.descricao
                  }
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      descricao:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl min-h-28 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />

                <select
                  value={
                    editForm.categoria
                  }
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      categoria:
                        e.target.value,
                    })
                  }
                  className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                >
                  <option value="">
                    Sem categoria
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

                {selectedPublication.imagem && (
                  <img
                    src={toMediaUrl(
                      selectedPublication.imagem,
                    )}
                    alt={
                      selectedPublication.titulo
                    }
                    className="w-full aspect-video object-cover rounded-2xl"
                  />
                )}

                {imagemFile && (
                  <p className="text-sm text-green-600">
                    Novo ficheiro:{" "}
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
                  className="w-full p-3 border rounded-xl dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => {
                    setShowEditModal(
                      false,
                    );
                    setSelectedPublication(
                      null,
                    );
                    setImagemFile(null);
                  }}
                  className="flex-1 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition font-semibold"
                >
                  Cancelar
                </button>
                <button
                  onClick={
                    handleUpdatePublication
                  }
                  disabled={saving}
                  className="flex-1 py-3 bg-gradient-to-r from-green-600 to-lime-500 text-white rounded-xl hover:opacity-95 transition font-semibold disabled:opacity-60"
                >
                  {saving
                    ? "A atualizar..."
                    : "Guardar alteração"}
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
