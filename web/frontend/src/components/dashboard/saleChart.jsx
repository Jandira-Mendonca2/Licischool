import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59c0b", "#ef4444", "#ec4899"];

function SaleChart({ data }) {
    const publicationsByCategory = data?.publications_by_category || [];
    const chartData = publicationsByCategory.length > 0
      ? publicationsByCategory
      : [{name: "Nenhuma categoria", value: 1, color: "#94a3b8"}];

    const coloredData = chartData.map((item, i) => ({
      ...item,
      color: COLORS[i % COLORS.length],
    }));

  return (
    <div className='bg-white dark:bg-slate-900 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50'>
        <div className='mb-6'>
            <h3 className='text-lg font-bold text-slate-800 dark:text-white'>Publicações por Categoria</h3>
            <p className='text-sm text-slate-500 dark:text-slate-400'>Distribuição de publicações</p>
        </div>
        <div className='h-40'>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={coloredData} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={5} dataKey="value">
                        {coloredData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color}/>))}
                    </Pie>
                    <Tooltip contentStyle={{backgroundColor:"rgba(255, 255, 255, 0.95)", border: "none", borderRadius:"12px", boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)"}}/>
                </PieChart>
            </ResponsiveContainer>
        </div>
        <div className='space-y-3'>
            {coloredData.map((item, index) => {
                return <div className='flex items-center justify-between' key={index}>
                    <div className='flex items-center space-x-3'>
                        <div className='w-3 h-3 rounded-full' style={{backgroundColor: item.color}}/>
                        <span className='text-sm text-slate-600 dark:text-slate-400'>{item.name}</span>
                    </div>
                    <div className='text-sm font-semibold text-slate-800 dark:text-white'>
                        {item.value}
                    </div>
                </div>
            })}
        </div>
    </div>
  )
}

export default SaleChart