import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    RefreshControl,
} from 'react-native';
import API from '../services/api';

export default function FinanzasScreen() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [finanzas, setFinanzas] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        fecha: '',
        tipo: 'Ingreso',
        categoria: '',
        descripcion: '',
        monto: '',
        responsable: '',
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const response = await API.get('/finanzas');
            setFinanzas(response.data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar las finanzas');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadData();
    };

    const handleSubmit = async () => {
        if (!form.fecha || !form.categoria || !form.monto || !form.responsable) {
            Alert.alert('Error', 'Por favor completa los campos obligatorios');
            return;
        }

        try {
            await API.post('/finanzas', {
                ...form,
                monto: parseFloat(form.monto),
            });

            Alert.alert('Éxito', 'Transacción registrada correctamente');
            setShowForm(false);
            setForm({
                fecha: '',
                tipo: 'Ingreso',
                categoria: '',
                descripcion: '',
                monto: '',
                responsable: '',
            });
            loadData();
        } catch (error) {
            Alert.alert('Error', 'No se pudo registrar la transacción');
        }
    };

    // Calcular totales
    const ingresos = finanzas
        .filter((f) => f.tipo === 'Ingreso')
        .reduce((sum, f) => sum + parseFloat(f.monto || 0), 0);

    const egresos = finanzas
        .filter((f) => f.tipo === 'Egreso')
        .reduce((sum, f) => sum + parseFloat(f.monto || 0), 0);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2e7d32" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Resumen */}
            <View style={styles.summary}>
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Ingresos</Text>
                    <Text style={[styles.summaryValue, styles.ingreso]}>
                        S/. {ingresos.toFixed(2)}
                    </Text>
                </View>
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Egresos</Text>
                    <Text style={[styles.summaryValue, styles.egreso]}>
                        S/. {egresos.toFixed(2)}
                    </Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.toggleButton}
                onPress={() => setShowForm(!showForm)}
            >
                <Text style={styles.toggleButtonText}>
                    {showForm ? '❌ Cancelar' : '➕ Nueva Transacción'}
                </Text>
            </TouchableOpacity>

            {showForm && (
                <ScrollView style={styles.formContainer}>
                    <Text style={styles.formTitle}>Registrar Transacción</Text>

                    <Text style={styles.label}>Fecha *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="YYYY-MM-DD"
                        value={form.fecha}
                        onChangeText={(text) => setForm({ ...form, fecha: text })}
                    />

                    <Text style={styles.label}>Tipo</Text>
                    <View style={styles.radioGroup}>
                        <TouchableOpacity
                            style={[
                                styles.radioButton,
                                form.tipo === 'Ingreso' && styles.radioButtonActive,
                            ]}
                            onPress={() => setForm({ ...form, tipo: 'Ingreso' })}
                        >
                            <Text
                                style={[
                                    styles.radioText,
                                    form.tipo === 'Ingreso' && styles.radioTextActive,
                                ]}
                            >
                                Ingreso
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.radioButton,
                                form.tipo === 'Egreso' && styles.radioButtonActive,
                            ]}
                            onPress={() => setForm({ ...form, tipo: 'Egreso' })}
                        >
                            <Text
                                style={[
                                    styles.radioText,
                                    form.tipo === 'Egreso' && styles.radioTextActive,
                                ]}
                            >
                                Egreso
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>Categoría *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Venta de Cosecha"
                        value={form.categoria}
                        onChangeText={(text) => setForm({ ...form, categoria: text })}
                    />

                    <Text style={styles.label}>Monto *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={form.monto}
                        onChangeText={(text) => setForm({ ...form, monto: text })}
                    />

                    <Text style={styles.label}>Responsable *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nombre del responsable"
                        value={form.responsable}
                        onChangeText={(text) => setForm({ ...form, responsable: text })}
                    />

                    <Text style={styles.label}>Descripción</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Detalles adicionales"
                        multiline
                        numberOfLines={3}
                        value={form.descripcion}
                        onChangeText={(text) => setForm({ ...form, descripcion: text })}
                    />

                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                        <Text style={styles.submitButtonText}>Registrar Transacción</Text>
                    </TouchableOpacity>
                </ScrollView>
            )}

            <ScrollView
                style={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <Text style={styles.listTitle}>Historial Financiero</Text>

                {finanzas.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>💰</Text>
                        <Text style={styles.emptyText}>No hay transacciones registradas</Text>
                    </View>
                ) : (
                    finanzas.map((item) => (
                        <View key={item.id} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <View style={styles.cardHeaderLeft}>
                                    <Text style={styles.cardCategory}>{item.categoria}</Text>
                                    <Text style={styles.cardDate}>
                                        {item.fecha ? item.fecha.split('T')[0] : ''}
                                    </Text>
                                </View>
                                <View
                                    style={[
                                        styles.badge,
                                        item.tipo === 'Ingreso' ? styles.badgeIngreso : styles.badgeEgreso,
                                    ]}
                                >
                                    <Text style={styles.badgeText}>{item.tipo}</Text>
                                </View>
                            </View>
                            <Text style={styles.cardDescription}>{item.descripcion}</Text>
                            <Text
                                style={[
                                    styles.cardMonto,
                                    item.tipo === 'Ingreso' ? styles.montoIngreso : styles.montoEgreso,
                                ]}
                            >
                                {item.tipo === 'Egreso' ? '-' : ''}S/. {item.monto}
                            </Text>
                        </View>
                    ))
                )}
            </ScrollView>
        </View>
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
    },
    summary: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
    },
    summaryCard: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    summaryLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    summaryValue: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    ingreso: {
        color: '#2e7d32',
    },
    egreso: {
        color: '#d32f2f',
    },
    toggleButton: {
        backgroundColor: '#2e7d32',
        padding: 16,
        marginHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    toggleButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    formContainer: {
        backgroundColor: '#fff',
        padding: 16,
        margin: 16,
        borderRadius: 12,
        maxHeight: 450,
    },
    formTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        marginBottom: 4,
        marginTop: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    radioGroup: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 4,
    },
    radioButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
    },
    radioButtonActive: {
        backgroundColor: '#2e7d32',
        borderColor: '#2e7d32',
    },
    radioText: {
        fontSize: 16,
        color: '#666',
    },
    radioTextActive: {
        color: '#fff',
        fontWeight: 'bold',
    },
    submitButton: {
        backgroundColor: '#2e7d32',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    listContainer: {
        flex: 1,
        padding: 16,
    },
    listTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    cardHeaderLeft: {
        flex: 1,
    },
    cardCategory: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    cardDate: {
        fontSize: 12,
        color: '#999',
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeIngreso: {
        backgroundColor: '#e8f5e9',
    },
    badgeEgreso: {
        backgroundColor: '#ffebee',
    },
    badgeText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    cardDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    cardMonto: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    montoIngreso: {
        color: '#2e7d32',
    },
    montoEgreso: {
        color: '#d32f2f',
    },
    emptyState: {
        alignItems: 'center',
        padding: 48,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
    },
});
