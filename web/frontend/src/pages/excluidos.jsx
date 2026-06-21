import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  FaTrashRestore,
  FaUser,
  FaFileAlt,
  FaSearch,
} from "react-icons/fa";
import Table from "../components/dashboard/table";
import {
  getUsers,
  restoreUser,
} from "../services/userService";
import {
  getPublicacoes,
  restorePublicacao,
} from "../services/publicationService";

function formatRole(role) {
  if (role === "student")
    return "Estudante";
  if (role === "teacher")
    return "Professor";
  if (role === "admin")
    return "Administrador";
  return role || "-";
}

function Excluidos() {
  const [users, setUsers] = useState(
    [],
  );
  const [publicacoes, setPublicacoes] =
    useState([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");
  const [
    processingKey,
    setProcessingKey,
  ] = useState("");
  const [userSearch, setUserSearch] =
    useState("");
  const [
    userRoleFilter,
    setUserRoleFilter,
  ] = useState("");
  const [
    publicationSearch,
    setPublicationSearch,
  ] = useState("");
  const [
    publicationTypeFilter,
    setPublicationTypeFilter,
  ] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [usersRes, pubsRes] =
        await Promise.all([
          getUsers("users/deleted/"),
          getPublicacoes("deleted"),
        ]);

      const usersData =
        usersRes.data.results ||
        usersRes.data ||
        [];
      const pubsData =
        pubsRes.data.results ||
        pubsRes.data ||
        [];

      setUsers(usersData);
      setPublicacoes(pubsData);
    } catch (err) {
      console.error(err);
      setError(
        "Não foi possível carregar os registos excluídos.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleRestoreUser(
    user,
  ) {
    try {
      setProcessingKey(
        `user-${user.id}`,
      );
      await restoreUser(user.id);
      await loadData();
    } catch (err) {
      console.error(err);
      alert(
        "Erro ao restaurar o utilizador.",
      );
    } finally {
      setProcessingKey("");
    }
  }

  async function handleRestorePublication(
    pub,
  ) {
    try {
      setProcessingKey(pub.id);
      await restorePublicacao(
        pub.tipo,
        pub.resource_id,
      );
      await loadData();
    } catch (err) {
      console.error(err);
      alert(
        "Erro ao restaurar a publicação.",
      );
    } finally {
      setProcessingKey("");
    }
  }

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const text = [
        user.username,
        user.email,
        user.school_nome,
        formatRole(user.role),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        text.includes(
          userSearch.toLowerCase(),
        );
      const matchesRole =
        !userRoleFilter ||
        user.role === userRoleFilter;

      return (
        matchesSearch && matchesRole
      );
    });
  }, [
    users,
    userSearch,
    userRoleFilter,
  ]);

  const filteredPublicacoes =
    useMemo(() => {
      return publicacoes.filter(
        (pub) => {
          const text = [
            pub.titulo,
            pub.tipo_label,
            pub.categoria_nome,
            pub.autor,
            pub.descricao,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          const matchesSearch =
            text.includes(
              publicationSearch.toLowerCase(),
            );
          const matchesType =
            !publicationTypeFilter ||
            pub.tipo ===
              publicationTypeFilter;

          return (
            matchesSearch && matchesType
          );
        },
      );
    }, [
      publicacoes,
      publicationSearch,
      publicationTypeFilter,
    ]);

  const userColumns = [
    {
      header: "Nome",
      accessor: "username",
    },
    {
      header: "Email",
      accessor: "email",
    },
    {
      header: "Função",
      accessor: "role",
      render: (user) =>
        formatRole(user.role),
    },
    {
      header: "Escola",
      accessor: "school_nome",
      render: (user) =>
        user.school_nome ||
        "Sem escola",
    },
    {
      header: "Excluído em",
      accessor: "deleted_at",
      render: (user) =>
        user.deleted_at
          ? new Date(
              user.deleted_at,
            ).toLocaleString("pt-PT")
          : "-",
    },
  ];

  const publicationColumns = [
    {
      header: "Título",
      accessor: "titulo",
    },
    {
      header: "Tipo",
      accessor: "tipo_label",
    },
    {
      header: "Categoria",
      accessor: "categoria_nome",
      render: (pub) =>
        pub.categoria_nome ||
        "Sem categoria",
    },
    {
      header: "Autor",
      accessor: "autor",
      render: (pub) =>
        pub.autor || "Sistema",
    },
    {
      header: "Excluído em",
      accessor: "deleted_at",
      render: (pub) =>
        pub.deleted_at
          ? new Date(
              pub.deleted_at,
            ).toLocaleString("pt-PT")
          : "-",
    },
  ];

  if (loading) {
    return (
      <p className="text-slate-600 dark:text-slate-300">
        Carregando...
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Registos Excluídos
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Aqui pode acompanhar e
          restaurar utilizadores e
          publicações excluídos.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
              <FaUser />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Utilizadores excluídos
              </p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">
                {users.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <FaFileAlt />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Publicações excluídas
              </p>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">
                {publicacoes.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-4 top-4 text-slate-400" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) =>
                setUserSearch(
                  e.target.value,
                )
              }
              placeholder="Pesquisar utilizador excluído..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <select
            value={userRoleFilter}
            onChange={(e) =>
              setUserRoleFilter(
                e.target.value,
              )
            }
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">
              Todas as funções
            </option>
            <option value="student">
              Estudantes
            </option>
            <option value="teacher">
              Professores
            </option>
            <option value="admin">
              Administradores
            </option>
          </select>
        </div>
      </div>

      <Table
        data={filteredUsers}
        columns={userColumns}
        title="Utilizadores excluídos"
        description="Lista de utilizadores removidos da dashboard"
        renderActions={(user) => (
          <button
            onClick={() =>
              handleRestoreUser(user)
            }
            disabled={
              processingKey ===
              `user-${user.id}`
            }
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors disabled:opacity-50"
          >
            <FaTrashRestore />
            <span className="text-sm font-medium">
              Restaurar
            </span>
          </button>
        )}
        headerContent={
          <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Total:{" "}
            {filteredUsers.length}
          </div>
        }
      />

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-4 top-4 text-slate-400" />
            <input
              type="text"
              value={publicationSearch}
              onChange={(e) =>
                setPublicationSearch(
                  e.target.value,
                )
              }
              placeholder="Pesquisar publicação excluída..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <select
            value={
              publicationTypeFilter
            }
            onChange={(e) =>
              setPublicationTypeFilter(
                e.target.value,
              )
            }
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">
              Todos os tipos
            </option>
            <option value="explicacao">
              Explicações
            </option>
            <option value="venda">
              Vendas
            </option>
            <option value="aluguel">
              Aluguéis
            </option>
            <option value="competicao">
              Competições
            </option>
            <option value="inquerito">
              Inquéritos
            </option>
            <option value="perdidos-achados">
              Perdidos e Achados
            </option>
            <option value="monografia">
              Monografias
            </option>
          </select>
        </div>
      </div>

      <Table
        data={filteredPublicacoes}
        columns={publicationColumns}
        title="Publicações excluídas"
        description="Feed de publicações removidas que podem ser restauradas"
        renderActions={(pub) => (
          <button
            onClick={() =>
              handleRestorePublication(
                pub,
              )
            }
            disabled={
              processingKey === pub.id
            }
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors disabled:opacity-50"
          >
            <FaTrashRestore />
            <span className="text-sm font-medium">
              Restaurar
            </span>
          </button>
        )}
        headerContent={
          <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Total:{" "}
            {filteredPublicacoes.length}
          </div>
        }
      />
    </div>
  );
}

export default Excluidos;
