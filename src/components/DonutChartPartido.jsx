import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { distribucionPorPartido } from '../utils/calculations';

export default function DonutChartPartido({ data }) {
    const chartData = useMemo(() => distribucionPorPartido(data), [data]);

    const total = chartData.reduce((s, d) => s + d.votos, 0);

    const renderLabel = ({ cx, cy }) => {
        return (
            <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                <tspan x={cx} y={cy - 8} fontSize="20" fontWeight="bold" fill="#1e293b">
                    {total.toLocaleString('es-CO')}
                </tspan>
                <tspan x={cx} y={cy + 12} fontSize="11" fill="#94a3b8">
                    votos totales
                </tspan>
            </text>
        );
    };

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--color-primary)]">Distribución por Partido</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Proporción de votos válidos por partido</p>
            </div>

            <div style={{ height: '280px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={95}
                            paddingAngle={4}
                            dataKey="votos"
                            nameKey="nombre"
                            strokeWidth={0}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={entry.nombre} fill={entry.color} />
                            ))}
                        </Pie>
                        {renderLabel({ cx: '50%', cy: '50%' })}
                        <Tooltip
                            formatter={(val, name) => [val.toLocaleString('es-CO') + ' votos', name]}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => <span style={{ color: '#64748b', fontSize: '12px' }}>{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
