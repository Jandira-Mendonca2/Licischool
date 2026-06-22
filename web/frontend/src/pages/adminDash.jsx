import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserShield,
  FaBookOpen,
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";
import { getStats, getUsers, getActivities } from "../../services/dashboardService";
import { getPublicacoes } from "../../services/publicationService";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [publicacoes, setPublicacoes] = useState([]);
  const [activities, setActivities] = useState([]);
  const [search, setSearch] =
    useState("");

//   useEffect(() => {
//     carregarDashboard();
//   }, []);

//   const carregarDashboard = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const statsRes = await fetch(
//         "http://127.0.0.1:8000/api/v1/dashboard/stats/",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const statsData = await statsRes.json();
//       setStats(statsData);

//       const pubRes = await fetch(
//         "http://127.0.0.1:8000/api/v1/publications/"
//       );

//       const pubData = await pubRes.json();
//       setPublicacoes(pubData);

//       const userRes = await fetch(
//         "http://127.0.0.1:8000/api/v1/users/"
//       );

//       const userData = await userRes.json();
//       setUsers(userData);
//     } catch (error) {
//       console.log(error);
//     }
//   };

useEffect(()=>{


 const carregarDashboard = async()=>{

    try{


      const [
        statsRes,
        usersRes,
        pubsRes,
        activitiesRes
      ] = await Promise.all([


        getStats(),

        getUsers(),

        getPublicacoes(),

        getActivities()


      ]);


      setStats(
        statsRes.data
      );


      setUsers(
        usersRes.data
      );


      setPublicacoes(
        pubsRes.data
      );

      setActivities(
        activitiesRes.data
      );


    }
    catch(error){


    }


 };


 carregarDashboard();


},[]);

  const professores = users.filter(
    (u) => u.role === "teacher"
  );

  const estudantes = users.filter(
    (u) => u.role === "student"
  );

  const admins = users.filter(
    (u) => u.role === "admin"
  );

  const utilizadoresFiltrados = users.filter((u) => {
    if (!search) return true;
    const text = [u.username, u.email, u.role]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}

      <aside className="w-72 bg-green-800 text-white p-6">

        <h1 className="text-3xl font-bold mb-10">
          LiciSchool
        </h1>

        <ul className="space-y-4">
          <li className="hover:text-lime-300 cursor-pointer">
            Dashboard
          </li>

          <li className="hover:text-lime-300 cursor-pointer">
            Utilizadores
          </li>

          <li className="hover:text-lime-300 cursor-pointer">
            Publicações
          </li>

          <li className="hover:text-lime-300 cursor-pointer">
            Explicações
          </li>

          <li className="hover:text-lime-300 cursor-pointer">
            Configurações
          </li>
        </ul>
      </aside>

      {/* CONTEÚDO */}

      <main className="flex-1 p-8">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">
            Painel Administrativo
          </h2>

          <button className="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-xl">
            <FaPlus />
            Novo
          </button>
        </div>

        {/* ESTATÍSTICAS */}

        <div className="grid md:grid-cols-4 gap-6 mb-8">

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaUsers className="text-3xl text-blue-600 mb-3" />
            <h3 className="text-gray-500">
              Utilizadores
            </h3>

            <p className="text-3xl font-bold">
              {users.length}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaUserGraduate className="text-3xl text-green-600 mb-3" />

            <h3 className="text-gray-500">
              Estudantes
            </h3>

            <p className="text-3xl font-bold">
              {stats.students}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaChalkboardTeacher className="text-3xl text-yellow-600 mb-3" />

            <h3 className="text-gray-500">
              Professores
            </h3>

            <p className="text-3xl font-bold">
              {stats.teachers}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaUserShield className="text-3xl text-red-600 mb-3" />

            <h3 className="text-gray-500">
              Administradores
            </h3>

            <p className="text-3xl font-bold">
              {stats.admins}
            </p>
          </div>
        </div>



        {/* PESQUISA */}

        <div className="bg-white rounded-2xl p-4 shadow mb-8">

          <div className="flex items-center gap-3">

            <FaSearch />

            <input
              type="text"
              placeholder="Pesquisar utilizador..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full p-2 outline-none"
            />
          </div>
        </div>

        {/* UTILIZADORES */}

        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <h3 className="text-xl font-bold mb-4">
            Utilizadores
          </h3>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left p-3">
                    Nome
                  </th>

                  <th className="text-left p-3">
                    Email
                  </th>

                  <th className="text-left p-3">
                    Perfil
                  </th>

                  <th className="text-center p-3">
                    Ações
                  </th>

                </tr>

              </thead>

              <tbody>

                {utilizadoresFiltrados.map((user) => (

                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3">
                      {user.username}
                    </td>

                    <td className="p-3">
                      {user.email}
                    </td>

                    <td className="p-3">
                      {user.role}
                    </td>

                    <td className="p-3">

                      <div className="flex justify-center gap-3">

                        <button className="text-blue-600">
                          <FaEdit />
                        </button>

                        <button className="text-red-600">
                          <FaTrash />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        </div>

        {/* PUBLICAÇÕES RECENTES */}

        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <h3 className="text-xl font-bold mb-4">
            Publicações Recentes
          </h3>

          <div className="grid md:grid-cols-2 gap-4">

            {publicacoes.slice(0, 5).map((pub) => (

              <div
                key={pub.id}
                className="border rounded-xl p-4"
              >
                <FaBookOpen className="text-green-600 mb-2" />

                <h4 className="font-bold">
                  {pub.titulo}
                </h4>

                <p className="text-sm text-gray-500">
                  {pub.created_at}
                </p>
              </div>

            ))}

          </div>
        </div>

        {/* ACTIVIDADES */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h3 className="text-xl font-bold mb-4">
            Actividades Recentes
          </h3>

          <ul className="space-y-3">
            {activities.length === 0 ? (
              <li className="text-gray-400">Nenhuma atividade recente</li>
            ) : (
              activities.slice(0, 10).map((act) => (
                <li key={act.id} className="flex items-center gap-2">
                  <span className="text-green-600">✅</span>
                  <span>{act.action} {act.timestamp ? new Date(act.timestamp).toLocaleDateString() : ""}</span>
                </li>
              ))
            )}
          </ul>

        </div>

      </main>

    </div>
  );
};

export default AdminDashboard;



// import { StyleSheet, Text, View } from 'react-native'
// import React, { useEffect, useState } from 'react'

// const AdminDash = () => {
//     const [stats,setStats] = useState({});
//     const [students,setStudents] = useState([]);
//     const [teachers,setTeachers] = useState([]);
//     const [admins,setAdmins] = useState([]);
//     const [activities,setActivities] = useState([]);
//     const [explicacoes,setExplicacoes] = useState([]);
//     useEffect(() => {

//         loadStats();
//         loadStudents();
//         loadTeachers();
//         loadAdmins();
//         loadActivities();
//         loadExplicacoes();

//     }, []);
//   return (
//     <div className="grid md:grid-cols-4 gap-6">

//         <div className="bg-white p-6 rounded-xl shadow">
//             <h3>Estudantes</h3>
//             <p>{stats.students}</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//             <h3>Professores</h3>
//             <p>{stats.teachers}</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//             <h3>Tutores</h3>
//             <p>{stats.tutors}</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//             <h3>Admins</h3>
//             <p>{stats.admins}</p>
//         </div>

//     </div>

//     {explicacoes.map(exp => (

//         <div
//             key={exp.id}
//             className="border rounded-xl p-4"
//         >

//             <h2>{exp.disciplina}</h2>

//             <p>{exp.explicador}</p>

//             <p>{exp.nivel}</p>

//             <p>{exp.horario}</p>

//         </div>

//     ))}
//         {activities.map(act => (

//             <div
//                 key={act.id}
//                 className="border-b py-3"
//             >

//                 {act.action}

//             </div>

//             ))}

//             <table className="w-full">

//         <thead>
//         <tr>
//         <th>Nome</th>
//         <th>Worker</th>
//         <th>Tutor</th>
//         </tr>
//         </thead>

//         <tbody>

//         {teachers.map(t => (

//         <tr key={t.id}>

//         <td>{t.username}</td>

//         <td>{t.workerNumber}</td>

//         <td>
//         {t.is_tutor ? "Sim" : "Não"}
//         </td>

//         </tr>

//         ))}

//         </tbody>

//         </table>
//         {students.map(student => (

//         <tr key={student.id}>

//         <td>{student.username}</td>

//         <td>{student.studentNumber}</td>

//         <td>{student.school}</td>

//         </tr>

//         ))}
//         {admins.map(admin => (

//             <tr key={admin.id}>

//             <td>{admin.username}</td>

//             <td>{admin.workerNumber}</td>

//             </tr>

//         ))}
//   );
// }

// export default AdminDash

// const styles = StyleSheet.create({})
