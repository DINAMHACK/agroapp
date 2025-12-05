import { useEffect, useState } from 'react';
import API, { setAuth } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { BeakerIcon } from '@heroicons/react/24/outline';

export default function Insumos() {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        nombre_insumo: '',
        tipo_insumo: '',
        unidad: '',
        cantidad: 0,
        costo_unitario: 0,
        movimiento: 'entrada'
    });

    useEffect(() => {
        const token = localStorage.getItem('token');
        setAuth(token);
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const r = await API.get('/insumos/stock');
            setRows(r.data);
        } catch (e) { }
        finally {
            setLoading(false);
        }
    };

    const submit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/insumos', form);
            alert('Movimiento registrado');
            loadData();
            setForm({ ...form, cantidad: 0 });
        } catch (e) { }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Inventario de Insumos</h2>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Registrar Movimiento</h3>
                <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Insumo</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.nombre_insumo}
                            onChange={e => setForm({ ...form, nombre_insumo: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.tipo_insumo}
                            onChange={e => setForm({ ...form, tipo_insumo: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unidad</label>
                        <input
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.unidad}
                            onChange={e => setForm({ ...form, unidad: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                        <input
                            type="number"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.cantidad}
                            onChange={e => setForm({ ...form, cantidad: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Movimiento</label>
                        <select
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.movimiento}
                            onChange={e => setForm({ ...form, movimiento: e.target.value })}
                        >
                            <option value='entrada'>Entrada</option>
                            <option value='salida'>Salida</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Costo Unitario</label>
                        <input
                            type="number"
                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                            value={form.costo_unitario}
                            onChange={e => setForm({ ...form, costo_unitario: Number(e.target.value) })}
                        />
                    </div>

                    <div className="md:col-span-2 lg:col-span-3 flex justify-end">
                        <button
                            type="submit"
                            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
                        >
                            Registrar Movimiento
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-700">Stock Actual</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium">
                            <tr>
                                <th className="p-4">Nombre</th>
                                <th className="p-4">Stock</th>
                                <th className="p-4">Costo Unitario</th>
                                <th className="p-4">Estado</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="4">
                                        <LoadingSpinner />
                                    </td>
                                </tr>
                            ) : rows.length === 0 ? (
                                <tr>
                                    <td colSpan="4">
                                        <EmptyState
                                            icon={<BeakerIcon className="w-16 h-16" />}
                                            title="No hay insumos en stock"
                                            description="Registra tu primer movimiento de insumos para comenzar a gestionar tu inventario."
                                        />
                                    </td>
                                </tr>
                            ) : (
                                rows.map(r => (
                                    <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4 font-medium text-gray-800">{r.nombre_insumo}</td>
                                        <td className="p-4 text-gray-600 font-bold">{r.stock_actual} {r.unidad}</td>
                                        <td className="p-4 text-gray-600">S/. {r.costo_unitario}</td>
                                        <td className="p-4">
                                            {r.stock_actual < 10 ? (
                                                <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">Bajo Stock</span>
                                            ) : (
                                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">Normal</span>
                                            )}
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
