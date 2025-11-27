import React, { useState, useEffect } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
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

    // Función para manejar la subida de archivos
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        setData('imagen', file);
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
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Crear Nuevo Producto</h2>}
        >
            <Head title="Crear Producto" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-6">Información Básica del Producto</h3>

                        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                            {/* Columna 1 */}
                            <div className="space-y-4">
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

                                <div>
                                    <label htmlFor="categoria_id" className="block text-sm font-medium text-gray-700">Categoría</label>
                                    <select
                                        id="categoria_id"
                                        value={data.categoria_id}
                                        onChange={(e) => setData('categoria_id', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        required
                                    >
                                        <option value="">Seleccionar categoría</option>
                                        {categories.map(cat => (
                                            <option key={cat.categoria_id} value={cat.categoria_id}>
                                                {cat.nombre}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.categoria_id && <p className="text-sm text-red-600 mt-1">{errors.categoria_id}</p>}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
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

                                <div>
                                    <label htmlFor="video_url" className="block text-sm font-medium text-gray-700">URL de Video (Opcional)</label>
                                    <input
                                        id="video_url"
                                        type="url"
                                        value={data.video_url}
                                        onChange={(e) => setData('video_url', e.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                    />
                                    {errors.video_url && <p className="text-sm text-red-600 mt-1">{errors.video_url}</p>}
                                </div>

                                <div className="flex items-center">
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

                            {/* Columna 2 */}
                            <div className="space-y-4">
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
                                </div>

                                <div>
                                    <label htmlFor="imagen" className="block text-sm font-medium text-gray-700">Imagen del Producto (S3-Ready)</label>
                                    <input
                                        id="imagen"
                                        type="file"
                                        onChange={handleFileChange}
                                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                        accept="image/*"
                                    />
                                    {errors.imagen && <p className="text-sm text-red-600 mt-1">{errors.imagen}</p>}
                                </div>

                                {/* Secciones de Compatibilidad y Atributos */}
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
                            </div>

                            {/* Botones de Acción */}
                            <div className="md:col-span-2 flex justify-end gap-4 border-t border-gray-200 pt-6">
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
        </AuthenticatedLayout>
    );
}