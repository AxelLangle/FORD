import React from 'react';
import Badge from './Badge';

type Order = {
    id: string;
    client: string;
    product: string;
    date: string;
    total: string;
    status: string;
};

interface RecentOrdersTableProps {
    orders: Order[];
    onNewProduct?: () => void;
}

export default function RecentOrdersTable({ orders, onNewProduct }: RecentOrdersTableProps) {
    return (
        <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Pedidos Recientes</h2>
                <button
                    type="button"
                    onClick={onNewProduct}
                    className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition-colors"
                >
                    + Nuevo Producto
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                    <thead>
                        <tr className="text-sm text-gray-500">
                            <th className="py-2 px-3">ID Pedido</th>
                            <th className="py-2 px-3">Cliente</th>
                            <th className="py-2 px-3">Producto</th>
                            <th className="py-2 px-3">Fecha</th>
                            <th className="py-2 px-3">Total</th>
                            <th className="py-2 px-3">Estado</th>
                            <th className="py-2 px-3">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-700">
                        {orders.map((o) => (
                            <tr key={o.id} className="border-t">
                                <td className="py-3 px-3">{o.id}</td>
                                <td className="py-3 px-3">{o.client}</td>
                                <td className="py-3 px-3">{o.product}</td>
                                <td className="py-3 px-3">{o.date}</td>
                                <td className="py-3 px-3">{o.total}</td>
                                <td className="py-3 px-3">
                                    <Badge color={o.status === 'Completado' ? 'green' : o.status === 'Pendiente' ? 'yellow' : 'red'}>
                                        {o.status}
                                    </Badge>
                                </td>
                                <td className="py-3 px-3">
                                    <div className="flex gap-2">
                                        <button className="p-2 border rounded text-gray-600">✏️</button>
                                        <button className="p-2 border rounded text-gray-600">🗑️</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
