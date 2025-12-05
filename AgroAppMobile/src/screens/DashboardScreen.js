import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import API from '../services/api';

export default function DashboardScreen() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [finanzas, setFinanzas] = useState([]);
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [finanzasRes, alertsRes] = await Promise.all([
                API.get('/finanzas'),
                API.get('/alerts'),
            ]);
            setFinanzas(finanzasRes.data);
            setAlerts(alertsRes.data);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadData();
    };

    // Calcular totales
    const ingresos = finanzas
        .filter((f) => f.tipo === 'Ingreso')
        .reduce((sum, f) => sum + parseFloat(f.monto || 0), 0);

    const egresos = finanzas
        .filter((f) => f.tipo === 'Egreso')
        .reduce((sum, f) => sum + parseFloat(f.monto || 0), 0);

    const balance = ingresos - egresos;

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2e7d32" />
                <Text style={styles.loadingText}>Cargando...</Text>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            <View style={styles.header}>
                <Text style={styles.headerTitle}>🌱 Dashboard</Text>
                <Text style={styles.headerSubtitle}>Resumen de tu actividad agrícola</Text>
            </View>

            {/* KPIs */}
            <View style={styles.kpiContainer}>
                <View style={[styles.kpiCard, styles.kpiIngresos]}>
                    <Text style={styles.kpiIcon}>💰</Text>
                    <Text style={styles.kpiLabel}>Ingresos</Text>
                    <Text style={styles.kpiValue}>S/. {ingresos.toFixed(2)}</Text>
                </View>

                <View style={[styles.kpiCard, styles.kpiEgresos]}>
                    <Text style={styles.kpiIcon}>📉</Text>
                    <Text style={styles.kpiLabel}>Egresos</Text>
                    <Text style={styles.kpiValue}>S/. {egresos.toFixed(2)}</Text>
                </View>

                <View style={[styles.kpiCard, balance >= 0 ? styles.kpiBalancePositive : styles.kpiBalanceNegative]}>
                    <Text style={styles.kpiIcon}>💼</Text>
                    <Text style={styles.kpiLabel}>Balance Neto</Text>
                    <Text style={styles.kpiValue}>S/. {balance.toFixed(2)}</Text>
                </View>
            </View>

            {/* Alertas de Stock */}
            {alerts.length > 0 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>⚠️ Alertas de Stock Bajo</Text>
                    {alerts.map((alert, index) => (
                        <View key={index} style={styles.alertCard}>
                            <View style={styles.alertIcon}>
                                <Text style={styles.alertIconText}>🧪</Text>
                            </View>
                            <View style={styles.alertContent}>
                                <Text style={styles.alertName}>{alert.nombre_insumo}</Text>
                                <Text style={styles.alertStock}>
                                    Stock: {alert.stock_actual} {alert.unidad}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
            )}

            {/* Mensaje si no hay alertas */}
            {alerts.length === 0 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>✅ Stock en Buen Estado</Text>
                    <Text style={styles.emptyText}>No hay alertas de stock bajo</Text>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    header: {
        backgroundColor: '#2e7d32',
        padding: 24,
        paddingTop: 48,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#e8f5e9',
    },
    kpiContainer: {
        padding: 16,
        gap: 12,
    },
    kpiCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    kpiIngresos: {
        borderLeftWidth: 4,
        borderLeftColor: '#2e7d32',
    },
    kpiEgresos: {
        borderLeftWidth: 4,
        borderLeftColor: '#d32f2f',
    },
    kpiBalancePositive: {
        borderLeftWidth: 4,
        borderLeftColor: '#1976d2',
    },
    kpiBalanceNegative: {
        borderLeftWidth: 4,
        borderLeftColor: '#f57c00',
    },
    kpiIcon: {
        fontSize: 32,
        marginRight: 16,
    },
    kpiLabel: {
        flex: 1,
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    kpiValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    alertCard: {
        backgroundColor: '#fff3e0',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#f57c00',
    },
    alertIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#ffe0b2',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    alertIconText: {
        fontSize: 24,
    },
    alertContent: {
        flex: 1,
    },
    alertName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    alertStock: {
        fontSize: 14,
        color: '#666',
    },
    emptyText: {
        textAlign: 'center',
        color: '#999',
        fontSize: 14,
        padding: 24,
    },
});
