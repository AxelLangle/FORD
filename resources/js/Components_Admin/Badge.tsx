import React from 'react';

export default function Badge({ children, color = 'green' }: { children: React.ReactNode; color?: 'green' | 'yellow' | 'red' }) {
    const bg = color === 'green' ? 'bg-green-100 text-green-700' : color === 'yellow' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-700';
    return <span className={`px-3 py-1 rounded-full text-xs font-medium ${bg}`}>{children}</span>;
}
