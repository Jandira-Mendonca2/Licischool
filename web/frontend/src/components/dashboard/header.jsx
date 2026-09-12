import React, { useState, useEffect, useRef } from 'react';
import { MdDashboard, MdMenu } from "react-icons/md";
import { IoSearch, IoSettings, IoBarChartOutline, IoStorefront } from "react-icons/io5";
import { FaFilter, FaUserCircle, FaPlus } from "react-icons/fa";
import { FiSun } from "react-icons/fi";
import { IoMdNotifications, IoMdSettings} from "react-icons/io";
import { FaChevronDown } from "react-icons/fa6";
import { Badge } from 'lucide-react';
import DarkMode from '../navBar/DarkMode';
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function Header({sideBarCollapsed, onToggleSideBar, onSearchResultClick}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);
  const licenca = JSON.parse(localStorage.getItem("licenca") || "null");

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      api.get(`users/?search=${encodeURIComponent(query)}`)
        .then(res => {
          const data = res.data.results || res.data || [];
          setResults(data.slice(0, 10));
          setOpen(data.length > 0);
        })
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSelect(user) {
    setQuery("");
    setOpen(false);
    if (onSearchResultClick) {
      onSearchResultClick(user);
    } else {
      navigate("/dashboard", { state: { searchUser: user } });
    }
  }

  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 px-3 md:px-6 py-3 md:py-4'>
        <div className='flex items-center justify-between gap-2'>
            <div className='flex items-center space-x-2 md:space-x-4'> 
                <button className='min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors' onClick={onToggleSideBar}>
                    <MdMenu  className='w-5 h-5'/>
                </button>
                <div className='hidden md:block '>
                    <h1 className='text-2xl font-black text-slate-800 dark:text-white'>Dashboard</h1>
                    <p>Bem-vindo/a de volta, Jandira! Veja os dados actuais</p>
                </div>
            </div>
            <div className='flex-1 min-w-0 max-w-md mx-2 md:mx-4 relative' ref={ref}>
                <div className='relative'>
                    <IoSearch className='w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400'/>
                    <input
                      type='text'
                      placeholder='Pesquisar utilizadores...'
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onFocus={() => { if (results.length > 0) setOpen(true); }}
                      className='w-full min-w-0 pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200  dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all'
                    />
                    {loading && (
                      <div className='absolute right-3 top-1/2 transform -translate-y-1/2'>
                        <div className='w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin' />
                      </div>
                    )}
                </div>
                {open && (
                  <div className='absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto'>
                    {results.map((user) => (
                      <button
                        key={user.id}
                        onClick={() => handleSelect(user)}
                        className='w-full text-left px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 last:border-0'
                      >
                        <FaUserCircle className='w-8 h-8 text-slate-400 shrink-0' />
                        <div className='min-w-0'>
                          <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>{user.username}</p>
                          <p className='text-xs text-slate-500 truncate'>{user.email}</p>
                        </div>
                        <span className='ml-auto text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-700 shrink-0'>
                          {user.role === "student" ? "Estudante" : user.role === "teacher" ? "Professor" : user.role === "admin" ? "Admin" : user.role}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
            </div>
            <div className='flex items-center space-x-1 md:space-x-3'>
                <button>
                    <Link to="/cadastro"  className='hidden lg:flex items-center space-x-2 py-2 px-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all'>
                        <FaPlus className='w-4 h-4'/>
                        <span className='text-sm font-medium'>Novo</span>
                    </Link>
                </button>
                <button className='hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center p-2.5 rounded-xl text-slate-600 dark:text-slate-300 dark:bg-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
                    <DarkMode className='w-5 h-5'/>
                </button>
                <button className='min-h-[44px] min-w-[44px] flex items-center justify-center relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
                    <IoMdNotifications className='w-5 h-5'/>
                    <span className='absolute -top-1 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center'>2</span>
                 </button>
                 <button className='hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'>
                    <IoMdSettings className='w-5 h-5'/>
                 </button>
                 <div className='flex items-center space-x-3 border-l border-slate-200 dark:border-slate-700'>
                    <img src='' alt='Usuario' className='w-8 h-8 rounded-full ring-2 ring-green-500 ml-1'/>
                 </div>
                 <div className='hidden md:block'>
                    <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>{licenca?.instituicao || "LiciSchool"}</p>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>{licenca?.plano ? `Plano ${licenca.plano}` : "Administrador"}</p>
                 </div>
                 <FaChevronDown className='hidden md:block w-3 h-3 text-slate-400' />
            </div>
        </div>
    </div>
  )
}

export default Header;
