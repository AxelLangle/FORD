<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function checkout(Request $request)
    {
        // Ejemplo: Cobrar $500.00 MXN por "Repuestos Ford"
        // En un caso real, aquí calcularías el total de tu carrito
        
        return $request->user()->checkoutCharge(50000, 'Orden de Repuestos', 1, [
            'success_url' => route('payment.success'),
            'cancel_url' => route('payment.cancel'),
        ]);
    }

    public function success()
    {
        return inertia('Payment/Success'); // Asegúrate de crear esta vista en React
    }

    public function cancel()
    {
        return inertia('Payment/Cancel'); // Y esta también
    }
}