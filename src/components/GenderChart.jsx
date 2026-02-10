import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#ec4899', '#3b82f6']; // Pink for Women, Blue for Men

export default function GenderChart({ data }) {
    const chartData = useMemo(() => {
        if (!data) return [];
        const mujeres = data.reduce((sum, row) => sum + (Number(row.mujeres) || 0), 0);
        const hombres = data.reduce((sum, row) => sum + (Number(row.hombres) || 0), 0);
        return [
            { name: 'Mujeres', value: mujeres },
            { name: 'Hombres', value: hombres },
        ];
    }, [data]);

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--color-primary)]">Distribución por Género</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Participación de Mujeres vs Hombres</p>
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
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(val) => val.toLocaleString('es-CO')}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            iconType="circle"
                            formatter={(value, entry) => <span className="text-xs text-gray-600 font-medium ml-1">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
