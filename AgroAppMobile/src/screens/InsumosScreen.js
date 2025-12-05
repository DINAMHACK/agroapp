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

export default function InsumosScreen() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [stock, setStock] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        nombre_insumo: '',
        tipo_insumo: '',
        unidad: '',
        cantidad: '',
        movimiento: 'Entrada',
        costo_unitario: '',
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const response = await API.get('/insumos/stock');
            setStock(response.data);
        } catch (error) {
            Alert.alert('Error', 'No se pudo cargar el stock');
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
        if (!form.nombre_insumo || !form.tipo_insumo || !form.cantidad) {
            Alert.alert('Error', 'Por favor completa los campos obligatorios');
            return;
        }

        try {
            await API.post('/insumos/movement', {
                ...form,
                cantidad: parseFloat(form.cantidad),
                costo_unitario: parseFloat(form.costo_unitario) || 0,
            });

            Alert.alert('Éxito', 'Movimiento registrado correctamente');
            setShowForm(false);
            setForm({
                nombre_insumo: '',
                tipo_insumo: '',
                unidad: '',
                cantidad: '',
                movimiento: 'Entrada',
                costo_unitario: '',
            });
            loadData();
        } catch (error) {
            Alert.alert('Error', 'No se pudo registrar el movimiento');
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#2e7d32" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.toggleButton}
                onPress={() => setShowForm(!showForm)}
            >
                <Text style={styles.toggleButtonText}>
                    {showForm ? '❌ Cancelar' : '➕ Registrar Movimiento'}
                </Text>
            </TouchableOpacity>

            {showForm && (
                <ScrollView style={styles.formContainer}>
                    <Text style={styles.formTitle}>Movimiento de Insumo</Text>

                    <Text style={styles.label}>Nombre del Insumo *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Fertilizante NPK"
                        value={form.nombre_insumo}
                        onChangeText={(text) => setForm({ ...form, nombre_insumo: text })}
                    />

                    <Text style={styles.label}>Tipo *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Fertilizante, Semilla"
                        value={form.tipo_insumo}
                        onChangeText={(text) => setForm({ ...form, tipo_insumo: text })}
                    />

                    <Text style={styles.label}>Unidad</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: kg, litros, bolsas"
                        value={form.unidad}
                        onChangeText={(text) => setForm({ ...form, unidad: text })}
                    />

                    <Text style={styles.label}>Cantidad *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0"
                        keyboardType="numeric"
                        value={form.cantidad}
                        onChangeText={(text) => setForm({ ...form, cantidad: text })}
                    />

                    <Text style={styles.label}>Tipo de Movimiento</Text>
                    <View style={styles.radioGroup}>
                        <TouchableOpacity
                            style={[
                                styles.radioButton,
                                form.movimiento === 'Entrada' && styles.radioButtonActive,
                            ]}
                            onPress={() => setForm({ ...form, movimiento: 'Entrada' })}
                        >
                            <Text
                                style={[
                                    styles.radioText,
                                    form.movimiento === 'Entrada' && styles.radioTextActive,
                                ]}
                            >
                                Entrada
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.radioButton,
                                form.movimiento === 'Salida' && styles.radioButtonActive,
                            ]}
                            onPress={() => setForm({ ...form, movimiento: 'Salida' })}
                        >
                            <Text
                                style={[
                                    styles.radioText,
                                    form.movimiento === 'Salida' && styles.radioTextActive,
                                ]}
                            >
                                Salida
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>Costo Unitario</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={form.costo_unitario}
                        onChangeText={(text) => setForm({ ...form, costo_unitario: text })}
                    />

                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                        <Text style={styles.submitButtonText}>Registrar Movimiento</Text>
                    </TouchableOpacity>
                </ScrollView>
            )}

            <ScrollView
                style={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <Text style={styles.listTitle}>Stock Actual</Text>

                {stock.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>🧪</Text>
                        <Text style={styles.emptyText}>No hay insumos en stock</Text>
                    </View>
                ) : (
                    stock.map((item) => (
                        <View key={item.id} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>{item.nombre_insumo}</Text>
                                {item.stock_actual < 10 && (
                                    <View style={styles.badgeDanger}>
                                        <Text style={styles.badgeText}>⚠️ Bajo</Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.cardBody}>
                                <Text style={styles.stockText}>
                                    Stock: {item.stock_actual} {item.unidad}
                                </Text>
                                <Text style={styles.priceText}>
                                    Costo: S/. {item.costo_unitario}
                                </Text>
                            </View>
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
    toggleButton: {
        backgroundColor: '#2e7d32',
        padding: 16,
        margin: 16,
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
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 12,
        maxHeight: 500,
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
        alignItems: 'center',
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    badgeDanger: {
        backgroundColor: '#ffebee',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeText: {
        color: '#c62828',
        fontSize: 12,
        fontWeight: 'bold',
    },
    cardBody: {
        gap: 6,
    },
    stockText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2e7d32',
    },
    priceText: {
        fontSize: 14,
        color: '#666',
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
