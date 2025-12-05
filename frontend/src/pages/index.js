import { useEffect, useState } from 'react';
import API, { setAuth } from '../services/api';
import StockAlerts from '../components/StockAlerts';
import LoadingSpinner from '../components/LoadingSpinner';
import { Bar } from 'react-chartjs-2';
import {
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  WalletIcon
} from '@heroicons/react/24/solid';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [kpi, setKpi] = useState({ ingresos: 0, egresos: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setAuth(token);
    setLoading(true);
    API.get('/finanzas').then(r => {
      const rows = r.data;
      const ingresos = rows.filter(x => x.tipo === 'Ingreso').reduce((s, i) => s + Number(i.monto || 0), 0);
      const egresos = rows.filter(x => x.tipo === 'Egreso').reduce((s, i) => s + Number(i.monto || 0), 0);
      setKpi({ ingresos, egresos });
    }).catch(() => { }).finally(() => setLoading(false));
  }, []);

  const data = {
    labels: ['Ingresos', 'Egresos'],
    datasets: [{
      label: 'Monto (S/.)',
      data: [kpi.ingresos, kpi.egresos],
      backgroundColor: ['#2e7d32', '#ef5350'],
      borderRadius: 8,
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f3f4f6' } },
      x: { grid: { display: false } }
    }
  };

  const balance = kpi.ingresos - kpi.egresos;

  if (loading) {
    return <LoadingSpinner size="lg" />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-500">Resumen general de tu actividad agrícola</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1">
          <div className="p-4 bg-green-100 rounded-full text-green-600">
            <ArrowTrendingUpIcon className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Ingresos Totales</p>
            <p className="text-2xl font-bold text-gray-800">S/. {kpi.ingresos.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1">
          <div className="p-4 bg-red-100 rounded-full text-red-600">
            <ArrowTrendingDownIcon className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Egresos Totales</p>
            <p className="text-2xl font-bold text-gray-800">S/. {kpi.egresos.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1">
          <div className={`p-4 rounded-full ${balance >= 0 ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
            <WalletIcon className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Balance Neto</p>
            <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
              S/. {balance.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Resumen Financiero</h3>
          <Bar data={data} options={options} />
        </div>

        {/* Alerts Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Alertas de Stock</h3>
          <StockAlerts />
        </div>
      </div>
    </div>
  );
}
