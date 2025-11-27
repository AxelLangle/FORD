import React from 'react';

export default function AdminHeader({ title = 'Menú de Administrador' }: { title?: string }) {
    return (
        <header className="mb-6">
            <div className="bg-white rounded-lg p-6 shadow-sm flex items-center justify-between">
                <h1 className="text-2xl font-semibold">{title}</h1>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <div className="font-semibold">Administrador</div>
                        <div className="text-xs text-gray-500">Alexis@zapata.com</div>
                    </div>
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">A</div>
                </div>
            </div>
        </header>
    );
}
