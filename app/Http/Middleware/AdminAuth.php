<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AdminAuth
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // 1. Verificar si el usuario está autenticado
        if (!Auth::check()) {
            return redirect("/login");
        }

        // 2. Verificar si el usuario tiene el rol de "admin"
        $user = Auth::user();
        if (!$user || $user->rol !== "admin") {
            // Redirigir a la página principal o mostrar un error 403
            return redirect("/")->with("error", "Acceso denegado. Se requiere rol de administrador.");
        }

        return $next($request);
    }
}