/**
 * App.js - Punto de entrada principal de AgroApp Mobile
 * 
 * Aquí configuré la navegación de la aplicación usando React Navigation.
 * Implementé:
 * - Stack Navigator para Login y pantallas principales
 * - Bottom Tab Navigator con 5 pestañas (Dashboard, Actividades, Insumos, Finanzas, Personal)
 * - Botón de logout en el header
 */

import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, Text, Alert } from 'react-native';

// Importar todas las pantallas de la aplicación
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import ActividadesScreen from './src/screens/ActividadesScreen';
import InsumosScreen from './src/screens/InsumosScreen';
import FinanzasScreen from './src/screens/FinanzasScreen';
import PersonalScreen from './src/screens/PersonalScreen';
import { removeAuthToken } from './src/services/api';

// Crear navegadores
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * MainTabs - Componente de navegación con pestañas inferiores
 * 
 * Aquí creé las 5 pantallas principales de la app en un tab navigator.
 * Incluí un botón de logout en el header de cada pantalla.
 * 
 * @param {Object} navigation - Objeto de navegación de React Navigation
 */
function MainTabs({ navigation }) {
    /**
     * Función que maneja el cierre de sesión del usuario
     * Muestro una confirmación antes de cerrar sesión
     */
    const handleLogout = () => {
        Alert.alert(
            'Cerrar Sesión',
            '¿Estás seguro que deseas salir?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Salir',
                    style: 'destructive',
                    onPress: async () => {
                        // Eliminar token del almacenamiento local
                        await removeAuthToken();
                        // Regresar a la pantalla de login
                        navigation.replace('Login');
                    },
                },
            ]
        );
    };

    return (
        <Tab.Navigator
            screenOptions={{
                // Colores de las pestañas
                tabBarActiveTintColor: '#2e7d32', // Verde cuando está activa
                tabBarInactiveTintColor: '#999',  // Gris cuando está inactiva

                // Estilos de la barra de pestañas
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },

                // Estilos del header
                headerStyle: {
                    backgroundColor: '#2e7d32', // Verde corporativo
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },

                // Botón de logout en el header
                headerRight: () => (
                    <TouchableOpacity
                        onPress={handleLogout}
                        style={{ marginRight: 16, padding: 8 }}
                    >
                        <Text style={{ color: '#fff', fontSize: 14, fontWeight: 'bold' }}>
                            Salir
                        </Text>
                    </TouchableOpacity>
                ),
            }}
        >
            {/* Pestaña 1: Dashboard */}
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    title: '🏠 Inicio',
                    tabBarLabel: 'Inicio',
                }}
            />

            {/* Pestaña 2: Actividades */}
            <Tab.Screen
                name="Actividades"
                component={ActividadesScreen}
                options={{
                    title: '📋 Actividades',
                    tabBarLabel: 'Actividades',
                }}
            />

            {/* Pestaña 3: Insumos */}
            <Tab.Screen
                name="Insumos"
                component={InsumosScreen}
                options={{
                    title: '🧪 Insumos',
                    tabBarLabel: 'Insumos',
                }}
            />

            {/* Pestaña 4: Finanzas */}
            <Tab.Screen
                name="Finanzas"
                component={FinanzasScreen}
                options={{
                    title: '💰 Finanzas',
                    tabBarLabel: 'Finanzas',
                }}
            />

            {/* Pestaña 5: Personal */}
            <Tab.Screen
                name="Personal"
                component={PersonalScreen}
                options={{
                    title: '👥 Personal',
                    tabBarLabel: 'Personal',
                }}
            />
        </Tab.Navigator>
    );
}

/**
 * App - Componente raíz de la aplicación
 * 
 * Aquí configuré el Stack Navigator principal con dos pantallas:
 * - Login: Pantalla de autenticación
 * - Main: Pantallas principales con tabs
 */
export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login" // Inicia en la pantalla de login
                screenOptions={{
                    headerShown: false, // Ocultar header del stack (usamos el del tab)
                }}
            >
                {/* Pantalla de Login */}
                <Stack.Screen name="Login" component={LoginScreen} />

                {/* Pantallas principales con tabs */}
                <Stack.Screen name="Main" component={MainTabs} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

