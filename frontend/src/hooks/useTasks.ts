import { useState, useEffect, useCallback } from 'react';
import { api, Task } from '../services/api';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filterDate, setFilterDate] = useState<Date | null>(null);
    const [loading, setLoading] = useState(false);
    const [lastFetch, setLastFetch] = useState<Date | null>(null);

    const fetchTasks = useCallback(async () => {
        try {
            // after = filterDate si filtre actif, sinon lastFetch si simulate
            const after = filterDate
                ? filterDate.toISOString()
                : lastFetch
                    ? lastFetch.toISOString()
                    : undefined;

            const newTasks = await api.getTasks(after);

            if (newTasks.length > 0) {
                // Trier décroissant (plus récentes en haut)
                const sortedTasks = newTasks.sort(
                    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                );

                setTasks(prev => {
                    const existingIds = new Set(prev.map(t => t._id));
                    const filtered = sortedTasks.filter(t => !existingIds.has(t._id));
                    const combined = [...filtered, ...prev];
                    return combined.slice(0, 20); // garder max 20 tâches
                });

                // Mettre à jour lastFetch seulement si pas de filtre actif
                if (!filterDate) {
                    setLastFetch(new Date(sortedTasks[0].createdAt));
                }
            }
        } catch (error) {
            console.error('Fetch error:', error);
        }
    }, [filterDate, lastFetch]);

    const onConfirmDate = useCallback((date: Date) => {
        setFilterDate(date);
        setTasks([]); // reset liste pour appliquer le filtre
    }, []);

    const resetFilter = useCallback(() => {
        setFilterDate(null);
        setTasks([]);
        setLastFetch(null); // pour reprendre le polling normal
    }, []);

    const simulate = async () => {
        setLoading(true);
        try {
            await api.simulateTasks();
            // reset lastFetch pour récupérer les nouvelles tâches créées par simulate
            if (!filterDate) setLastFetch(null);
            console.log('Simulation lancée');
        } catch (error) {
            console.error('Simulation error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
        const interval = setInterval(fetchTasks, 5000);
        return () => clearInterval(interval);
    }, [fetchTasks]);

    return {
        tasks,
        loading,
        filterDate,
        onConfirmDate,
        resetFilter,
        simulate,
    };
};