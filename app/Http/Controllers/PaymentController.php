<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Stripe\Exception\InvalidRequestException;

class PaymentController extends Controller
{
    public function checkout(Request $request)
    {
        // Forzar siempre MXN (moneda de la tienda) independientemente de lo enviado
        config(['cashier.currency' => 'mxn']);

        // Monto: aceptar amount_cents o amount (MXN) del cliente; fallback 500.00
        $amountCents = null;
        if ($request->filled('amount_cents')) {
            $amountCents = max(0, (int) $request->input('amount_cents'));
        } elseif ($request->filled('amount')) {
            $amountCents = max(0, (int) round(((float) $request->input('amount')) * 100));
        } else {
            $amountCents = 50000; // $500.00 MXN por defecto
        }

        // Validar límite superior para evitar montos excesivos
        $maxAllowedCents = 1000000; // $10,000.00 MXN como máximo permitido
        $amountCents = min($amountCents, $maxAllowedCents);
        $description = $request->string('description')->toString() ?: 'Orden de Repuestos';

        $user = $request->user();

        // Asegurar que el cliente exista en Stripe (y reparar stripe_id inválido si es necesario)
        try {
            $user->createOrGetStripeCustomer();
        } catch (InvalidRequestException $e) {
            // Si el cliente no existe en Stripe (id antiguo o de otro modo), regenerar
            if (str_contains(strtolower($e->getMessage()), 'no such customer')) {
                Log::warning('Stripe customer inexistente, recreando para usuario', ['user_id' => $user->id, 'stripe_id' => $user->stripe_id]);
                $user->forceFill(['stripe_id' => null])->save();
                $user->createOrGetStripeCustomer();
            } else {
                throw $e;
            }
        }

        // Métodos permitidos: tarjeta (incluye Apple Pay / Google Pay si configurados), OXXO y opcional transferencia bancaria
        $methodTypes = ['card'];

        // OXXO sólo funciona con MXN y debe estar habilitado en Dashboard
        if (filter_var(env('STRIPE_ENABLE_OXXO', true), FILTER_VALIDATE_BOOLEAN)) {
            $methodTypes[] = 'oxxo';
        }

        // Transferencia bancaria opcional (SPEI en México) controlada por ENV
        $sessionOptions = [
            'success_url' => route('payment.success'),
            'cancel_url' => route('payment.cancel'),
            'payment_method_types' => $methodTypes,
        ];

        if (filter_var(env('STRIPE_ENABLE_BANK_TRANSFER', false), FILTER_VALIDATE_BOOLEAN)) {
            $sessionOptions['payment_method_types'][] = 'customer_balance';
            $bankType = env('STRIPE_BANK_TRANSFER_TYPE', 'mx_bank_transfer');
            $sessionOptions['payment_method_options'] = [
                'customer_balance' => [
                    'funding_type' => 'bank_transfer',
                    'bank_transfer' => [
                        'type' => $bankType,
                    ],
                ],
            ];
        }

        // Crear y redirigir a Stripe Checkout
        return $user->checkoutCharge($amountCents, $description, 1, $sessionOptions);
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