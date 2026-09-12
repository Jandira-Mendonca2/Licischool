import Sidebar from "../components/dashboard/sidebar";
import Header from "../components/dashboard/header";
import DashBoard from "../components/dashboard/dashboard";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AllUsers from "./allUsers";
import Student from "./student";
import Teacher from "./teacher";
import Admin from "./admin";
import Excluidos from "./excluidos";
import PublicacoesPage from "../components/dashboard/publicacoesPage";
import LicencasPage from "../components/dashboard/licencasPage";
import TutorProfile from "../components/dashboard/tutorProfile";

// // import { Sidebar } from "lucide-react";
// import Sidebar from "../components/dashboard/sidebar";
// import Header from "../components/dashboard/header"
// import DashBoard from "../components/dashboard/dashboard";
// import React, { useState } from "react";
// import AllUsers from "./allUsers";
// import Student from "./student";
// import Teacher from "./teacher";
// import PublicacoesPage from "../components/dashboard/publicacoesPage";

// // import Sidebar from "../components/dashboard/sidebar";
// // import Header from "../components/dashboard/header";
// // import DashBoard from "../components/dashboard/dashboard";
// // import React, { useState } from "react";

// import AllUsers from "./allUsers";
// import Student from "./student";
// import Teacher from "./teacher";
// import PublicacoesPage from "../components/dashboard/publicacoesPage";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role && role !== "admin") {
      navigate("/landingPageP", { replace: true });
    }
  }, [navigate]);

  const [
    sideBarCollapsed,
    setSideBarCollapsed,
  ] = useState(false);

  const [currentPage, setCurrentPage] =
    useState("dashboard");

  // MAPA DE PÁGINAS
  const pages = {
    dashboard: <DashBoard />,

    "all-users": <AllUsers />,

    student: <Student />,

    teacher: <Teacher />,

    admin: <Admin />,

    publicacoes: <PublicacoesPage />,

    excluidos: <Excluidos />,

    licencas: <LicencasPage />,

    "tutor-perfil": <TutorProfile />,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-green-50">
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          collapsed={sideBarCollapsed}
          onToggle={() =>
            setSideBarCollapsed(
              !sideBarCollapsed,
            )
          }
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        <div className="flex-1 flex flex-col">
          <Header
            sideBarCollapsed={
              sideBarCollapsed
            }
            onToggleSideBar={() =>
              setSideBarCollapsed(
                !sideBarCollapsed,
              )
            }
            onSearchResultClick={() =>
              setCurrentPage("all-users")
            }
          />

          <main className="flex-1 overflow-y-auto">
            <div className="p-3 md:p-6">
              {pages[currentPage]}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

// function Dashboard(){
//     const [sideBarCollapsed, setSideBarCollapsed] =useState(false);
//     const [currentPage, setCurrentPage] = useState("dashboard")
//     return(
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-green-50 dark:from-slate-900 dark:to-slate-900 transition-all duration-500">
//            <div className="flex h-screen overflow-hidden">
//                 <Sidebar collapsed={sideBarCollapsed} onToggle={()=> setSideBarCollapsed(!sideBarCollapsed)} currentPage={currentPage} onPageChange={setCurrentPage}/>
//                 <div className="flex-1 flex flex-col overflow-hidden">
//                     <Header sideBarCollapsed={sideBarCollapsed} onToggleSideBar={() => setSideBarCollapsed(!sideBarCollapsed)}/>

//                     <main className="flex-1 overflow-y-auto bg-transparent">
//                         <div className="p-6 space-y-6">
//                             {currentPage === "dashboard" && <DashBoard/>}
//                             {currentPage === "all-users" && <AllUsers />}
//                             {currentPage === "student" && <Student />}
//                             {currentPage === "teacher" && <Teacher />}
//                             {currentPage === "publicacoes" && <PublicacoesPage />}
//                         </div>
//                     </main>
//                 </div>
//                 <div>

//                 </div>
//            </div>
//         </div>
//     )
// }
// export default Dashboard;
