import { FiMoreHorizontal } from "react-icons/fi";
import React from 'react'
import { IoIosTrendingDown, IoIosTrendingUp } from "react-icons/io";
const recentOrders=[
        {
            id:"#3847",
            customer: "Jandira",
            product: "HP ElitBook",
            amount: "250.000kz",
            status: "completed",
            date: "2026-05-07",
        },
        {
            id:"#3847",
            customer: "Alice",
            product: "Salgadinhos",
            amount: "200kz",
            status: "pending",
            date: "2026-05-07",
        },
        {
            id:"#333",
            customer: "Lici",
            product: "Pandora",
            amount: "3000kz",
            status: "cancelled",
            date: "2026-05-07",
        },
        
    ];
const topProducts=[
    {
        name: "HP Elitbook",
        sales: 210,
        revenue: "52.500.000kz",
        trend: "up",
        change: "+12%",
    },
    {
        name: "Salgadinhos",
        sales: 470,
        revenue: "94.000kz",
        trend: "up",
        change: "+4%",
    },
    {
        name: "Pandora",
        sales: 21,
        revenue: "63.000kz",
        trend: "down",
        change: "-2%",
    },
]

function TableSection() {
    const getStatusColor = (status) =>{
        switch(status){
            case "completed": 
                return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
            case "pending": 
                return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
            case "cancelled": 
                return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
            default: 
                return "bg-slate-100 text-slate-700 dark:bg-emerald-900/30 dark:text-slate-400";
        }
    }
    
  return (
    <div className='space-y-6'>
        {/* Recent order */}
        <div className='bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden'>
            <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
                <div className='flex items-center justify-between'>
                    <div>
                        <h3 className='text-lg font-bold text-slate-800 dark:text-white'>Pedidos recentes</h3>
                        <p className='text-sm text-slate-500 dark:text-slate-400'>Últimos pedidos</p>
                    </div>
                    <button className='text-green-600 hover:text-green-700 text-sm font-medium'>Ver todos</button>
                </div>
            </div>
            {/* Tabela  */}
            <div className='overflow-x-auto'>
                <table className='w-full'>
                    <thead>
                        <tr>
                            <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                Order ID
                            </th>
                            <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                Usuário
                            </th>
                            <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                Produto
                            </th>
                            <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                Montante
                            </th>
                            <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                Status
                            </th>
                            <th className='text-left p-4 text-sm font-semibold text-slate-600'>
                                Data
                            </th>
                        </tr>
                    </thead>    
                    <tbody>
                        {recentOrders.map((order, index) => {
                            return(
                                <tr className='border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors'>
                                    <td className='p-4 ' key={index}>
                                        <span className='text-sm text-slate-800 dark:text-slate-200'>
                                            {order.id}
                                    </span>
                                </td>
                                <td className='p-4'>
                                    <span className='text-sm text-slate-800 dark:text-slate-200'>
                                        {order.customer}
                                    </span>
                                </td>
                                <td className='p-4'>
                                    <span className='text-sm text-slate-800 dark:text-slate-200'>
                                        {order.product}
                                    </span>
                                </td>
                                <td className='p-4'>
                                    <span className='text-sm text-slate-800 dark:text-slate-200'>
                                        {order.amount}
                                    </span>
                                </td>
                                <td className='p-4'>
                                    <span className={`text-xs font-medium text-slate-800 dark:text-white px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className='p-4'>
                                    <span className={`text-xs font-medium text-slate-800 dark:text-white px-3 py-1 rounded-full`}>
                                        {order.date}
                                    </span>
                                </td>
                                <td className='p-4'>
                                    <span className='text-sm text-slate-800 dark:text-slate-200'>
                                        <FiMoreHorizontal className='w-4 h-4'/>
                                    </span>
                                </td>
                            </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
        {/* Top Produtos */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border boreder-slate-200/50 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-slate-800 dark:text-white">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Top Produtos</h3>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Produtos mais vendidos
                        </p>
                    </div>
                    <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                        Ver todos
                    </button>
                </div>
                {/* dynamic data */}
                <div className="p-6 space-y-4">
                    {topProducts.map((product, index) =>{
                        return(
                            <div className="flex items-center justify-between p-4 rounded-xl dark:hover:bg-slate-800/50 transition-colors">
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white"> {product.name}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{product.sales}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-slate-800 dark:text-white">{product.revenue}</p>
                                </div>
                                <div className="flex items-center space-x-1">
                                    {product.trend === "up" ? <IoIosTrendingUp className="w-3 h-3 text-emerald-500" /> : <IoIosTrendingDown classname="w-3 h-3 text-red-500"/>}
                                    <span className={`text-xs font-medium ${product.trend ==="up"? "text-emerald-500" : "text-red-500"}`}>{product.change}</span>
                                </div>
                        </div>
                        );
                    })}
                </div>
            </div>
        </div>
    </div>
  )
}

export default TableSection;