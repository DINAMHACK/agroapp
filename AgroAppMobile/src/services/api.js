/**
 * api.js - Servicio de API para AgroApp Mobile
 * 
 * Aquí configuré Axios para comunicarse con el backend.
 * Implementé:
 * - Configuración base de la API
 * - Interceptores para agregar tokens JWT automáticamente
 * - Manejo de errores de autenticación
 * - Funciones helper para gestionar tokens en AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';

// ============================================
// CONFIGURACIÓN DE LA URL DEL BACKEND
// ============================================

/**
 * Configuración de URL del backend
 * 
 * DESARROLLO:
 * - Cambia la IP por la de tu computadora en la red local
 * - Para encontrar tu IP:
 *   Windows: CMD > ipconfig (busca IPv4)
 *   Mac/Linux: Terminal > ifconfig
 * 
 * PRODUCCIÓN:
 * - Cambia a tu dominio real: https://api.tudominio.com/api
 */

// URL de desarrollo (CAMBIA ESTA IP A LA DE TU COMPUTADORA)
const DEV_API_URL = 'http://192.168.1.100:4000/api';

// URL de producción (CAMBIA ESTO CUANDO DESPLIEGUES)
const PROD_API_URL = 'https://api.agroapp.com/api';

// Detectar automáticamente el entorno
const API_URL = __DEV__ ? DEV_API_URL : PROD_API_URL;

// ============================================
// INSTANCIA DE AXIOS
// ============================================

/**
 * Instancia configurada de Axios
 * 
 * Configuración:
 * - baseURL: URL del backend
 * - timeout: 10 segundos máximo de espera
 * - headers: Content-Type JSON por defecto
 */
const API = axios.create({
    baseURL: API_URL,
    timeout: 10000, // 10 segundos
    headers: {
        'Content-Type': 'application/json',
    },
});

// ============================================
// INTERCEPTOR DE PETICIONES (REQUEST)
// ============================================

/**
 * Interceptor que se ejecuta ANTES de cada petición
 * 
 * Función: Agrega automáticamente el token JWT al header Authorization
 * de todas las peticiones si el usuario está autenticado.
 */
API.interceptors.request.use(
    async (config) => {
        try {
            // Obtener token del almacenamiento local
            const token = await AsyncStorage.getItem('token');

            // Si existe token, agregarlo al header
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error al obtener token:', error);
        }

        return config;
    },
    (error) => {
        // Manejar error en la configuración de la petición
        return Promise.reject(error);
    }
);

// ============================================
// INTERCEPTOR DE RESPUESTAS (RESPONSE)
// ============================================

/**
 * Interceptor que se ejecuta DESPUÉS de cada respuesta
 * 
 * Función: Detecta errores de autenticación (401) y elimina
 * el token expirado automáticamente.
 */
API.interceptors.response.use(
    (response) => response, // Si la respuesta es exitosa, retornarla tal cual
    async (error) => {
        // Si el error es 401 (No autorizado)
        if (error.response?.status === 401) {
            // Token expirado o inválido - eliminarlo
            await AsyncStorage.removeItem('token');

            // Nota: Aquí podrías navegar al login automáticamente
            // si tuvieras acceso al objeto de navegación
        }

        return Promise.reject(error);
    }
);

// ============================================
// EXPORTAR INSTANCIA DE API
// ============================================

export default API;

// ============================================
// FUNCIONES HELPER PARA GESTIÓN DE TOKENS
// ============================================

/**
 * Guardar token de autenticación en AsyncStorage
 * 
 * @param {string} token - Token JWT recibido del backend
 */
export const setAuthToken = async (token) => {
    try {
        await AsyncStorage.setItem('token', token);
    } catch (error) {
        console.error('Error al guardar token:', error);
    }
};

/**
 * Obtener token de autenticación desde AsyncStorage
 * 
 * @returns {Promise<string|null>} Token JWT o null si no existe
 */
export const getAuthToken = async () => {
    try {
        return await AsyncStorage.getItem('token');
    } catch (error) {
        console.error('Error al obtener token:', error);
        return null;
    }
};

/**
 * Eliminar token de autenticación de AsyncStorage
 * 
 * Se usa al cerrar sesión o cuando el token expira
 */
export const removeAuthToken = async () => {
    try {
        await AsyncStorage.removeItem('token');
    } catch (error) {
        console.error('Error al eliminar token:', error);
    }
};

