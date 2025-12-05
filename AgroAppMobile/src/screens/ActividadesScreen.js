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

export default function ActividadesScreen() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [actividades, setActividades] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        fecha: '',
        lote: '',
        cultivo: '',
        actividad: '',
        responsable: '',
        horas_trabajadas: '',
        costo_estimado: '',
        observaciones: '',
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const response = await API.get('/activities');
            setActividades(response.data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar las actividades');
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
        if (!form.fecha || !form.lote || !form.cultivo || !form.actividad) {
            Alert.alert('Error', 'Por favor completa los campos obligatorios');
            return;
        }

        try {
            await API.post('/activities', {
                ...form,
                horas_trabajadas: parseFloat(form.horas_trabajadas) || 0,
                costo_estimado: parseFloat(form.costo_estimado) || 0,
                insumos_usados: [],
            });

            Alert.alert('Éxito', 'Actividad registrada correctamente');
            setShowForm(false);
            setForm({
                fecha: '',
                lote: '',
                cultivo: '',
                actividad: '',
                responsable: '',
                horas_trabajadas: '',
                costo_estimado: '',
                observaciones: '',
            });
            loadData();
        } catch (error) {
            Alert.alert('Error', 'No se pudo registrar la actividad');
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
            {/* Botón para mostrar/ocultar formulario */}
            <TouchableOpacity
                style={styles.toggleButton}
                onPress={() => setShowForm(!showForm)}
            >
                <Text style={styles.toggleButtonText}>
                    {showForm ? '❌ Cancelar' : '➕ Nueva Actividad'}
                </Text>
            </TouchableOpacity>

            {/* Formulario */}
            {showForm && (
                <ScrollView style={styles.formContainer}>
                    <Text style={styles.formTitle}>Registrar Actividad</Text>

                    <Text style={styles.label}>Fecha *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="YYYY-MM-DD"
                        value={form.fecha}
                        onChangeText={(text) => setForm({ ...form, fecha: text })}
                    />

                    <Text style={styles.label}>Lote *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Lote A"
                        value={form.lote}
                        onChangeText={(text) => setForm({ ...form, lote: text })}
                    />

                    <Text style={styles.label}>Cultivo *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Maíz"
                        value={form.cultivo}
                        onChangeText={(text) => setForm({ ...form, cultivo: text })}
                    />

                    <Text style={styles.label}>Actividad *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ej: Siembra"
                        value={form.actividad}
                        onChangeText={(text) => setForm({ ...form, actividad: text })}
                    />

                    <Text style={styles.label}>Responsable</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nombre del responsable"
                        value={form.responsable}
                        onChangeText={(text) => setForm({ ...form, responsable: text })}
                    />

                    <Text style={styles.label}>Horas Trabajadas</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0"
                        keyboardType="numeric"
                        value={form.horas_trabajadas}
                        onChangeText={(text) => setForm({ ...form, horas_trabajadas: text })}
                    />

                    <Text style={styles.label}>Costo Estimado</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={form.costo_estimado}
                        onChangeText={(text) => setForm({ ...form, costo_estimado: text })}
                    />

                    <Text style={styles.label}>Observaciones</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Notas adicionales"
                        multiline
                        numberOfLines={3}
                        value={form.observaciones}
                        onChangeText={(text) => setForm({ ...form, observaciones: text })}
                    />

                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                        <Text style={styles.submitButtonText}>Registrar Actividad</Text>
                    </TouchableOpacity>
                </ScrollView>
            )}

            {/* Lista de actividades */}
            <ScrollView
                style={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <Text style={styles.listTitle}>Historial de Actividades</Text>

                {actividades.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>📋</Text>
                        <Text style={styles.emptyText}>No hay actividades registradas</Text>
                    </View>
                ) : (
                    actividades.map((act) => (
                        <View key={act.id} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>{act.actividad}</Text>
                                <Text style={styles.cardDate}>
                                    {act.fecha ? act.fecha.split('T')[0] : ''}
                                </Text>
                            </View>
                            <View style={styles.cardBody}>
                                <Text style={styles.cardDetail}>🌾 {act.cultivo}</Text>
                                <Text style={styles.cardDetail}>📍 {act.lote}</Text>
                                {act.responsable && (
                                    <Text style={styles.cardDetail}>👤 {act.responsable}</Text>
                                )}
                                <Text style={styles.cardDetail}>
                                    ⏱️ {act.horas_trabajadas || 0} hrs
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
    textArea: {
        height: 80,
        textAlignVertical: 'top',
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
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e7d32',
        flex: 1,
    },
    cardDate: {
        fontSize: 12,
        color: '#999',
    },
    cardBody: {
        gap: 6,
    },
    cardDetail: {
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
