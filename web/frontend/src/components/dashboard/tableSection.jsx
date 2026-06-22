import React, { useEffect, useMemo, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import api from '../../services/api';

function TableSection() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("users/")
      .then(res => {
        const data = res.data.results || res.data || [];
        setUsers(data.slice(0, 5));
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    if (!search) return users;
    return users.filter(u => {
      const text = [u.username, u.email, u.school_nome, u.role]
        .filter(Boolean).join(" ").toLowerCase();
      return text.includes(search.toLowerCase());
    });
  }, [users, search]);

  if (loading) {
    return (
      <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">
        <p className="text-slate-500">Carregando...</p>
      </div>
    );
  }

  return (
    <div className='bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden'>
        <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
            <div className='flex items-center justify-between'>
                <div>
                    <h3 className='text-lg font-bold text-slate-800 dark:text-white'>Utilizadores Recentes</h3>
                    <p className='text-sm text-slate-500 dark:text-slate-400'>Últimos utilizadores registados</p>
                </div>
            </div>
            <div className="relative mt-4">
                <FaSearch className="absolute left-3 top-3 text-slate-400" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Pesquisar na tabela..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>
        </div>
        <div className='overflow-x-auto'>
            <table className='w-full'>
                <thead>
                    <tr>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Nome</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Email</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Tipo</th>
                        <th className='text-left p-4 text-sm font-semibold text-slate-600'>Escola</th>
                    </tr>
                </thead>
                <tbody>
                    {filtered.map((user) => (
                        <tr key={user.id} className='border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors'>
                            <td className='p-4'>
                                <span className='text-sm text-slate-800 dark:text-slate-200'>{user.username}</span>
                            </td>
                            <td className='p-4'>
                                <span className='text-sm text-slate-800 dark:text-slate-200'>{user.email}</span>
                            </td>
                            <td className='p-4'>
                                <span className='text-xs font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'>
                                    {user.role === "student" ? "Estudante" : user.role === "teacher" ? "Professor" : user.role === "admin" ? "Admin" : user.role}
                                </span>
                            </td>
                            <td className='p-4'>
                                <span className='text-sm text-slate-600'>{user.school_nome || "-"}</span>
                            </td>
                        </tr>
                    ))}
                    {filtered.length === 0 && (
                        <tr>
                            <td colSpan={4} className='p-4 text-center text-slate-500'>Nenhum utilizador encontrado</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default TableSection