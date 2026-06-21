import {
  FaHome,
  FaUsers,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaCog,
  FaChartBar
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="w-72 h-screen bg-slate-900 text-white fixed">

      <div className="p-6 border-b border-slate-700">
        <h1 className="text-3xl font-bold">
          LiciSchool
        </h1>
      </div>

      <nav className="p-4">

        <ul className="space-y-2">

          <li className="sidebar-item">
            <FaHome />
            Dashboard
          </li>

          <li className="sidebar-item">
            <FaUsers />
            Utilizadores
          </li>

          <li className="sidebar-item">
            <FaUserGraduate />
            Estudantes
          </li>

          <li className="sidebar-item">
            <FaChalkboardTeacher />
            Professores
          </li>

          <li className="sidebar-item">
            <FaBook />
            Publicações
          </li>

          <li className="sidebar-item">
            <FaChartBar />
            Relatórios
          </li>

          <li className="sidebar-item">
            <FaCog />
            Configurações
          </li>

        </ul>

      </nav>

    </aside>
  );
};

export default Sidebar;
