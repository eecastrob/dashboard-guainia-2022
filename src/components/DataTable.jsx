import React, { useState, useMemo } from 'react';
import { PARTIDOS, COLUMNAS_VOTOS_PARTIDO } from '../data/mockData';
import { formatNumber } from '../utils/calculations';

const ROWS_PER_PAGE = 10;

export default function DataTable({ data, partido, candidato }) {
    const [search, setSearch] = useState('');
    const [sortKey, setSortKey] = useState('municipio');
    const [sortDir, setSortDir] = useState('asc');
    const [page, setPage] = useState(0);

    // Columnas dinámicas de candidatos
    const candidatoColumns = useMemo(() => {
        if (candidato && partido && PARTIDOS[partido]) {
            return [{
                key: candidato,
                label: PARTIDOS[partido].candidatosNombres[candidato],
            }];
        }
        if (partido && PARTIDOS[partido]) {
            return Object.entries(PARTIDOS[partido].candidatosNombres).map(([key, nombre]) => ({
                key,
                label: nombre,
            }));
        }
        return [];
    }, [partido, candidato]);

    // Filtro de búsqueda
    const filtered = useMemo(() => {
        if (!search) return data;
        const q = search.toLowerCase();
        return data.filter(r =>
            r.municipio.toLowerCase().includes(q) ||
            r.nombre_puesto.toLowerCase().includes(q)
        );
    }, [data, search]);

    // Ordenar
    const sorted = useMemo(() => {
        return [...filtered].sort((a, b) => {
            const aVal = a[sortKey];
            const bVal = b[sortKey];
            if (typeof aVal === 'string') {
                return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            }
            return sortDir === 'asc' ? (aVal || 0) - (bVal || 0) : (bVal || 0) - (aVal || 0);
        });
    }, [filtered, sortKey, sortDir]);

    // Paginar
    const totalPages = Math.ceil(sorted.length / ROWS_PER_PAGE);
    const paged = sorted.slice(page * ROWS_PER_PAGE, (page + 1) * ROWS_PER_PAGE);

    const handleSort = (key) => {
        if (sortKey === key) {
            setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDir('asc');
        }
        setPage(0);
    };

    const SortIcon = ({ colKey }) => (
        <span className="ml-1 text-gray-400 text-xs">
            {sortKey === colKey ? (sortDir === 'asc' ? '▲' : '▼') : '↕'}
        </span>
    );

    const baseColumns = [
        { key: 'municipio', label: 'Municipio' },
        { key: 'nombre_puesto', label: 'Puesto' },
        { key: 'mesas', label: 'Mesas' },
        { key: 'total_potencial', label: 'Potencial' },
    ];

    const extraColumns = [
        { key: 'votos_en_blanco', label: 'Blancos' },
        { key: 'nulos', label: 'Nulos' },
        { key: 'no_marcados', label: 'No marcados' },
    ];

    const allColumns = [...baseColumns, ...candidatoColumns, ...extraColumns];

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <h3 className="text-sm font-semibold text-[var(--color-primary)]">Detalle por Puesto</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">{filtered.length} registros</p>
                </div>
                <div className="relative">
                    <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Buscar municipio o puesto..."
                        value={search}
                        onChange={e => { setSearch(e.target.value); setPage(0); }}
                        className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg w-full sm:w-64 focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] outline-none transition"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50/80">
                            {allColumns.map(col => (
                                <th
                                    key={col.key}
                                    onClick={() => handleSort(col.key)}
                                    className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors whitespace-nowrap select-none"
                                >
                                    {col.label}<SortIcon colKey={col.key} />
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {paged.map(row => (
                            <tr key={row.id} className="hover:bg-blue-50/30 transition-colors">
                                {allColumns.map(col => (
                                    <td key={col.key} className="px-3 py-2.5 whitespace-nowrap text-gray-700">
                                        {typeof row[col.key] === 'number' ? formatNumber(row[col.key]) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {paged.length === 0 && (
                            <tr>
                                <td colSpan={allColumns.length} className="px-4 py-8 text-center text-gray-400">
                                    No se encontraron resultados
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
                    <p className="text-xs text-gray-500">
                        Página {page + 1} de {totalPages}
                    </p>
                    <div className="flex gap-1">
                        <button
                            disabled={page === 0}
                            onClick={() => setPage(p => p - 1)}
                            className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                            Anterior
                        </button>
                        <button
                            disabled={page >= totalPages - 1}
                            onClick={() => setPage(p => p + 1)}
                            className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                            Siguiente
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
