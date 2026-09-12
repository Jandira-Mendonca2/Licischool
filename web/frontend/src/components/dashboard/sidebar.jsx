import { Zap } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MdLogin,
  MdLogout,
  MdMenu,
  MdOutlineDashboard,
} from "react-icons/md";
import {
  IoSearch,
  IoSettings,
  IoBarChartOutline,
  IoStorefront,
} from "react-icons/io5";
import {
  FaFilter,
  FaUserCircle,
  FaPlus,
} from "react-icons/fa";
import {
  FiChevronDown,
  FiSun,
} from "react-icons/fi";
import {
  IoMdNotifications,
  IoMdSettings,
} from "react-icons/io";
import { FaChevronDown } from "react-icons/fa6";
import { MdOutlinePublishedWithChanges, MdVerified, MdPerson } from "react-icons/md";

// const menuItems=[
//     {
//         id: "dashboard",
//         icon: MdOutlineDashboard,
//         label: "Dashboard",
//         // active: true,
//         badge: "New",
//     },
//     {
//         id: "publicacoes",
//         icon: MdOutlinePublishedWithChanges,
//         label: "Publicacoes",
//     },
//     {
//         id: "analytics",
//         icon: IoBarChartOutline ,
//         label: "Analises",
//         submenu:[
//             {id: "overview", label:"Overview"}, //visão gera
//             {id: "reports", label:"Reports"}, //relatorios
//             {id: "insights", label:"Insights"}, //percepções
//         ],
//     },
//     {
//         id: "users",
//         icon:  FaUserCircle ,
//         label: "Usuários",
//         count: "0",
//         submenu:[
//             {id: "all-users", label:"All Users"},
//             {id: "student", label:"Student"},
//             {id: "teacher", label:"Teacher"},
//             // {id: "roles", label:"Roles and Permissions"},
//             // {id: "activity", label:"User Activity"},
//         ],
//     },
//     // {
//     //     id: "users",
//     //     icon: IoBarChartOutline ,
//     //     label: "Analytics",
//     //     submenu:[
//     //         {id: "overview", label:"Overview"}, //visão gera
//     //         {id: "reports", label:"Reports"}, //relatorios
//     //         {id: "insights", label:"Insights"}, //percepções
//     //     ]
//     // },

//     {
//         id: "e-commerce",
//         icon: IoStorefront,
//         label: "E-commerce",
//         submenu:[
//             {id: "sale", label:"Sale"},
//             {id: "rent", label:"Rent"},
//         ],
//     },
//     {
//         id: "settings",
//         icon: IoSettings,
//         label: "Definições",
//     },
// ]
const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: MdOutlineDashboard,
  },

  {
    id: "publicacoes",
    label: "Publicações",
    icon: MdOutlinePublishedWithChanges,
  },
  {
    id: "excluidos",
    label: "Excluídos",
    icon: MdOutlinePublishedWithChanges,
  },

  {
    id: "licencas",
    label: "Licenças",
    icon: MdVerified,
  },

  {
    id: "all-users",
    label: "Usuários",
    icon: FaUserCircle,
    submenu: [
      {
        id: "all-users",
        label: "Todos",
      },
      {
        id: "student",
        label: "Estudantes",
      },
      {
        id: "teacher",
        label: "Professores",
      },
      {
        id: "admin",
        label: "Administradores",
      },
    ],
  },

  {
    id: "marketplace",
    label: "Marketplace",
    icon: IoStorefront,
    submenu: [
      {
        id: "vendas",
        label: "Vendas",
      },
      {
        id: "aluguel",
        label: "Aluguel",
      },
    ],
  },
  {
    id: "tutor-perfil",
    label: "Meu Perfil",
    icon: MdPerson,
  },

  {
    id: "landingPageP",
    label: "Inicio",
    icon: MdLogout,
  },
];

function Sidebar({
  collapsed,
  onToggle,
  currentPage,
  onPageChange,
  user,
}) {
  const navigate = useNavigate();
  const licenca = JSON.parse(localStorage.getItem("licenca") || "null");
  // const [expandedItems, setExpandedItems] = useState(new Set(["analytics"]));
  const [
    expandedItems,
    setExpandedItems,
  ] = useState(new Set());

  const toggleExpanded = (itemid) => {
    const newExpanded = new Set(
      expandedItems,
    );
    if (newExpanded.has(itemid)) {
      newExpanded.delete(itemid);
    } else {
      newExpanded.add(itemid);
    }

    setExpandedItems(newExpanded);
  };
  return (
    <div
      className={`${collapsed ? "w-16 md:w-20" : "w-60 md:w-72"} transition-all duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col relative z-10`}
    >
      {/* logo */}
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-green-300 rounded-xl flex items-center justify-center shadow-lg">
            <p className="w-6 h-6 text-white text-center">
              LS
            </p>
          </div>
          {/* conditional rendering */}
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-green-400 dark:text-white">
                LiciSchool
              </h1>
              <p className="text-sm text-green-300 dark:text-green-400 truncate">
                {licenca?.instituicao || "Painel do Administrador"}
              </p>
              {licenca && (
                <p className="text-xs text-slate-400 dark:text-slate-500 truncate">
                  {licenca.plano} — expira {new Date(licenca.expira_em).toLocaleString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              )}
            </div>
          )}
          {collapsed && licenca && (
            <div className="w-2 h-2 rounded-full bg-green-500 mx-auto mt-1" title={`${licenca.instituicao} - ${licenca.plano}`} />
          )}
        </div>
      </div>
      {/* Navegacao  vou mostrar/exibir menus dinamicos*/}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          return (
            <div key={item.id}>
              <button
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${currentPage === item.id ? "bg-gradient-to-r from-green-500 to-green-900 text-white shadow-lg shadow-green-500/25" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50"}`}
                onClick={() => {
                  if (item.submenu) {
                    toggleExpanded(
                      item.id,
                    );
                  } else if (
                    item.id ===
                    "landingPageP"
                  ) {
                    navigate(
                      "/landingPageP",
                    );
                  } else {
                    onPageChange(
                      item.id,
                    );
                  }
                }}
              >
                <div className="flex items-center space-x-3">
                  <item.icon
                    className={`w-5 h-5`}
                  />
                  {/* Conditional rendering */}
                  {!collapsed && (
                    <>
                      <span className="font-medium ml-2">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                          {item.badge}
                        </span>
                      )}
                      {item.count && (
                        <span className="px-2 py-1 text-xs bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                          {item.count}
                        </span>
                      )}
                    </>
                  )}
                </div>
                {!collapsed &&
                  item.submenu && (
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform ${expandedItems.has(item.id) ? "rotate-180" : ""}`}
                    />
                  )}
              </button>

              {/* Sub menu */}
              {!collapsed &&
                item.submenu &&
                expandedItems.has(
                  item.id,
                ) && (
                  <div className="ml-8 mt-2 space-y-1">
                    {item.submenu.map(
                      (subitem) => {
                        return (
                          <button
                            key={
                              subitem.id
                            }
                            onClick={() =>
                              onPageChange(
                                subitem.id,
                              )
                            }
                            className={`w-full text-left p-2 text-sm rounded-lg transition-all ${
                              currentPage ===
                              subitem.id
                                ? "bg-green-500 text-white"
                                : "text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            {
                              subitem.label
                            }
                          </button>
                          // <button
                          //     onClick={()=> onPageChange(subitem.id)}
                          //     className={`w-full text-left p-2 text-sm rounded-lg transition-all ${
                          //     currentPage === subitem.id
                          //     ? "bg-green-500 text-white"
                          //     : "text-slate-600 hover:bg-slate-100"
                          //     }`}
                          //     >
                          //     {subitem.label}
                          //     </button>
                          //  '<button onClick={()=> onPageChange(subitem.id)} className="w-full text-left p-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-lg transition-all" key={subitem.id}>{subitem.label}</button>'
                        );
                      },
                    )}
                  </div>
                )}
            </div>
          );
        })}
      </nav>

      {/* Perfil do usuario */}
      {/* {!collapsed && (
                <div className="p-4 border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                     <img src="" alt="Usuario" className="w-10 h-10 rounded-full ring-2 ring-green-500" />
                    <img
                        src={user?.photo || "/avatar.png"}
                        className="w-10 h-10 rounded-full"
                        />
                    <div className="flex-1 min-w-0">
                        <div className="flex-1 min-w-0">
                            * <p className="text-sm font-medium text-slate-800 dark:text-white truncate">Jandira Mendonça</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Administrador</p>
                            <p>
                                {user?.name}
                                </p>

                                <p>
                                {user?.role}
                            </p>
                            <Sidebar
                                user={{
                                name:"Jandira Mendonça",
                                role:"Administrador"
                                }}
                                />
                        </div>

                    </div>
                </div>
            </div>
            )} */}
      {!collapsed && (
        <div className="p-4 border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <img
              src={
                user?.photo ||
                "/avatar.png"
              }
              className="w-10 h-10 rounded-full"
              alt="usuario"
            />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 dark:text-white">
                {user?.name ||
                  "Administrador"}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {user?.role ||
                  "Administrador"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;
