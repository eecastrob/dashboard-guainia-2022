import { useState, useCallback, useEffect } from 'react';
import { fetchResultados } from '../services/supabaseClient';

const INITIAL_FILTERS = {
    departamento: 'GUAINIA',
    municipios: [],
    puesto: '',
    zona: '',
    partido: '',
    candidato: '',
};

export function useFilters() {
    const [filters, setFilters] = useState(INITIAL_FILTERS);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const result = await fetchResultados({
                departamento: filters.departamento,
                municipios: filters.municipios,
                puesto: filters.puesto,
                zona: filters.zona,
            });
            setData(result);
        } catch (err) {
            console.error('Error al cargar datos:', err);
        } finally {
            setLoading(false);
        }
    }, [filters.departamento, filters.municipios, filters.puesto, filters.zona]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const updateFilter = useCallback((key, value) => {
        setFilters(prev => {
            const updated = { ...prev, [key]: value };
            // Si se cambia el partido, resetear candidato
            if (key === 'partido') {
                updated.candidato = '';
            }
            // Si se cambia el municipio, resetear puesto
            if (key === 'municipios') {
                updated.puesto = '';
            }
            return updated;
        });
    }, []);

    const resetFilters = useCallback(() => {
        setFilters(INITIAL_FILTERS);
    }, []);

    return {
        filters,
        data,
        loading,
        updateFilter,
        resetFilters,
    };
}
