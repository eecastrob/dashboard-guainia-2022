import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { topPuestosPorVotos } from '../utils/calculations';
import { PARTIDOS } from '../data/mockData';

export default function BarChartPuesto({ data, partido, candidato }) {
    const chartData = useMemo(
        () => topPuestosPorVotos(data, partido, candidato, 8),
        [data, partido, candidato]
    );

    const barColor = partido && PARTIDOS[partido] ? PARTIDOS[partido].color : '#8b5cf6';

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--color-primary)]">Top Puestos de Votación</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Puestos con mayor cantidad de votos</p>
            </div>

            <div style={{ height: '280px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{ top: 0, right: 20, left: 0, bottom: 60 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis
                            dataKey="nombre_puesto"
                            tick={{ fontSize: 9, fill: '#64748b', angle: -35, textAnchor: 'end' }}
                            axisLine={false}
                            tickLine={false}
                            interval={0}
                            height={80}
                        />
                        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip
                            formatter={(val) => [val.toLocaleString('es-CO'), 'Votos']}
                            labelFormatter={(label) => label}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                            cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="votos" radius={[6, 6, 0, 0]} maxBarSize={40}>
                            {chartData.map((entry, index) => (
                                <Cell key={entry.nombre_puesto} fill={barColor} opacity={0.7 + (0.3 * (1 - index / chartData.length))} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
