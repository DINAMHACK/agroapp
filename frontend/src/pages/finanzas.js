import { useEffect, useState } from 'react';
import API, { setAuth } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Finanzas() {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        fecha: '',
        tipo: 'Ingreso',
        categoria: '',
        subcategoria: '',
        descripcion: '',
        monto: 0,
        medio_pago: '',
        responsable: '',
        proyecto_cultivo: ''
    });

    useEffect(() => {
        const token = localStorage.getItem('token');
        setAuth(token);
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const r = await API.get('/finanzas');
            setRows(r.data);
        } catch (e) { }
        finally {
            setLoading(false);
        }
    };

    const submit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/finanzas', form);
            alert('Registro financiero creado');
            loadData();
            setForm({ ...form, descripcion: '', monto: 0 });
        } catch (e) { }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Gestión Financiera</h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Nuevo Registro</h3>
                <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                        <input
                            type="date"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.fecha}
                            onChange={e => setForm({ ...form, fecha: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                        <select
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.tipo}
                            onChange={e => setForm({ ...form, tipo: e.target.value })}
                        >
                            <option value='Ingreso'>Ingreso</option>
                            <option value='Egreso'>Egreso</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.categoria}
                            onChange={e => setForm({ ...form, categoria: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Subcategoría</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.subcategoria}
                            onChange={e => setForm({ ...form, subcategoria: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Monto</label>
                        <input
                            type="number"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.monto}
                            onChange={e => setForm({ ...form, monto: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Medio de Pago</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.medio_pago}
                            onChange={e => setForm({ ...form, medio_pago: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Responsable</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.responsable}
                            onChange={e => setForm({ ...form, responsable: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Proyecto/Cultivo</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.proyecto_cultivo}
                            onChange={e => setForm({ ...form, proyecto_cultivo: e.target.value })}
                        />
                    </div>
                    <div className="md:col-span-2 lg:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                        <textarea
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            rows="2"
                            value={form.descripcion}
                            onChange={e => setForm({ ...form, descripcion: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="md:col-span-2 lg:col-span-3 flex justify-end">
                        <button
                            type="submit"
                            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
                        >
                            Registrar Transacción
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-700">Historial Financiero</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium">
                            <tr>
                                <th className="p-4">Fecha</th>
                                <th className="p-4">Tipo</th>
                                <th className="p-4">Categoría</th>
                                <th className="p-4">Descripción</th>
                                <th className="p-4">Monto</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="5">
                                        <LoadingSpinner />
                                    </td>
                                </tr>
                            ) : rows.length === 0 ? (
                                <tr>
                                    <td colSpan="5">
                                        <EmptyState
                                            icon={<CurrencyDollarIcon className="w-16 h-16" />}
                                            title="No hay registros financieros"
                                            description="Comienza a registrar tus ingresos y egresos para llevar un control financiero de tu actividad agrícola."
                                        />
                                    </td>
                                </tr>
                            ) : (
                                rows.map(r => (
                                    <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">{r.fecha ? r.fecha.split('T')[0] : ''}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${r.tipo === 'Ingreso' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {r.tipo}
                                            </span>
                                        </td>
                                        <td className="p-4 text-gray-600">{r.categoria}</td>
                                        <td className="p-4 text-gray-600">{r.descripcion}</td>
                                        <td className={`p-4 font-bold ${r.tipo === 'Ingreso' ? 'text-green-600' : 'text-red-600'}`}>
                                            {r.tipo === 'Egreso' ? '-' : ''}S/. {r.monto}
                                        </td>
                                    </tr>
                                )))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
