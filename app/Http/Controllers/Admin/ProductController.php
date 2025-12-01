<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage; // Importar la fachada Storage
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Muestra la vista de listado y el botón para crear un nuevo producto.
     */
    public function index()
    {
        // Se asume que la vista principal de administración lista los productos
        // Nota: Se debe asegurar que los modelos Product y Category existan y estén configurados
        // $products = Product::with('category')->get();
        // $categories = Category::all();

        return Inertia::render('Admin/Products/Index', [
            // 'products' => $products,
            // 'categories' => $categories,
        ]);
    }

    /**
     * Muestra el formulario para crear un nuevo producto.
     */
    public function create()
    {
        // Se asume que el modelo Category usa 'categoria_id' como PK
        $categories = Category::all(['categoria_id', 'nombre']);
        
        return Inertia::render('Admin/Products/Create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Almacena un nuevo producto en la base de datos.
     */
    public function store(Request $request)
    {
        // 1. Validación de datos
        $validated = $request->validate([
            'sku' => 'required|string|max:50|unique:productos,sku',
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'precio' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'categoria_id' => 'required|exists:categorias,categoria_id',
            'imagen' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048', // Validación de imagen
            // 'compatibilidad' => 'array', // Se asume que estos campos se manejarán después
            // 'atributos' => 'array',
        ], [
            'sku.required' => 'El No. de parte (SKU) es obligatorio.',
            'sku.unique' => 'El No. de parte (SKU) ya está registrado.',
            'sku.max' => 'El No. de parte (SKU) no debe exceder 50 caracteres.',
            'nombre.required' => 'El nombre del producto es obligatorio.',
            'precio.required' => 'El precio es obligatorio.',
            'precio.numeric' => 'El precio debe ser un número.',
            'stock.required' => 'El stock es obligatorio.',
            'stock.integer' => 'El stock debe ser un número entero.',
            'categoria_id.required' => 'La categoría es obligatoria.',
            'categoria_id.exists' => 'La categoría seleccionada no es válida.',
            'imagen.image' => 'La imagen debe ser un archivo de imagen válido.',
            'imagen.mimes' => 'La imagen debe ser de tipo jpeg, png, jpg, gif o svg.',
            'imagen.max' => 'La imagen no debe superar los 2 MB.',
        ]);

        $imagePath = null;

        // 2. Lógica de Almacenamiento de Imagen (S3-Ready)
        if ($request->hasFile('imagen')) {
            // Usamos el disco 'public' que puede ser local o S3 (según .env)
            // El path se guarda como 'productos/nombre_archivo.ext'
            $imagePath = $request->file('imagen')->store('productos', 'public');
        }

        // 3. Creación del Producto
        // Nota: Se asume que el modelo Product existe y tiene los campos fillable
        $product = Product::create([
            'sku' => $validated['sku'],
            'nombre' => $validated['nombre'],
            'descripcion' => $validated['descripcion'],
            'precio' => $validated['precio'],
            'stock' => $validated['stock'],
            'categoria_id' => $validated['categoria_id'],
            'imagen_url' => $imagePath, // Guardamos el path relativo
            // 'featured' removido: no existe en la tabla
            // Los campos 'sku' y 'marca_producto' se pueden generar o añadir aquí
        ]);

        // 4. Lógica de Compatibilidad y Atributos (Pendiente de implementación completa)
        // if (isset($validated['compatibilidad'])) { ... }
        // if (isset($validated['atributos'])) { ... }

        // Volver a la misma página para permitir que el frontend muestre el mensaje en el modal
        return back()->with('success', 'Producto creado exitosamente. Imagen guardada en el disco: ' . config('filesystems.default'));
    }
}