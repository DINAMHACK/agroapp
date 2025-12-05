import { useEffect, useState } from 'react';
import API from '../services/api';
import { ExclamationTriangleIcon } from '@heroicons/react/24/solid';

export default function StockAlerts() {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        API.get('/alerts/low-stock?threshold=10')
            .then(r => setAlerts(r.data))
            .catch(() => { });
    }, []);

    if (alerts.length === 0) {
        return (
            <div className="text-center py-8 text-gray-400">
                <p>Todo en orden. No hay alertas de stock bajo.</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {alerts.map(a => (
                <div key={a.id} className="flex items-center gap-3 p-3 bg-orange-50 border-l-4 border-orange-500 rounded-r-lg">
                    <ExclamationTriangleIcon className="w-6 h-6 text-orange-500" />
                    <div>
                        <p className="font-bold text-gray-800">{a.nombre_insumo}</p>
                        <p className="text-sm text-gray-600">Stock crítico: <span className="font-bold text-red-600">{a.stock_actual} {a.unidad}</span></p>
                    </div>
                </div>
            ))}
        </div>
    );
}

