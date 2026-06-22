import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip} from "recharts";

function RevenueChart({ data }) {
    const usersByRole = data?.users_by_role || [];
    const chartData = usersByRole.length > 0
      ? usersByRole.map(item => ({
          name: item.role === "student" ? "Estudantes" : item.role === "teacher" ? "Professores" : item.role === "admin" ? "Admins" : item.role,
          value: item.total,
        }))
      : [
          {name: "Estudantes", value: 0},
          {name: "Professores", value: 0},
          {name: "Admins", value: 0},
        ];

  return (
    <div className='bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6'>
        <div className='flex items-center justify-between mb-6'>
            <div>
                <h3 className='text-xl font-bold text-slate-800 dark:text-white'>
                    Utilizadores por Tipo
                </h3>
                <p className='text-sm text-slate-500 dark:text-slate-400'>
                    Distribuição de utilizadores registados
                </p>
            </div>
        </div>
        <div className='h-80'>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{top: 20, right: 30, left: 20, bottom: 5}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.3}/>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false}/>
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false}/>
                    <Tooltip contentStyle={{backgroundColor: "rgba(255, 255, 255, 0.95)", border:"none", borderRadius:"12px", boxShadow:"0 14px 40px rgba(0, 0, 0, 0.1)",}} formatter={(value) =>[`${value} utilizadores`]}/>
                    <Bar dataKey="value" fill='url(#revenueGradient)' radius={[4,4,0,0]} maxBarSize={40}/>
                    <defs>
                        <linearGradient id='revenueGradient' x1='0' y1='0' x2='0' y2='1'>
                            <stop offset='0%' stopColor='#16a34a'/>
                            <stop offset='100%' stopColor='#84cc16'/>
                        </linearGradient>
                    </defs>
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
  )
}

export default RevenueChart