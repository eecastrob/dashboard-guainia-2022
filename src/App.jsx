import React, { useState, useMemo } from 'react';
import Header from './components/Layout/Header.jsx';
import FilterPanel from './components/FilterPanel.jsx';
import KPICards from './components/KPICards.jsx';
import MapView from './components/MapView.jsx';
import BarChartMunicipio from './components/BarChartMunicipio.jsx';
import BarChartPuesto from './components/BarChartPuesto.jsx';
import DonutChartPartido from './components/DonutChartPartido.jsx';
import DataTable from './components/DataTable.jsx';
import GenderChart from './components/GenderChart.jsx';
import ZoneChart from './components/ZoneChart.jsx';
import CandidateRanking from './components/CandidateRanking.jsx';
import { useFilters } from './hooks/useFilters.js';
import { calcularKPIs } from './utils/calculations.js';
import { isSupabaseConfigured } from './services/supabaseClient.js';

export default function App() {
    const { filters, data, loading, updateFilter, resetFilters } = useFilters();
    const [showFilters, setShowFilters] = useState(false);

    const kpis = useMemo(
        () => calcularKPIs(data, filters.partido, filters.candidato),
        [data, filters.partido, filters.candidato]
    );

    return (
        <div className="min-h-screen bg-[var(--color-surface)]">
            <Header onToggleFilters={() => setShowFilters(v => !v)} showFilters={showFilters} />

            <div className="flex max-w-screen-2xl mx-auto">
                {/* Sidebar - Filtros */}
                <aside
                    className={`
            fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-gray-100 shadow-lg transform transition-transform duration-300
            lg:relative lg:translate-x-0 lg:shadow-none lg:z-auto lg:mt-0
            ${showFilters ? 'translate-x-0' : '-translate-x-full'}
            top-[57px] lg:top-0
          `}
                >
                    <FilterPanel
                        filters={filters}
                        updateFilter={updateFilter}
                        resetFilters={resetFilters}
                        data={data}
                    />
                </aside>

                {/* Overlay en móvil */}
                {showFilters && (
                    <div
                        className="fixed inset-0 bg-black/30 z-30 lg:hidden"
                        onClick={() => setShowFilters(false)}
                    />
                )}

                {/* Contenido principal */}
                <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-5">
                    {/* Banner de datos mock */}
                    {!isSupabaseConfigured && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex items-start gap-3">
                            <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-blue-800">Modo demostración</p>
                                <p className="text-xs text-blue-600 mt-0.5">
                                    Se están usando datos de ejemplo. Configure las variables <code className="bg-blue-100 px-1 rounded">VITE_SUPABASE_URL</code> y <code className="bg-blue-100 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> para conectar a su base de datos real.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Loading */}
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="flex items-center gap-3 text-gray-500">
                                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                <span className="text-sm">Cargando datos...</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* KPIs */}
                            <KPICards kpis={kpis} />

                            {/* Mapa */}
                            <MapView data={data} partido={filters.partido} candidato={filters.candidato} />

                            {/* Gráficos */}
                            {/* Gráficos Principales */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                                <div className="lg:col-span-2 xl:col-span-2">
                                    <BarChartMunicipio data={data} partido={filters.partido} candidato={filters.candidato} />
                                </div>
                                <div className="lg:col-span-1 xl:col-span-1">
                                    <CandidateRanking data={data} />
                                </div>
                            </div>

                            {/* Gráficos Secundarios */}
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                                <div className="xl:col-span-2">
                                    <BarChartPuesto data={data} partido={filters.partido} candidato={filters.candidato} />
                                </div>
                                <GenderChart data={data} />
                                <ZoneChart data={data} />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                                <div className="lg:col-span-1">
                                    <DonutChartPartido data={data} />
                                </div>
                                <div className="lg:col-span-2">
                                    {/* Placeholder for potential future charts or just filling space */}
                                </div>
                            </div>

                            {/* Tabla */}
                            <DataTable data={data} partido={filters.partido} candidato={filters.candidato} />
                        </>
                    )}

                    {/* Footer */}
                    <footer className="text-center py-4 border-t border-gray-100 mt-8">
                        <p className="text-xs text-[var(--color-text-muted)]">
                            Dashboard Elecciones Guainía 2022 · Datos del CNE Colombia · Desarrollado con React + Recharts + Leaflet
                        </p>
                    </footer>
                </main>
            </div>
        </div>
    );
}
