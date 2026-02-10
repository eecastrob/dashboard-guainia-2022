import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PARTIDOS } from '../data/mockData';

export default function CandidateRanking({ data }) {
    const chartData = useMemo(() => {
        const candidates = [];

        // Iterate through all parties and their candidates
        Object.values(PARTIDOS).forEach(partido => {
            Object.entries(partido.candidatosNombres).forEach(([key, nombre]) => {
                const totalVotos = data.reduce((sum, row) => sum + (Number(row[key]) || 0), 0);
                candidates.push({
                    name: nombre,
                    votos: totalVotos,
                    color: partido.color
                });
            });
        });

        // Sort descending
        return candidates.sort((a, b) => b.votos - a.votos);
    }, [data]);

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:col-span-2 lg:col-span-1 xl:col-span-1">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--color-primary)]">Ranking de Candidatos</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Total de votos por candidato</p>
            </div>

            <div style={{ height: '500px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <YAxis
                            type="category"
                            dataKey="name"
                            width={110}
                            tick={{ fontSize: 10, fill: '#475569' }}
                            axisLine={false}
                            tickLine={false}
                            interval={0}
                        />
                        <Tooltip
                            formatter={(val) => val.toLocaleString('es-CO')}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                            cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="votos" radius={[0, 4, 4, 0]} barSize={20}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
