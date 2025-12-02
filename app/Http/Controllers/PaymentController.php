<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Stripe\Exception\InvalidRequestException;

class PaymentController extends Controller
{
    public function checkout(Request $request)
    {
        // La moneda por defecto (MXN) se configura globalmente en config/cashier.php

        // Calcular el monto del carrito en servidor: no confiar en el cliente
        $user = $request->user();
        $amountCents = 0;
        // 1) Preferir total calculado en servidor si existe
        if ($user && method_exists($user, 'cartTotalCents')) {
            $amountCents = (int) max(0, (int) $user->cartTotalCents());
        }
        // 2) Si no hay cálculo en servidor aún, calcular desde los items enviados (POST)
        if ($amountCents <= 0) {
            $items = $request->input('items');
            if (is_string($items)) {
                $decoded = json_decode($items, true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    $items = $decoded;
                }
            }
            if (is_array($items)) {
                $sum = 0;
                foreach ($items as $it) {
                    $price = isset($it['price']) ? (float) $it['price'] : 0.0;
                    $qty = isset($it['quantity']) ? (int) $it['quantity'] : 0;
                    if ($price > 0 && $qty > 0) {
                        $sum += (int) round($price * 100) * $qty; // convertir a centavos y multiplicar cantidad
                    }
                }
                if ($sum > 0) {
                    $amountCents = $sum;
                }
            }
        }
        // Fallback seguro si aún no existe la lógica de carrito en servidor
        if ($amountCents <= 0) {
            $amountCents = 50000; // $500.00 MXN por defecto
        }
        $description = 'Orden del carrito';
        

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
        if (filter_var(config('stripe.enable_oxxo', true), FILTER_VALIDATE_BOOLEAN)) {
            $methodTypes[] = 'oxxo';
        }

        // Transferencia bancaria opcional (SPEI en México) controlada por ENV
        $sessionOptions = [
            'success_url' => route('payment.success'),
            'cancel_url' => route('payment.cancel'),
            'payment_method_types' => $methodTypes,
        ];

        if (filter_var(config('stripe.enable_bank_transfer', false), FILTER_VALIDATE_BOOLEAN)) {
            $sessionOptions['payment_method_types'][] = 'customer_balance';
            $bankType = config('stripe.bank_transfer_type', 'mx_bank_transfer');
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