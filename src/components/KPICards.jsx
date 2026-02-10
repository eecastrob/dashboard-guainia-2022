import React from 'react';
import { formatNumber } from '../utils/calculations';

const CARDS = [
    {
        key: 'totalPotencial',
        label: 'Potencial Electoral',
        subtitle: 'Total votantes habilitados',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
        ),
        gradient: 'from-blue-500 to-blue-600',
        bgLight: 'bg-blue-50',
        textColor: 'text-blue-600',
    },
    {
        key: 'participacion',
        label: '% Participación',
        subtitle: 'Votos depositados / Potencial',
        isPercentage: true,
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
        ),
        gradient: 'from-purple-500 to-purple-600',
        bgLight: 'bg-purple-50',
        textColor: 'text-purple-600',
    },
    {
        key: 'abstencion',
        label: '% Abstención',
        subtitle: 'No votaron',
        isPercentage: true,
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
        ),
        gradient: 'from-red-500 to-red-600',
        bgLight: 'bg-red-50',
        textColor: 'text-red-600',
    },
    {
        key: 'votosCandidato',
        label: 'Votos Selección',
        subtitle: 'Votos del partido/candidato',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        gradient: 'from-emerald-500 to-emerald-600',
        bgLight: 'bg-emerald-50',
        textColor: 'text-emerald-600',
    },
];

export default function KPICards({ kpis }) {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {CARDS.map(card => {
                let value;
                if (card.isComposite) {
                    value = formatNumber((kpis.votosEnBlanco || 0) + (kpis.nulos || 0) + (kpis.noMarcados || 0));
                } else if (card.isPercentage) {
                    value = (kpis[card.key] || 0).toFixed(1) + '%';
                } else {
                    value = formatNumber(kpis[card.key] || 0);
                }

                return (
                    <div
                        key={card.key}
                        className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-4 relative overflow-hidden group"
                    >
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient}`} />
                        <div className="flex items-start justify-between mb-2">
                            <div className={`${card.bgLight} p-1.5 rounded-lg ${card.textColor}`}>
                                {card.icon}
                            </div>
                        </div>
                        <div className="text-2xl font-bold text-[var(--color-text-primary)] mb-1 tabular-nums">
                            {value}
                        </div>
                        <div className="text-sm font-semibold text-gray-700">{card.label}</div>
                        <div className="text-xs text-[var(--color-text-muted)] mt-0.5">{card.subtitle}</div>
                    </div>
                );
            })}
        </div>
    );
}
