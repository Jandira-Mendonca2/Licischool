import React, { useState, useEffect } from 'react'
import { FaBell, FaClock, FaCreditCard, FaShoppingCart, FaUser } from 'react-icons/fa'
import { FiSettings } from 'react-icons/fi'
import { getActivities } from '../../services/dashboardService.js'

function ActivityFeed() {
      const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    getActivities()
        .then(res => {
            const data = res.data.results || res.data;
            const formatted = data.map(item => ({
                id: item.id,
                type: "user",
                title: item.action || "Atividade",
                description: item.action || "Ação registada",
                time: "Recente",
                color: "text-blue-500",
                bgColor: "bg-blue-100"
            }));
            setActivities(formatted);
            setLoading(false);
        })
        .catch(err => {
            console.error("Erro ao carregar atividades", err);
            setLoading(false);
        });
}, []); 
const icons = {
    user: FaUser,
    payment: FaCreditCard,
    order: FaShoppingCart,
    notification: FaBell,
    system: FiSettings
};

if (loading) {
    return <p>Carregando atividades...</p>;
}
  return (
    <div className='bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 '>
        <div className='p-6 border-b border-slate-200/50 dark:border-slate-700'>
            <div>
                <h3 className='text-lg font-bold text-slate-800 dark:text-white'>Feed de actividade</h3>
                <p>Actividades recentes no sistema</p>
            </div>
            <button className='text-green-300 hover:text-green-700 font-medium'>Ver todos</button>
        </div>
        <div className='p-6'>
            {activities.map((activity) => {
                const Icon = icons[activity.type] || FaBell;
                return(
                    <div key={activity.id} className='space-y-4'>
                        <div className='flex items-start space-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors'>
                            <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                                <Icon className={`w-4 h-4 ${activity.color}`}/>
                            </div>
                            <div className='flex-1 min-w-0'>
                                <h4 className='text-sm font-semibold text-slate-800 dark:text-white'>{activity.title}</h4>
                                <p className='text-sm text-slate-600 dark:text-slate-400 truncate'>{activity.description}</p>
                                <div className='flex items-center-safe space-x-1 mt-1'>
                                    <FaClock className='w-3 h-3 text-slate-400'/>
                                    <span className='text-xs text-slate-500 dark:text-slate-400'>{activity.time}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  )
}

export default ActivityFeed;