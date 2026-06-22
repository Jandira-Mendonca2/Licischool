import React, {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  FaEdit,
  FaSearch,
  FaTrashRestore,
  FaTrashAlt,
} from "react-icons/fa";
import Table from "./table";
import UserEditModal from "./userEditModal";
import {
  deleteUser,
  getUsers,
  restoreUser,
} from "../../services/userService";

function formatRole(role) {
  if (role === "student")
    return "Estudante";
  if (role === "teacher")
    return "Professor";
  if (role === "admin")
    return "Administrador";
  return role || "-";
}

function normalizeUser(user) {
  return {
    ...user,
    nome: user.username,
    escola:
      user.school_nome || "Sem escola",
    contacto: user.telefone || "-",
    role_label: formatRole(user.role),
    status: "Activo",
    tutor_label: user.is_tutor
      ? "Sim"
      : "Não",
    curso_label: user.curso || "-",
    descricao_label:
      user.descricao || "-",
  };
}

function UsersTablePage({
  endpoint,
  title,
  description,
  columns,
  allowEdit = true,
  allowDelete = true,
  deletedMode = false,
}) {
  const [users, setUsers] = useState(
    [],
  );
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");
  const [search, setSearch] =
    useState("");
  const [roleFilter, setRoleFilter] =
    useState("");
  const [
    selectedUser,
    setSelectedUser,
  ] = useState(null);
  const [
    processingId,
    setProcessingId,
  ] = useState(null);

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");
      const res =
        await getUsers(endpoint);
      const data =
        res.data.results ||
        res.data ||
        [];
      setUsers(data.map(normalizeUser));
    } catch (err) {
      setError(
        "Não foi possível carregar os utilizadores.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, [endpoint]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const text = [
        user.nome,
        user.email,
        user.escola,
        user.role_label,
        user.curso_label,
        user.studentNumber,
        user.workerNumber,
        user.contacto,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchSearch =
        !search ||
        text.includes(
          search.toLowerCase(),
        );
      const matchRole =
        !roleFilter ||
        user.role === roleFilter;

      return (
        matchSearch && matchRole
      );
    });
  }, [users, search, roleFilter]);

  async function handleDelete(user) {
    const confirmed = window.confirm(
      `Deseja excluir o utilizador ${user.nome}?`,
    );
    if (!confirmed) return;

    try {
      setProcessingId(user.id);
      await deleteUser(user.id);
      await loadUsers();
    } catch (err) {
      alert(
        "Não foi possível excluir o utilizador.",
      );
    } finally {
      setProcessingId(null);
    }
  }

  async function handleRestore(user) {
    try {
      setProcessingId(user.id);
      await restoreUser(user.id);
      await loadUsers();
    } catch (err) {
      alert(
        "Não foi possível restaurar o utilizador.",
      );
    } finally {
      setProcessingId(null);
    }
  }

  if (loading) {
    return (
      <p className="text-slate-600 dark:text-slate-300">
        Carregando...
      </p>
    );
  }

  return (
    <>
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          {error}
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-4 top-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value,
                )
              }
              placeholder="Pesquisar por nome, email, escola..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(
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
            <option value="tutor">
              Tutores
            </option>
          </select>
        </div>
      </div>

      <Table
        data={filteredUsers}
        columns={columns}
        title={title}
        description={description}
        onEdit={(user) =>
          setSelectedUser(user)
        }
        renderActions={(user) => (
          <>
            {allowEdit &&
              !deletedMode && (
                <button
                  onClick={() =>
                    setSelectedUser(
                      user,
                    )
                  }
                  disabled={
                    processingId ===
                    user.id
                  }
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors disabled:opacity-50"
                >
                  <FaEdit />
                  <span className="text-sm font-medium">
                    Actualizar
                  </span>
                </button>
              )}

            {allowDelete &&
              !deletedMode && (
                <button
                  onClick={() =>
                    handleDelete(user)
                  }
                  disabled={
                    processingId ===
                    user.id
                  }
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors disabled:opacity-50"
                >
                  <FaTrashAlt />
                  <span className="text-sm font-medium">
                    Excluir
                  </span>
                </button>
              )}

            {deletedMode && (
              <button
                onClick={() =>
                  handleRestore(user)
                }
                disabled={
                  processingId ===
                  user.id
                }
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors disabled:opacity-50"
              >
                <FaTrashRestore />
                <span className="text-sm font-medium">
                  Restaurar
                </span>
              </button>
            )}
          </>
        )}
        headerContent={
          <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Total: {filteredUsers.length}
          </div>
        }
      />

      {!deletedMode && (
        <UserEditModal
          isOpen={Boolean(selectedUser)}
          user={selectedUser}
          onClose={() =>
            setSelectedUser(null)
          }
          onSaved={async () => {
            await loadUsers();
            setSelectedUser(null);
          }}
        />
      )}
    </>
  );
}

export default UsersTablePage;