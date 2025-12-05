import axios from 'axios';
import { toast } from 'react-toastify';
import Router from 'next/router';

const API = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
});

// Interceptor para agregar token
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Interceptor para manejar errores
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Error del servidor (4xx, 5xx)
            const message = error.response.data.error || 'Ocurrió un error inesperado';

            if (error.response.status === 401) {
                toast.error('Sesión expirada o inválida');
                localStorage.removeItem('token');
                Router.push('/login');
            } else if (error.response.status === 403) {
                toast.error('No tienes permisos para realizar esta acción');
            } else {
                toast.error(message);
            }
        } else if (error.request) {
            // No hubo respuesta del servidor
            toast.error('Error de conexión con el servidor');
        } else {
            // Error al configurar la petición
            toast.error('Error al realizar la petición');
        }
        return Promise.reject(error);
    }
);

export function setAuth(token) {
    if (token) {
        API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete API.defaults.headers.common['Authorization'];
    }
}

export default API;
