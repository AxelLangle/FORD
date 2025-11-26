import React from 'react';

type Props = {
    title: string;
    value: string | number;
    subtitle?: string;
};

export default function StatsCard({ title, value, subtitle }: Props) {
    return (
        <div className="bg-white rounded-lg p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between text-gray-600">
                <div className="font-medium">{title}</div>
                <div className="text-2xl font-bold">{value}</div>
            </div>
            {subtitle && <div className="text-sm text-gray-400 mt-2">{subtitle}</div>}
        </div>
    );
}
