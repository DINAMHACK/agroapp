import { useEffect, useState } from 'react';
import API, { setAuth } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { UserGroupIcon } from '@heroicons/react/24/outline';

export default function Personal() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    fecha: '',
    tarea: '',
    responsable: '',
    estado: 'Pendiente',
    prioridad: 'Media',
    horas_estimadas: 0,
    horas_reales: 0,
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
      const r = await API.get('/personal');
      setRows(r.data);
    } catch (e) {}
    finally {
      setLoading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/personal', form);
      alert('Tarea asignada');
      loadData();
      setForm({ ...form, tarea: '', observaciones: '' });
    } catch (e) {}
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Personal</h2>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Asignar Tarea</h3>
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Tarea</label>
            <input 
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.tarea} 
              onChange={e => setForm({ ...form, tarea: e.target.value })} 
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
            <select 
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.estado} 
              onChange={e => setForm({ ...form, estado: e.target.value })}
            >
              <option value='Pendiente'>Pendiente</option>
              <option value='En Progreso'>En Progreso</option>
              <option value='Completado'>Completado</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prioridad</label>
            <select 
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.prioridad} 
              onChange={e => setForm({ ...form, prioridad: e.target.value })}
            >
              <option value='Alta'>Alta</option>
              <option value='Media'>Media</option>
              <option value='Baja'>Baja</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Horas Estimadas</label>
            <input 
              type="number" 
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.horas_estimadas} 
              onChange={e => setForm({ ...form, horas_estimadas: Number(e.target.value) })} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Horas Reales</label>
            <input 
              type="number" 
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              value={form.horas_reales} 
              onChange={e => setForm({ ...form, horas_reales: Number(e.target.value) })} 
            />
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones</label>
            <textarea 
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
              rows="2"
              value={form.observaciones} 
              onChange={e => setForm({ ...form, observaciones: e.target.value })}
            ></textarea>
          </div>
          
          <div className="md:col-span-2 lg:col-span-3 flex justify-end">
            <button 
              type="submit" 
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium"
            >
              Asignar Tarea
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700">Lista de Tareas</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium">
              <tr>
                <th className="p-4">Fecha</th>
                <th className="p-4">Tarea</th>
                <th className="p-4">Responsable</th>
                <th className="p-4">Estado</th>
                <th className="p-4">Prioridad</th>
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
                      icon={<UserGroupIcon className="w-16 h-16" />}
                      title="No hay tareas asignadas"
                      description="Asigna la primera tarea a tu equipo para comenzar a gestionar el personal."
                    />
                  </td>
                </tr>
              ) : (
                rows.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">{r.fecha ? r.fecha.split('T')[0] : ''}</td>
                    <td className="p-4 font-medium text-gray-800">{r.tarea}</td>
                    <td className="p-4 text-gray-600">{r.responsable}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        r.estado === 'Completado' ? 'bg-green-100 text-green-800' : 
                        r.estado === 'En Progreso' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {r.estado}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        r.prioridad === 'Alta' ? 'bg-red-100 text-red-800' : 
                        r.prioridad === 'Media' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {r.prioridad}
                      </span>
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
