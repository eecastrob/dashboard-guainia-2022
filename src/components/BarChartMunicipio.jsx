import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { agruparPorMunicipio } from '../utils/calculations';
import { PARTIDOS } from '../data/mockData';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#6366f1'];

export default function BarChartMunicipio({ data, partido, candidato }) {
    const chartData = useMemo(
        () => agruparPorMunicipio(data, partido, candidato),
        [data, partido, candidato]
    );

    const barColor = partido && PARTIDOS[partido] ? PARTIDOS[partido].color : '#3b82f6';
    const label = candidato && partido && PARTIDOS[partido]
        ? PARTIDOS[partido].candidatosNombres[candidato]
        : partido && PARTIDOS[partido]
            ? PARTIDOS[partido].nombre
            : 'Seleccione un partido';

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--color-primary)]">Votos por Municipio</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{label}</p>
            </div>

            <div style={{ height: '280px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis
                            type="category"
                            dataKey="municipio"
                            width={130}
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            formatter={(val) => [val.toLocaleString('es-CO'), 'Votos']}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                            cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="votos" radius={[0, 6, 6, 0]} maxBarSize={28}>
                            {chartData.map((entry, index) => (
                                <Cell key={entry.municipio} fill={partido ? barColor : COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
