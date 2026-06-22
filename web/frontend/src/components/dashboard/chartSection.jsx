import React, { useEffect, useState } from 'react'
import RevenueChart from './revenueChart';
import SaleChart from './saleChart';
import api from '../../services/api';

function ChartSection() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    api.get("dashboard/charts/")
      .then(res => setChartData(res.data))
      .catch(err => console.error("Erro ao carregar gráficos:", err));
  }, []);

  return (
    <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
        <div className='xl:col-span-2'>
            <RevenueChart data={chartData} />
        </div>
        <div className='space-y-6'>
            <SaleChart data={chartData} />
        </div>
    </div>
  )
}

export default ChartSection