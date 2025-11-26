<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    // public function share(Request $request): array
    // {
    //     return [
    //         ...parent::share($request),
    //         'auth' => [
    //             'user' => $request->user(),
    //         ],
    //     ];
    // }
    /**
     * Define the props that are shared to all Inertia requests.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            // ... (otras props que ya estés compartiendo, como auth) ...

            // 🚀 NUEVA CONFIGURACIÓN DE ERRORES:
            // Esta función verifica si Laravel devolvió un error (403, 404, 500, etc.)
            // y lo comparte como una prop global llamada 'errorStatus'.
            'errorStatus' => function () {
                return session()->get('status')
                    ? session()->get('status')
                    : (session()->has('errors') || session()->has('error')
                        ? 500 // Error genérico si hay errores de validación, etc.
                        : null);
            },
        ]);
    }

    /**
     * Determines the component that should be rendered for the given page.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  string  $component
     * @param  array  $props
     * @return string|\Inertia\Response
     */

    protected function resolveComponent(string $component, array $props)
    {
        if (in_array($props['status'] ?? null, [401, 403, 404, 419, 429, 500, 503])) {
            return 'ErrorPage'; 
        }

        return $component; 
    }

}
