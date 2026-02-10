import React, { useMemo, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { PARTIDOS, COLUMNAS_VOTOS_PARTIDO } from '../data/mockData';
import { formatNumber } from '../utils/calculations';

// Centro del departamento del Guainía
const GUAINIA_CENTER = [3.0, -68.5];
const GUAINIA_ZOOM = 6;

function ResetButton() {
    const map = useMap();
    return (
        <button
            onClick={() => map.setView(GUAINIA_CENTER, GUAINIA_ZOOM)}
            className="absolute top-3 right-3 z-[1000] bg-white shadow-lg rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200 flex items-center gap-1.5"
            title="Centrar en Guainía"
        >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Centrar mapa
        </button>
    );
}

export default function MapView({ data, partido, candidato }) {
    const getMarkerColor = (row) => {
        if (partido && PARTIDOS[partido]) {
            return PARTIDOS[partido].color;
        }
        // Color por municipio (hash simple)
        const municipios = ['INÍRIDA', 'BARRANCO MINAS', 'MAPIRIPANA', 'SAN FELIPE', 'PUERTO COLOMBIA', 'LA GUADALUPE', 'CACAHUAL', 'PANA PANA', 'MORICHAL'];
        const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#6366f1'];
        const idx = municipios.indexOf(row.municipio);
        return idx >= 0 ? colors[idx] : '#6b7280';
    };

    const getMarkerRadius = (row) => {
        if (candidato) {
            const votos = row[candidato] || 0;
            return Math.max(6, Math.min(18, 6 + (votos / 50)));
        }
        if (partido && COLUMNAS_VOTOS_PARTIDO[partido]) {
            const votos = row[COLUMNAS_VOTOS_PARTIDO[partido]] || 0;
            return Math.max(6, Math.min(18, 6 + (votos / 80)));
        }
        return Math.max(6, Math.min(16, 6 + (row.total_potencial / 600)));
    };

    const getVotosTexto = (row) => {
        if (candidato && partido && PARTIDOS[partido]) {
            const nombre = PARTIDOS[partido].candidatosNombres[candidato] || candidato;
            const votos = row[candidato] || 0;
            const totalPartido = row[COLUMNAS_VOTOS_PARTIDO[partido]] || 1;
            const pct = ((votos / totalPartido) * 100).toFixed(1);
            return { nombre, votos, pct };
        }
        if (partido && COLUMNAS_VOTOS_PARTIDO[partido]) {
            const votos = row[COLUMNAS_VOTOS_PARTIDO[partido]] || 0;
            return { nombre: PARTIDOS[partido].nombre, votos, pct: null };
        }
        return null;
    };

    const validData = data.filter(r => r.lat && r.long);

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden relative">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-[var(--color-primary)]">Mapa de Puestos de Votación</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">{validData.length} puestos georreferenciados</p>
                </div>
            </div>

            <div className="relative" style={{ height: '420px' }}>
                <MapContainer
                    center={GUAINIA_CENTER}
                    zoom={GUAINIA_ZOOM}
                    className="w-full h-full"
                    scrollWheelZoom={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <ResetButton />

                    {validData.map(row => {
                        const votosInfo = getVotosTexto(row);
                        return (
                            <CircleMarker
                                key={row.id}
                                center={[row.lat, row.long]}
                                radius={getMarkerRadius(row)}
                                pathOptions={{
                                    color: getMarkerColor(row),
                                    fillColor: getMarkerColor(row),
                                    fillOpacity: 0.7,
                                    weight: 2,
                                    opacity: 0.9,
                                }}
                            >
                                <Popup>
                                    <div style={{ minWidth: '200px' }}>
                                        <h3>{row.nombre_puesto}</h3>
                                        <div className="popup-row">
                                            <span className="popup-label">Municipio</span>
                                            <span className="popup-value">{row.municipio}</span>
                                        </div>
                                        <div className="popup-row">
                                            <span className="popup-label">Mesas</span>
                                            <span className="popup-value">{row.mesas}</span>
                                        </div>
                                        <div className="popup-row">
                                            <span className="popup-label">Potencial</span>
                                            <span className="popup-value">{formatNumber(row.total_potencial)}</span>
                                        </div>
                                        <div className="popup-row">
                                            <span className="popup-label">Mujeres / Hombres</span>
                                            <span className="popup-value">{formatNumber(row.mujeres)} / {formatNumber(row.hombres)}</span>
                                        </div>
                                        {votosInfo && (
                                            <>
                                                <div className="popup-row" style={{ marginTop: '6px', borderTop: '2px solid #e2e8f0', paddingTop: '4px' }}>
                                                    <span className="popup-label">{votosInfo.nombre}</span>
                                                    <span className="popup-value" style={{ color: getMarkerColor(row) }}>
                                                        {formatNumber(votosInfo.votos)}
                                                        {votosInfo.pct && ` (${votosInfo.pct}%)`}
                                                    </span>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </Popup>
                            </CircleMarker>
                        );
                    })}
                </MapContainer>
            </div>
        </div>
    );
}
