import { Head } from '@inertiajs/react';
import BaseLayout from '@/Layouts/BaseLayout';
import VehicleFilter from '@/Components/VehicleFilter';
import ProductGallery from '@/Components/ProductGallery';
import '../../css/Hamburger.css';
import { useState } from 'react';

// Imágenes importadas desde resources/assets/images
import img1 from '../../assets/images/GR3Z6731A/filtro_GR3Z6731a_con_caja.jpeg';
import img2 from '../../assets/images/GR3Z6731A/filtro_GR3Z6731a_vista_de_arriba.jpeg';
import img3 from '../../assets/images/GR3Z6731A/filtro_GR3Z6731a.jpeg';

const EXAMPLE_IMAGES = [img1, img2, img3];

// Datos de ejemplo por imagen/producto (en producción vendrán del servidor)
const EXAMPLE_PRODUCTS = [
    { name: 'Filtro de aire GR3Z-6731-A', partNumber: 'GKF47516468', price: 599 },
    { name: 'Filtro de aire - vista superior', partNumber: 'GKF-VISTA-002', price: 599 },
    { name: 'Filtro de aire (empacado)', partNumber: 'GKF-EMP-003', price: 599 },
];



export default function Seleccion_de_producto() {
    const [productIndex, setProductIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const handleSearch = (filters: any) => {
        console.log('Filtros seleccionados:', filters);
        // Aquí puedes agregar lógica para buscar refacciones basadas en los filtros
    };

    const product = EXAMPLE_PRODUCTS[productIndex] || EXAMPLE_PRODUCTS[0];

    const changeQuantity = (delta: number) => {
        setQuantity((q) => Math.max(1, q + delta));
    };

    return (
        <BaseLayout>
            <Head title="Filtro de Vehículos" />

            {/* Contenedor principal con ancho limitado al del filtro */}
            <div className="bg-gray-50 py-6">
                <div className="max-w-[1233px] mx-auto px-4">
                    <VehicleFilter onSearch={handleSearch} />
                </div>
            </div>

            {/* Área de imagen del producto con zoom (alineada al filtro) */}
            <div className="max-w-[1233px] mx-auto px-4 mt-4">
                <ProductGallery
                    images={EXAMPLE_IMAGES}
                    alt="Refacción ejemplo"
                    selectedIndex={productIndex}
                    onIndexChange={(i) => setProductIndex(i)}
                />

                <div className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
                        <div>
                            <h2 className="text-2xl font-semibold text-[#060357]">{product.name}</h2>
                            <p className="text-sm text-gray-500 mt-1">No. de parte: {product.partNumber}</p>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-4">
                            <div className="text-2xl font-bold text-[#060357]">${product.price}</div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            className="w-8 h-8 flex items-center justify-center rounded border"
                                            onClick={() => changeQuantity(-1)}
                                            aria-label="Disminuir cantidad"
                                        >
                                            −
                                        </button>
                                        <div className="w-10 text-center">{quantity}</div>
                                        <button
                                            className="w-8 h-8 flex items-center justify-center rounded border"
                                            onClick={() => changeQuantity(1)}
                                            aria-label="Aumentar cantidad"
                                        >
                                            +
                                        </button>
                                    </div>
                        </div>
                    </div>
                </div>

                        {/* Botón Agregar al carrito */}
                        <div className="mt-6 flex justify-center md:justify-end">
                            <button
                                className="flex items-center gap-3 bg-[#060357] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-95"
                                aria-label="Agregar al carrito"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
                                    <circle cx="10" cy="20" r="1" />
                                    <circle cx="18" cy="20" r="1" />
                                </svg>
                                <span className="font-semibold">Agregar al carrito</span>
                            </button>
                        </div>

                        <div className="w-full h-[5px] bg-[#060357] mt-8"></div>

                {/* Sección de especificaciones y descripción (imagen referencial) */}
                <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Especificaciones del producto</h3>

                    <div className="space-y-4 mb-6">
                        <div className="w-full bg-gray-50 p-3 rounded border border-gray-200">
                            <strong className="block text-sm text-gray-700">Compatibilidad:</strong>
                            <span className="text-sm text-gray-600">Ford Ranger 2016 - 2021 (varios motores)</span>
                        </div>

                        <div className="w-full bg-gray-50 p-3 rounded border border-gray-200">
                            <strong className="block text-sm text-gray-700">Material:</strong>
                            <span className="text-sm text-gray-600">Papel filtrante con marco de plástico reforzado</span>
                        </div>

                        <div className="w-full bg-gray-50 p-3 rounded border border-gray-200">
                            <strong className="block text-sm text-gray-700">Dimensiones:</strong>
                            <span className="text-sm text-gray-600">22 x 15 x 6 cm — Peso: 0.35 kg</span>
                        </div>
                    </div>

                    <h4 className="text-lg font-medium text-gray-800 mb-2">Descripción del producto:</h4>
                    <textarea
                        readOnly
                        value={"Filtro de alta eficiencia diseñado para motor diésel y gasolina. Proporciona una filtración óptima del aire, mayor vida útil del motor y fácil instalación. Recomendado cambiar cada 20,000 km o según condiciones de manejo. Incluye empaque y manual de instalación."}
                        className="w-full min-h-[120px] border border-black p-4 resize-vertical bg-white"
                    />
                </div>
            </div>
        </BaseLayout>
    );
}
