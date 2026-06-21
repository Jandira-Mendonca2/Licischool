import React from "react";
import UsersTablePage from "../components/dashboard/usersTablePage";
import { toMediaUrl } from "../utils/media";

const columns = [
  {
    header: "Foto",
    accessor: "foto_perfil",
    render: (user) =>
      user.foto_perfil ? (
        <img
          src={toMediaUrl(user.foto_perfil)}
          alt={user.nome}
          className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
        />
      ) : (
        <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] text-slate-500 text-center px-1">
          Sem foto
        </div>
      ),
  },
  {
    header: "Nome",
    accessor: "nome",
  },
  {
    header: "Nº funcionário",
    accessor: "workerNumber",
  },
  {
    header: "Email",
    accessor: "email",
  },
  {
    header: "Contacto",
    accessor: "contacto",
  },
  {
    header: "Escola",
    accessor: "escola",
  },
  {
    header: "Descrição",
    accessor: "descricao_label",
  },
];

function Admin() {
  return (
    <UsersTablePage
      endpoint="admins/"
      title="Administradores"
      description="Lista de administradores já cadastrados"
      columns={columns}
    />
  );
}

export default Admin;
