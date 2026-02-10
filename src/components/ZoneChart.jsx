import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#10b981', '#f59e0b']; // Emerald for Urban, Amber for Rural

export default function ZoneChart({ data }) {
    const chartData = useMemo(() => {
        const zones = {
            'URBANA': { name: 'Urbana', votos: 0, potencial: 0 },
            'RURAL': { name: 'Rural', votos: 0, potencial: 0 }
        };

        data.forEach(row => {
            const zona = row.zona ? String(row.zona).toUpperCase().trim() : 'DESCONOCIDA';

            // Normalize zona to match keys
            let key = null;
            if (zona === 'URBANA' || zona === 'CABECERA MUNICIPAL') key = 'URBANA';
            else if (zona === 'RURAL' || zona === 'CORREGIMIENTO DEPARTAMENTAL') key = 'RURAL';

            if (key && zones[key]) {
                const potencial = Number(row.total_potencial) || 0;
                zones[key].potencial += potencial;

                // Sum valid votes + blank + null + unmarked
                const totalVotos = (Number(row.votos_partido_cr) || 0) +
                    (Number(row.votos_partido_u) || 0) +
                    (Number(row.votos_partido_liberal) || 0) +
                    (Number(row.votos_en_blanco) || 0) +
                    (Number(row.nulos) || 0) +
                    (Number(row.no_marcados) || 0);
                zones[key].votos += totalVotos;
            }
        });

        return Object.values(zones);
    }, [data]);

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-[var(--color-primary)]">Participación por Zona</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Urbana vs Rural</p>
            </div>

            <div style={{ height: '280px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                        <Tooltip
                            formatter={(val, name) => [val.toLocaleString('es-CO'), name === 'votos' ? 'Votos Totales' : 'Potencial']}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                            cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="potencial" name="Potencial" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={30} />
                        <Bar dataKey="votos" name="Votos" radius={[4, 4, 0, 0]} barSize={30}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
