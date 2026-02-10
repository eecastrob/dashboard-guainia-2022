import React, { useMemo } from 'react';
import { PARTIDOS, getMunicipios, getPuestosByMunicipio, getZonas } from '../data/mockData';

export default function FilterPanel({ filters, updateFilter, resetFilters, data }) {
    const municipios = useMemo(() => getMunicipios(undefined), []);
    const zonas = useMemo(() => getZonas(undefined), []);
    const puestos = useMemo(() => {
        if (filters.municipios.length === 1) {
            return getPuestosByMunicipio(filters.municipios[0]);
        }
        return [];
    }, [filters.municipios]);

    const candidatos = useMemo(() => {
        if (filters.partido && PARTIDOS[filters.partido]) {
            return PARTIDOS[filters.partido].candidatosNombres;
        }
        return {};
    }, [filters.partido]);

    return (
        <div className="h-full overflow-y-auto pb-6">
            <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-1">
                    <h2 className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wider">Filtros</h2>
                    <button
                        onClick={resetFilters}
                        className="text-xs text-[var(--color-accent-blue)] hover:underline font-medium"
                    >
                        Restablecer
                    </button>
                </div>
                <p className="text-xs text-[var(--color-text-muted)]">
                    Seleccione filtros para actualizar el dashboard
                </p>
            </div>

            <div className="p-4 space-y-5">
                {/* Municipio */}
                <FilterGroup label="Municipio">
                    <div className="space-y-1 max-h-40 overflow-y-auto">
                        {municipios.map(m => (
                            <label key={m} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={filters.municipios.includes(m)}
                                    onChange={() => {
                                        const next = filters.municipios.includes(m)
                                            ? filters.municipios.filter(x => x !== m)
                                            : [...filters.municipios, m];
                                        updateFilter('municipios', next);
                                    }}
                                    className="w-3.5 h-3.5 rounded border-gray-300 text-[var(--color-accent-blue)] focus:ring-[var(--color-accent-blue)]"
                                />
                                <span className="text-sm text-gray-700 group-hover:text-[var(--color-primary)] transition-colors">{m}</span>
                            </label>
                        ))}
                    </div>
                </FilterGroup>

                {/* Zona */}
                <FilterGroup label="Zona">
                    <select
                        value={filters.zona}
                        onChange={e => updateFilter('zona', e.target.value)}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] outline-none transition"
                    >
                        <option value="">Todas las zonas</option>
                        {zonas.map(z => (
                            <option key={z} value={z}>{z}</option>
                        ))}
                    </select>
                </FilterGroup>

                {/* Puesto de votación */}
                {puestos.length > 0 && (
                    <FilterGroup label="Puesto de votación">
                        <select
                            value={filters.puesto}
                            onChange={e => updateFilter('puesto', e.target.value)}
                            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] outline-none transition"
                        >
                            <option value="">Todos los puestos</option>
                            {puestos.map(p => (
                                <option key={p} value={p}>{p}</option>
                            ))}
                        </select>
                    </FilterGroup>
                )}

                {/* Divider */}
                <div className="border-t border-gray-100 pt-2">
                    <p className="text-xs text-[var(--color-text-muted)] mb-3 italic">
                        Seleccione un partido y candidato para visualizar concentración de votos
                    </p>
                </div>

                {/* Partido */}
                <FilterGroup label="Partido Político">
                    <select
                        value={filters.partido}
                        onChange={e => updateFilter('partido', e.target.value)}
                        className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] outline-none transition"
                    >
                        <option value="">Todos los partidos</option>
                        {Object.entries(PARTIDOS).map(([key, p]) => (
                            <option key={key} value={key}>{p.nombre}</option>
                        ))}
                    </select>
                </FilterGroup>

                {/* Candidato */}
                {Object.keys(candidatos).length > 0 && (
                    <FilterGroup label="Candidato">
                        <select
                            value={filters.candidato}
                            onChange={e => updateFilter('candidato', e.target.value)}
                            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] outline-none transition"
                        >
                            <option value="">Todos los candidatos</option>
                            {Object.entries(candidatos).map(([key, nombre]) => (
                                <option key={key} value={key}>{nombre}</option>
                            ))}
                        </select>
                    </FilterGroup>
                )}
            </div>
        </div>
    );
}

function FilterGroup({ label, children }) {
    return (
        <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                {label}
            </label>
            {children}
        </div>
    );
}
