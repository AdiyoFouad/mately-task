import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Modal,
    Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTasks } from './hooks/useTasks';
import TaskList from './components/TaskList';

export default function App() {
    const { tasks, loading, filterDate, onConfirmDate, resetFilter, simulate } = useTasks();
    const [showPicker, setShowPicker] = useState(false);

    const handleDateConfirm = (date: Date) => {
        onConfirmDate(date);
        setShowPicker(false);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>📱 Mately Task Sync</Text>

            <View style={styles.filterRow}>
                <TouchableOpacity
                    style={styles.dateButton}
                    onPress={() => setShowPicker(true)}
                >
                    <Text style={styles.dateButtonText}>
                        {filterDate
                            ? `Après ${filterDate.toLocaleString('fr-FR')}`
                            : 'Filtrer les tâches'}
                    </Text>
                </TouchableOpacity>

                {filterDate && (
                    <TouchableOpacity style={styles.resetButton} onPress={resetFilter}>
                        <Text style={{ color: 'white', fontWeight: '600' }}>Reset</Text>
                    </TouchableOpacity>
                )}
            </View>

            {showPicker && (
                <Modal transparent animationType="slide">
                    <View style={styles.modalContainer}>
                        <DateTimePicker
                            value={filterDate ?? new Date()}
                            mode="datetime"
                            display="spinner"
                            onChange={(event, selectedDate) => {
                                if (selectedDate) handleDateConfirm(selectedDate);
                            }}
                            style={styles.picker}
                        />
                        <TouchableOpacity style={styles.modalButton} onPress={() => setShowPicker(false)}>
                            <Text style={{ color: 'white', fontWeight: '600' }}>Annuler</Text>
                        </TouchableOpacity>
                    </View>
                </Modal>
            )}

            <TouchableOpacity style={styles.simulateButton} onPress={simulate} disabled={loading}>
                <Text style={styles.buttonText}>
                    {loading ? 'Simulation en cours...' : 'Simuler tâches'}
                </Text>
                {loading && <ActivityIndicator size="small" color="#fff" style={styles.spinner} />}
            </TouchableOpacity>

            <TaskList tasks={tasks} />

            <Text style={styles.footer}>
                Tâches: {tasks.length} | Sync: {new Date().toLocaleTimeString()}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5'
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#333'
    },
    filterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20
    },
    dateButton: {
        flex: 1,
        backgroundColor: '#6200EE',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center'
    },
    dateButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600'
    },
    resetButton: {
        marginLeft: 10,
        backgroundColor: '#FF3B30',
        padding: 16,
        borderRadius: 12
    },
    simulateButton: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
        flexDirection: 'row',
        justifyContent: 'center'
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600'
    },
    spinner: {
        marginLeft: 10
    },
    footer: {
        textAlign: 'center',
        fontSize: 14,
        color: '#666',
        marginTop: 10
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)'
    },
    picker: {
        backgroundColor: 'white',
        marginHorizontal: 20,
        borderRadius: 12
    },
    modalButton: {
        marginTop: 10,
        alignSelf: 'center',
        backgroundColor: '#007AFF',
        padding: 12,
        borderRadius: 12
    }
});