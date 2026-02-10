/**
 * Funciones de cálculo para el dashboard electoral.
 */

import { PARTIDOS, COLUMNAS_VOTOS_PARTIDO } from '../data/mockData';

/**
 * Calcula los KPIs principales a partir de los datos filtrados.
 */
export function calcularKPIs(data, partidoFiltro, candidatoFiltro) {
    if (!data || data.length === 0) {
        return {
            totalPotencial: 0,
            votosCandidato: 0,
            votosEnBlanco: 0,
            nulos: 0,
            noMarcados: 0,
            participacion: 0,
            abstencion: 0,
            totalMesas: 0,
            totalMujeres: 0,
            totalHombres: 0,
            totalPuestos: 0,
            totalVotosValidos: 0,
            totalVotosUrna: 0
        };
    }

    let totalPotencial = 0;
    let votosCandidato = 0;
    let votosEnBlanco = 0;
    let nulos = 0;
    let noMarcados = 0;
    let totalMujeres = 0;
    let totalHombres = 0;
    let totalMesas = 0;

    data.forEach(r => {
        totalPotencial += (Number(r.total_potencial) || 0);
        votosEnBlanco += (Number(r.votos_en_blanco) || 0);
        nulos += (Number(r.nulos) || 0);
        noMarcados += (Number(r.no_marcados) || 0);
        totalMujeres += (Number(r.mujeres) || 0);
        totalHombres += (Number(r.hombres) || 0);
        totalMesas += (Number(r.mesas) || 0);

        if (candidatoFiltro) {
            votosCandidato += (Number(r[candidatoFiltro]) || 0);
        } else if (partidoFiltro) {
            const col = COLUMNAS_VOTOS_PARTIDO[partidoFiltro];
            if (col) votosCandidato += (Number(r[col]) || 0);
        }
    });

    // Total votos válidos (suma de todos los partidos)
    const totalVotosValidos = data.reduce((s, r) => {
        return s
            + (Number(r.votos_partido_cr) || 0)
            + (Number(r.votos_partido_u) || 0)
            + (Number(r.votos_partido_liberal) || 0);
    }, 0);

    // Participación = (votos válidos + blancos + nulos + no marcados) / total potencial * 100
    // Note: Usually participation includes all cards deposited in the ballot box
    const totalVotosUrna = totalVotosValidos + votosEnBlanco + nulos + noMarcados;
    const participacion = totalPotencial > 0 ? (totalVotosUrna / totalPotencial) * 100 : 0;
    const abstencion = 100 - participacion;

    return {
        totalPotencial,
        votosCandidato,
        votosEnBlanco,
        nulos,
        noMarcados,
        participacion,
        abstencion,
        totalMesas,
        totalMujeres,
        totalHombres,
        totalPuestos: data.length,
        totalVotosValidos,
        totalVotosUrna
    };
}

/**
 * Agrupa datos por municipio para gráficos.
 */
export function agruparPorMunicipio(data, partidoKey, candidatoKey) {
    const agrupado = {};

    data.forEach(r => {
        if (!agrupado[r.municipio]) {
            agrupado[r.municipio] = { municipio: r.municipio, votos: 0, potencial: 0 };
        }
        if (candidatoKey) {
            agrupado[r.municipio].votos += (Number(r[candidatoKey]) || 0);
        } else if (partidoKey && COLUMNAS_VOTOS_PARTIDO[partidoKey]) {
            agrupado[r.municipio].votos += (Number(r[COLUMNAS_VOTOS_PARTIDO[partidoKey]]) || 0);
        }
        agrupado[r.municipio].potencial += (Number(r.total_potencial) || 0);
    });

    return Object.values(agrupado).sort((a, b) => b.votos - a.votos);
}

/**
 * Obtiene los top N puestos con más votos.
 */
export function topPuestosPorVotos(data, partidoKey, candidatoKey, topN = 10) {
    return data
        .map(r => {
            let votos = 0;
            if (candidatoKey) {
                votos = Number(r[candidatoKey]) || 0;
            } else if (partidoKey && COLUMNAS_VOTOS_PARTIDO[partidoKey]) {
                votos = Number(r[COLUMNAS_VOTOS_PARTIDO[partidoKey]]) || 0;
            }
            return { nombre_puesto: r.nombre_puesto, municipio: r.municipio, votos };
        })
        .sort((a, b) => b.votos - a.votos)
        .slice(0, topN);
}

/**
 * Distribución de votos por partido (para donut chart).
 */
export function distribucionPorPartido(data) {
    const dist = {};
    Object.entries(PARTIDOS).forEach(([key, partido]) => {
        const colVotos = COLUMNAS_VOTOS_PARTIDO[key];
        const totalVotos = data.reduce((s, r) => s + (Number(r[colVotos]) || 0), 0);
        dist[key] = { nombre: partido.nombre, votos: totalVotos, color: partido.color };
    });
    return Object.values(dist);
}

/**
 * Formatea un número con separadores de miles.
 */
export function formatNumber(n) {
    if (typeof n !== 'number') return '0';
    return n.toLocaleString('es-CO');
}
