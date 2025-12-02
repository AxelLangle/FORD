<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;

class StripeWebhookController extends Controller
{
    public function handle(Request $request): Response
    {
        $payload = $request->getContent();
        $sigHeader = $request->header('Stripe-Signature');
        $secret = config('services.stripe.webhook_secret');

        try {
            if ($secret) {
                \Stripe\Stripe::setApiKey(env('STRIPE_SECRET'));
                $event = \Stripe\Webhook::constructEvent($payload, $sigHeader, $secret);
            } else {
                // Si no hay secreto, aceptar (solo desarrollo). No recomendado en producción.
                $event = json_decode($payload, true);
            }
        } catch (\UnexpectedValueException $e) {
            return response('Invalid payload', 400);
        } catch (\Stripe\Exception\SignatureVerificationException $e) {
            return response('Invalid signature', 400);
        }

        $type = is_array($event) ? ($event['type'] ?? '') : $event->type;

        switch ($type) {
            case 'payment_intent.succeeded':
                Log::info('Stripe: payment_intent.succeeded', ['event' => $event]);
                // TODO: marcar pedido como pagado
                break;
            case 'payment_intent.payment_failed':
                Log::warning('Stripe: payment_intent.payment_failed', ['event' => $event]);
                // TODO: actualizar pedido como fallido
                break;
            case 'charge.succeeded':
                Log::info('Stripe: charge.succeeded', ['event' => $event]);
                // TODO: conciliar cargo
                break;
            default:
                Log::debug('Stripe: evento recibido', ['type' => $type]);
        }

        return response('ok', 200);
    }
}
