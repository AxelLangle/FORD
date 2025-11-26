import React from 'react';
import menuIcon from '../../assets/images/menu.png';
import logoFord from '../../assets/images/logoFord.jpg';
import inventoryIcon from '../../assets/images/Inventario.png';
import pedidosIcon from '../../assets/images/Pedidos.png';
import clientesIcon from '../../assets/images/Clientes.png';
import reportesIcon from '../../assets/images/Reportes.png';
import configuracionIcon from '../../assets/images/Configuracion.png';
import cerrarIcon from '../../assets/images/Cerrar Sesion.png';

const MenuItem = ({ children, href = '#' }: { children: React.ReactNode; href?: string }) => (
    <a href={href} className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-gray-100">
        {children}
    </a>
);

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r h-screen sticky top-0">
            <div className="p-6 flex flex-col h-full">
                <div className="flex flex-col items-center gap-2 mb-6">
                    <img src={logoFord} alt="Ford Zapata" className="w-full h-auto object-contain" />
                    <div>
                        <div className="text-sm text-gray-600 text-center">¡Bienvenido Axel!</div>
                    </div>
                </div>

                <nav className="flex-1 space-y-2">
                    <MenuItem>
                        <img src={menuIcon} alt="menu" className="w-6 h-6 object-contain" />
                        <span>Menu Principal</span>
                    </MenuItem>
                    <MenuItem>
                        <img src={inventoryIcon} alt="inventario" className="w-6 h-6 object-contain" />
                        <span>Inventario</span>
                    </MenuItem>
                    <MenuItem>
                        <img src={pedidosIcon} alt="pedidos" className="w-6 h-6 object-contain" />
                        <span>Pedidos</span>
                    </MenuItem>
                    <MenuItem>
                        <img src={clientesIcon} alt="clientes" className="w-6 h-6 object-contain" />
                        <span>Clientes</span>
                    </MenuItem>
                    <MenuItem>
                        <img src={reportesIcon} alt="reportes" className="w-6 h-6 object-contain" />
                        <span>Reportes</span>
                    </MenuItem>
                    <MenuItem>
                        <img src={configuracionIcon} alt="configuracion" className="w-6 h-6 object-contain" />
                        <span>Configuración</span>
                    </MenuItem>
                </nav>

                <div className="mt-6">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-gray-100">
                        <img src={cerrarIcon} alt="cerrar sesion" className="w-6 h-6 object-contain" />
                        <span>Cerrar Sesión</span>
                    </a>
                </div>
            </div>
        </aside>
    );
}
