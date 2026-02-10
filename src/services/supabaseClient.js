import { createClient } from '@supabase/supabase-js';
import { mockData, PARTIDOS, COLUMNAS_VOTOS_PARTIDO } from '../data/mockData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isSupabaseConfigured = !!(supabaseUrl && supabaseKey);

let supabase = null;
if (isSupabaseConfigured) {
    supabase = createClient(supabaseUrl, supabaseKey);
}

/**
 * Obtiene los resultados electorales aplicando filtros dinámicos.
 * Si Supabase no está configurado, usa datos mock.
 */
export async function fetchResultados(filters = {}) {
    if (!isSupabaseConfigured) {
        return filterMockData(filters);
    }

    try {
        let query = supabase
            .from('election_results_2022')
            .select('*');

        if (filters.departamento) {
            query = query.eq('departamento', filters.departamento);
        }
        if (filters.municipios && filters.municipios.length > 0) {
            query = query.in('municipio', filters.municipios);
        }
        if (filters.puesto) {
            query = query.eq('nombre_puesto', filters.puesto);
        }
        if (filters.zona) {
            query = query.eq('zona', filters.zona);
        }

        const { data, error } = await query;
        if (error) {
            console.error('Error en Supabase:', error);
            return filterMockData(filters);
        }
        return data;
    } catch (err) {
        console.error('Error de conexión a Supabase:', err);
        return filterMockData(filters);
    }
}

/**
 * Filtra los datos mock localmente (misma lógica que las queries de Supabase).
 */
function filterMockData(filters = {}) {
    let data = [...mockData];

    if (filters.departamento) {
        data = data.filter(r => r.departamento === filters.departamento);
    }
    if (filters.municipios && filters.municipios.length > 0) {
        data = data.filter(r => filters.municipios.includes(r.municipio));
    }
    if (filters.puesto) {
        data = data.filter(r => r.nombre_puesto === filters.puesto);
    }
    if (filters.zona) {
        data = data.filter(r => r.zona === filters.zona);
    }

    return data;
}

export { supabase, isSupabaseConfigured };
