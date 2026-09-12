import React, {
  useEffect,
  useState,
} from "react";
import {
  FaBookOpen,
  FaChalkboardTeacher,
  FaUser,
} from "react-icons/fa";
import { getStats } from "../../services/dashboardService.js";

function StatsGrid() {
  const [stats, setStats] =
    useState(null);
  const [erro, setErro] =
    useState(false);

  useEffect(() => {
    getStats()
      .then((res) => setStats(res.data))
      .catch((err) => {
        console.error(
          "Erro ao carregar stats",
          err,
        );
        setErro(true);
      });
  }, []);

  if (erro) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-red-500 dark:text-red-400">
        Erro ao carregar estatísticas. Verifica se o servidor está a correr.
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-slate-500 dark:text-slate-400">
        Carregando estatísticas...
      </div>
    );
  }

  const cards = [
    {
      title: "Estudantes",
      value: stats.students,
      icon: FaUser,
    },
    {
      title: "Professores",
      value: stats.teachers,
      icon: FaChalkboardTeacher,
    },
    {
      title: "Tutores",
      value: stats.tutors,
      icon: FaChalkboardTeacher,
    },
    {
      title: "Administradores",
      value: stats.admins,
      icon: FaUser,
    },
    {
      title: "Publicações",
      value: stats.publications,
      icon: FaBookOpen,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {card.title}
              </p>
              <Icon className="text-green-600 dark:text-green-400" />
            </div>
            <p className="text-3xl font-bold text-slate-800 dark:text-white">
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default StatsGrid;
