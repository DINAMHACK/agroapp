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

export default function PersonalScreen() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [tareas, setTareas] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        fecha: '',
        tarea: '',
        responsable: '',
        estado: 'Pendiente',
        prioridad: 'Media',
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const response = await API.get('/personal');
            setTareas(response.data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar las tareas');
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
        if (!form.fecha || !form.tarea || !form.responsable) {
            Alert.alert('Error', 'Por favor completa los campos obligatorios');
            return;
        }

        try {
            await API.post('/personal', form);

            Alert.alert('Éxito', 'Tarea asignada correctamente');
            setShowForm(false);
            setForm({
                fecha: '',
                tarea: '',
                responsable: '',
                estado: 'Pendiente',
                prioridad: 'Media',
            });
            loadData();
        } catch (error) {
            Alert.alert('Error', 'No se pudo asignar la tarea');
        }
    };

    const getEstadoBadge = (estado) => {
        switch (estado) {
            case 'Completado':
                return styles.badgeCompletado;
            case 'En Progreso':
                return styles.badgeEnProgreso;
            default:
                return styles.badgePendiente;
        }
    };

    const getPrioridadBadge = (prioridad) => {
        switch (prioridad) {
            case 'Alta':
                return styles.badgePrioridadAlta;
            case 'Baja':
                return styles.badgePrioridadBaja;
            default:
                return styles.badgePrioridadMedia;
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
                    {showForm ? '❌ Cancelar' : '➕ Asignar Tarea'}
                </Text>
            </TouchableOpacity>

            {showForm && (
                <ScrollView style={styles.formContainer}>
                    <Text style={styles.formTitle}>Nueva Tarea</Text>

                    <Text style={styles.label}>Fecha *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="YYYY-MM-DD"
                        value={form.fecha}
                        onChangeText={(text) => setForm({ ...form, fecha: text })}
                    />

                    <Text style={styles.label}>Tarea *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Descripción de la tarea"
                        value={form.tarea}
                        onChangeText={(text) => setForm({ ...form, tarea: text })}
                    />

                    <Text style={styles.label}>Responsable *</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Nombre del responsable"
                        value={form.responsable}
                        onChangeText={(text) => setForm({ ...form, responsable: text })}
                    />

                    <Text style={styles.label}>Estado</Text>
                    <View style={styles.pickerGroup}>
                        {['Pendiente', 'En Progreso', 'Completado'].map((estado) => (
                            <TouchableOpacity
                                key={estado}
                                style={[
                                    styles.pickerButton,
                                    form.estado === estado && styles.pickerButtonActive,
                                ]}
                                onPress={() => setForm({ ...form, estado })}
                            >
                                <Text
                                    style={[
                                        styles.pickerText,
                                        form.estado === estado && styles.pickerTextActive,
                                    ]}
                                >
                                    {estado}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.label}>Prioridad</Text>
                    <View style={styles.pickerGroup}>
                        {['Alta', 'Media', 'Baja'].map((prioridad) => (
                            <TouchableOpacity
                                key={prioridad}
                                style={[
                                    styles.pickerButton,
                                    form.prioridad === prioridad && styles.pickerButtonActive,
                                ]}
                                onPress={() => setForm({ ...form, prioridad })}
                            >
                                <Text
                                    style={[
                                        styles.pickerText,
                                        form.prioridad === prioridad && styles.pickerTextActive,
                                    ]}
                                >
                                    {prioridad}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                        <Text style={styles.submitButtonText}>Asignar Tarea</Text>
                    </TouchableOpacity>
                </ScrollView>
            )}

            <ScrollView
                style={styles.listContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <Text style={styles.listTitle}>Lista de Tareas</Text>

                {tareas.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>👥</Text>
                        <Text style={styles.emptyText}>No hay tareas asignadas</Text>
                    </View>
                ) : (
                    tareas.map((tarea) => (
                        <View key={tarea.id} style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>{tarea.tarea}</Text>
                                <Text style={styles.cardDate}>
                                    {tarea.fecha ? tarea.fecha.split('T')[0] : ''}
                                </Text>
                            </View>
                            <Text style={styles.cardResponsable}>👤 {tarea.responsable}</Text>
                            <View style={styles.badges}>
                                <View style={[styles.badge, getEstadoBadge(tarea.estado)]}>
                                    <Text style={styles.badgeText}>{tarea.estado}</Text>
                                </View>
                                <View style={[styles.badge, getPrioridadBadge(tarea.prioridad)]}>
                                    <Text style={styles.badgeText}>{tarea.prioridad}</Text>
                                </View>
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
    pickerGroup: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 4,
        flexWrap: 'wrap',
    },
    pickerButton: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    pickerButtonActive: {
        backgroundColor: '#2e7d32',
        borderColor: '#2e7d32',
    },
    pickerText: {
        fontSize: 14,
        color: '#666',
    },
    pickerTextActive: {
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
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
        marginRight: 8,
    },
    cardDate: {
        fontSize: 12,
        color: '#999',
    },
    cardResponsable: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    badges: {
        flexDirection: 'row',
        gap: 8,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#fff',
    },
    badgeCompletado: {
        backgroundColor: '#2e7d32',
    },
    badgeEnProgreso: {
        backgroundColor: '#f57c00',
    },
    badgePendiente: {
        backgroundColor: '#757575',
    },
    badgePrioridadAlta: {
        backgroundColor: '#d32f2f',
    },
    badgePrioridadMedia: {
        backgroundColor: '#1976d2',
    },
    badgePrioridadBaja: {
        backgroundColor: '#388e3c',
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
