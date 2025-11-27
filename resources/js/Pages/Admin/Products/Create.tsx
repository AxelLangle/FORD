import React, { useState, useEffect, useRef } from 'react';
import { Head, useForm, usePage, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Plus, X } from 'lucide-react';

// Definición de tipos para las props
interface Category {
    categoria_id: number;
    nombre: string;
}

interface CreateProps extends PageProps {
    categories: Category[];
    // Aquí se añadirían props para Marcas, Modelos, Atributos, etc.
}

// Componente para el formulario de creación de productos
export default function Create({ auth, categories }: CreateProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        nombre: '',
        descripcion: '',
        precio: 0,
        stock: 0,
        categoria_id: '', // Usar string para el select
        imagen: null as File | null, // Para la subida de archivos
        video_url: '',
        featured: false,
        // Campos adicionales para compatibilidad y atributos (simplificados por ahora)
        compatibilidad: [] as { vehiculo_id: number }[],
        atributos: [] as { atributo_id: number, valor: string }[],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Inertia maneja automáticamente la subida de archivos con el método post
        post(route('admin.products.store'), {
            forceFormData: true, // Asegura que se envíe como FormData para el archivo
            onSuccess: () => {
                reset();
                // Redirigir a la lista de productos o mostrar un mensaje
            },
        });
    };

    // Drag & Drop de imagen
    const [isDragging, setIsDragging] = useState(false);
    const dropRef = useRef<HTMLDivElement | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        setData('imagen', file);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const file = e.dataTransfer.files && e.dataTransfer.files[0] ? e.dataTransfer.files[0] : null;
        if (file) {
            setData('imagen', file);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    // Simplificación de la lógica de compatibilidad y atributos
    const addCompatibility = () => {
        // Lógica para añadir un campo de selección de vehículo
        alert('Lógica para añadir compatibilidad con vehículos (vehiculo_id) pendiente.');
    };

    const addAttribute = () => {
        // Lógica para añadir un campo de atributo y valor
        alert('Lógica para añadir atributos (atributo_id y valor) pendiente.');
    };


    return (
        <>
            <Head title="Crear Producto" />

            {/* Modal Overlay con desenfoque del fondo */}
            <div
                className="fixed inset-0 z-40 backdrop-blur-sm bg-black/10"
                onClick={() => router.visit('/admin')}
            />
            <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6">
                <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl border border-gray-200">
                    {/* Modal Header */}
                    <div className="flex items-center justify-between p-4 border-b">
                        <h2 className="font-semibold text-xl text-gray-800">Crear Nuevo Producto</h2>
                        <button
                            onClick={() => router.visit('/admin')}
                            className="rounded-lg px-3 py-1 text-sm text-gray-600 hover:bg-gray-100"
                            aria-label="Cerrar"
                        >
                            Cerrar
                        </button>
                    </div>
                    <div className="p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-6">Información Básica del Producto</h3>

                        {/* Cambiar a una sola columna: contenido en el orden solicitado */}
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
                                    {/* Fila 1: Nombre */}
                                    <div>
                                        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">Nombre</label>
                                        <input
                                            id="nombre"
                                            type="text"
                                            value={data.nombre}
                                            onChange={(e) => setData('nombre', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                            required
                                        />
                                        {errors.nombre && <p className="text-sm text-red-600 mt-1">{errors.nombre}</p>}
                                    </div>

                                    {/* Fila 2: Precio y Stock */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="precio" className="block text-sm font-medium text-gray-700">Precio ($)</label>
                                            <input
                                                id="precio"
                                                type="number"
                                                step="0.01"
                                                value={data.precio}
                                                onChange={(e) => setData('precio', parseFloat(e.target.value))}
                                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                required
                                            />
                                            {errors.precio && <p className="text-sm text-red-600 mt-1">{errors.precio}</p>}
                                        </div>
                                        <div>
                                            <label htmlFor="stock" className="block text-sm font-medium text-gray-700">Stock</label>
                                            <input
                                                id="stock"
                                                type="number"
                                                value={data.stock}
                                                onChange={(e) => setData('stock', parseInt(e.target.value))}
                                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                required
                                            />
                                            {errors.stock && <p className="text-sm text-red-600 mt-1">{errors.stock}</p>}
                                        </div>
                                    </div>

                                    {/* Fila 3: Descripción y debajo Producto Destacado */}
                                    <div>
                                        <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700">Descripción</label>
                                        <textarea
                                            id="descripcion"
                                            value={data.descripcion}
                                            onChange={(e) => setData('descripcion', e.target.value)}
                                            rows={4}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        />
                                        {errors.descripcion && <p className="text-sm text-red-600 mt-1">{errors.descripcion}</p>}
                                        <div className="mt-3 flex items-center">
                                            <input
                                                id="featured"
                                                type="checkbox"
                                                checked={data.featured}
                                                onChange={(e) => setData('featured', e.target.checked)}
                                                className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                                            />
                                            <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">Producto Destacado</label>
                                        </div>
                                    </div>

                                    {/* Fila 4: Imagen del Producto (Dropzone) */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Imagen del Producto (S3-Ready)</label>
                                        <div
                                            ref={dropRef}
                                            onDrop={handleDrop}
                                            onDragOver={handleDragOver}
                                            onDragLeave={handleDragLeave}
                                            className={`mt-1 flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50'} p-6 text-center transition-colors`}
                                        >
                                            <p className="text-sm text-gray-600">
                                                Arrastra y suelta una imagen aquí, o
                                            </p>
                                            <label htmlFor="imagen" className="mt-2 inline-block cursor-pointer px-3 py-1.5 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700">
                                                Selecciona un archivo
                                            </label>
                                            <input
                                                id="imagen"
                                                type="file"
                                                onChange={handleFileChange}
                                                className="hidden"
                                                accept="image/*"
                                            />
                                            {data.imagen && (
                                                <div className="mt-3 text-xs text-gray-700">
                                                    Archivo seleccionado: {(data.imagen as File)?.name}
                                                </div>
                                            )}
                                        </div>
                                        {errors.imagen && <p className="text-sm text-red-600 mt-1">{errors.imagen}</p>}
                                    </div>

                                    {/* Fila 5: Compatibilidad y Atributos */}
                                    <div className="border-t border-gray-200 pt-4">
                                        <h4 className="text-md font-medium text-gray-900 mb-2">Compatibilidad y Atributos</h4>
                                        <button type="button" onClick={addCompatibility} className="text-sm text-indigo-600 hover:text-indigo-900 flex items-center gap-1">
                                            <Plus className="w-4 h-4" /> Añadir Vehículo Compatible
                                        </button>
                                        <button type="button" onClick={addAttribute} className="ml-4 text-sm text-indigo-600 hover:text-indigo-900 flex items-center gap-1">
                                            <Plus className="w-4 h-4" /> Añadir Atributo
                                        </button>
                                        <p className="text-xs text-gray-500 mt-2">Nota: La lógica de estos campos es compleja y requiere más datos de la base de datos (Marcas, Modelos, Atributos).</p>
                                    </div>

                                    {/* Fila 6: Botones de acción */}
                                    <div className="flex justify-end gap-4 border-t border-gray-200 pt-6">
                                        <button
                                            type="button"
                                            onClick={() => reset()}
                                            className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                        >
                                            Limpiar
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                                        >
                                            {processing ? 'Guardando...' : 'Guardar Producto'}
                                        </button>
                                    </div>
                                </form>
                    </div>
                </div>
            </div>
        </>
    );
}