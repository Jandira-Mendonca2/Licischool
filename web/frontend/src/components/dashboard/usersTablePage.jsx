import React, {
  useEffect,
  useState,
} from "react";
import {
  FaEdit,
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
      console.error(err);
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
      console.error(err);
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
      console.error(err);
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

      <Table
        data={users}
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
            Total: {users.length}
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
