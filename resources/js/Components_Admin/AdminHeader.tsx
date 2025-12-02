import React from 'react';
import { router, usePage } from '@inertiajs/react';

interface User {
    name: string;
    email: string;
}

export default function AdminHeader({ title = 'Menú de Administrador' }: { title?: string }) {
    const { auth } = usePage().props as { auth?: { user: User } };
    const user = auth?.user;
    
    const handleLogout = () => {
        if (confirm('¿Estas seguro de que deseas cerrar sesión?')) {
            router.post('/logout');
        }
    };

    return (
        <header className="mb-6">
            <div className="bg-white rounded-lg p-6 shadow-sm flex items-center justify-between">
                <h1 className="text-2xl font-semibold">{title}</h1>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <div className="font-semibold">{user?.name || 'Administrador'}</div>
                        <div className="text-xs text-gray-500">{user?.email || 'admin@zapata.com'}</div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                        title="Cerrar sesión"
                    >
                        {user?.name?.charAt(0).toUpperCase() || 'A'}
                    </button>
                </div>
            </div>
        </header>
    );
}
