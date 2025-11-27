import React, { useState, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { Plus, X } from 'lucide-react';

interface Category {
    categoria_id: number;
    nombre: string;
}

interface ProductCreateModalProps {
    categories: Category[];
    onClose: () => void;
    onCreated?: (productName: string) => void;
}

export default function ProductCreateModal({ categories, onClose, onCreated }: ProductCreateModalProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        sku: '',
        nombre: '',
        descripcion: '',
        precio: 0,
        stock: 0,
        categoria_id: '',
        imagen: null as File | null,
        compatibilidad: [] as { vehiculo_id: number }[],
        atributos: [] as { atributo_id: number; valor: string }[],
    });

    const [isDragging, setIsDragging] = useState(false);
    const dropRef = useRef<HTMLDivElement | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.products.store'), {
            forceFormData: true,
            onSuccess: () => {
                const createdName = data.nombre;
                reset();
                onClose();
                if (onCreated) onCreated(createdName);
            },
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        setData('imagen', file);
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        } else {
            setPreviewUrl(null);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const file = e.dataTransfer.files && e.dataTransfer.files[0] ? e.dataTransfer.files[0] : null;
        if (file) {
            setData('imagen', file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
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

    const addCompatibility = () => {
        alert('Compatibilidad pendiente de implementación.');
    };

    const addAttribute = () => {
        alert('Atributos pendientes de implementación.');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
            <div className="fixed inset-0 bg-black/10 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-xl border border-gray-200 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="font-semibold text-xl text-gray-800">Crear Nuevo Producto</h2>
                    <button onClick={onClose} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Cerrar">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
                        <div>
                            <label htmlFor="sku" className="block text-sm font-medium text-gray-700">No. de parte (SKU)</label>
                            <input
                                id="sku"
                                type="text"
                                value={data.sku}
                                onChange={(e) => setData('sku', e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                required
                            />
                            {errors.sku && <p className="text-sm text-red-600 mt-1">{errors.sku}</p>}
                        </div>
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
                                className="mt-1 block w-full rounded-md border-gray-300 bg-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                required
                            >
                                <option value="">Selecciona una categoría</option>
                                {categories.map(c => (
                                    <option key={c.categoria_id} value={c.categoria_id}>{c.nombre}</option>
                                ))}
                            </select>
                            {errors.categoria_id && <p className="text-sm text-red-600 mt-1">{errors.categoria_id}</p>}
                        </div>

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
                            <label className="block text-sm font-medium text-gray-700">Imagen del Producto</label>
                            <div
                                ref={dropRef}
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                className={`mt-1 flex flex-col items-center justify-center w-full rounded-xl border-2 border-dashed ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50'} p-6 text-center transition-colors`}
                            >
                                <p className="text-sm text-gray-600">Arrastra y suelta una imagen aquí, o</p>
                                <label htmlFor="imagen" className="mt-2 inline-block cursor-pointer px-3 py-1.5 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700">
                                    Selecciona un archivo
                                </label>
                                <input id="imagen" type="file" onChange={handleFileChange} className="hidden" accept="image/*" />
                                {data.imagen && <div className="mt-3 text-xs text-gray-700">Archivo: {(data.imagen as File).name}</div>}
                            </div>
                            {errors.imagen && <p className="text-sm text-red-600 mt-1">{errors.imagen}</p>}
                            {previewUrl && (
                                <div className="mt-4 flex flex-col items-center">
                                    <p className="text-sm text-gray-600 mb-2">Vista previa:</p>
                                    <div className="relative">
                                        <img src={previewUrl} alt="Vista previa" className="max-h-60 rounded-md border object-contain" />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setData('imagen', null);
                                                setPreviewUrl(null);
                                                const input = document.getElementById('imagen') as HTMLInputElement | null;
                                                if (input) input.value = '';
                                            }}
                                            className="absolute -top-2 -right-2 bg-white border rounded-full p-1 shadow hover:bg-gray-100"
                                            aria-label="Eliminar imagen"
                                        >
                                            <X className="w-4 h-4 text-gray-700" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="border-t border-gray-200 pt-4">
                            <h4 className="text-md font-medium text-gray-900 mb-2">Compatibilidad y Atributos</h4>
                            <button type="button" onClick={addCompatibility} className="text-sm text-indigo-600 hover:text-indigo-900 flex items-center gap-1">
                                <Plus className="w-4 h-4" /> Añadir Vehículo Compatible
                            </button>
                            <button type="button" onClick={addAttribute} className="ml-4 text-sm text-indigo-600 hover:text-indigo-900 flex items-center gap-1">
                                <Plus className="w-4 h-4" /> Añadir Atributo
                            </button>
                            <p className="text-xs text-gray-500 mt-2">(Pendiente de datos adicionales: Marcas, Modelos, Atributos)</p>
                        </div>

                        <div className="flex justify-end gap-4 border-t border-gray-200 pt-6">
                            <button type="button" onClick={() => reset()} className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
                                Limpiar
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
                            >
                                {processing ? 'Guardando...' : 'Guardar Producto'}
                            </button>
                            <button type="button" onClick={onClose} className="rounded-md bg-gray-100 py-2 px-4 text-sm font-medium text-gray-700 hover:bg-gray-200">
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}