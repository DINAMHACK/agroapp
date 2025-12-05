import { useEffect, useState } from 'react';
import API, { setAuth } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

export default function Actividades() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    fecha: '',
    lote: '',
    cultivo: '',
    actividad: '',
    responsable: '',
    horas_trabajadas: 0,
    insumos_usados: [],
    costo_estimado: 0,
    observaciones: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    setAuth(token);
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const r = await API.get('/activities');
      setRows(r.data);
    } catch (e) { }
    finally {
      setLoading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/activities', form);
      alert('Actividad creada');
      loadData();
      setForm({
        fecha: '', lote: '', cultivo: '', actividad: '', responsable: '',
        horas_trabajadas: 0, insumos_usados: [], costo_estimado: 0, observaciones: ''
      });
    } catch (e) { }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Actividades</h2>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Nueva Actividad</h3>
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Lote</label>
            <input
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.lote}
              onChange={e => setForm({ ...form, lote: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cultivo</label>
            <input
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.cultivo}
              onChange={e => setForm({ ...form, cultivo: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Actividad</label>
            <input
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.actividad}
              onChange={e => setForm({ ...form, actividad: e.target.value })}
              required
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Horas Trabajadas</label>
            <input
              type="number"
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.horas_trabajadas}
              onChange={e => setForm({ ...form, horas_trabajadas: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Costo Estimado</label>
            <input
              type="number"
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.costo_estimado}
              onChange={e => setForm({ ...form, costo_estimado: Number(e.target.value) })}
            />
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones</label>
            <textarea
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              rows="3"
              value={form.observaciones}
              onChange={e => setForm({ ...form, observaciones: e.target.value })}
            ></textarea>
          </div>

          <div className="md:col-span-2 lg:col-span-3 flex justify-end">
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
            >
              Registrar Actividad
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700">Historial de Actividades</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium">
              <tr>
                <th className="p-4">Fecha</th>
                <th className="p-4">Lote</th>
                <th className="p-4">Cultivo</th>
                <th className="p-4">Actividad</th>
                <th className="p-4">Responsable</th>
                <th className="p-4">Horas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="6">
                    <LoadingSpinner />
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <EmptyState
                      icon={<ClipboardDocumentListIcon className="w-16 h-16" />}
                      title="No hay actividades registradas"
                      description="Comienza registrando tu primera actividad agrícola usando el formulario de arriba."
                    />
                  </td>
                </tr>
              ) : (
                rows.map(r => (
                  <tr key={r.id_actividad} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">{r.fecha ? r.fecha.split('T')[0] : ''}</td>
                    <td className="p-4 font-medium text-gray-800">{r.lote}</td>
                    <td className="p-4 text-gray-600">{r.cultivo}</td>
                    <td className="p-4">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        {r.actividad}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{r.responsable}</td>
                    <td className="p-4 text-gray-600">{r.horas_trabajadas}</td>
                  </tr>
                )))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
