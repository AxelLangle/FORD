# Guía de configuración de Stripe (Checkout)

## Métodos de pago soportados
- Tarjeta (incluye Apple Pay y Google Pay cuando aplican)
- OXXO (MXN)
- Transferencia bancaria (SPEI) opcional

## Pasos en Dashboard de Stripe
1. Tarjeta: habilitada por defecto.
2. Apple Pay:
   - Settings → Payments → Payment methods → Apple Pay → Activar.
   - (Opcional) Verificar dominio si usas elementos embebidos: sirve `/.well-known/apple-developer-merchantid-domain-association` en HTTPS.
   - Prueba desde Safari/iOS con Wallet configurado.
3. Google Pay: disponible automáticamente bajo `card` si el navegador lo soporta.
4. OXXO:
   - Settings → Payments → Payment methods → OXXO → Activar.
   - Requiere moneda MXN.
5. Transferencia bancaria (Customer balance / Bank transfers):
   - Debe estar disponible para tu cuenta/región. Si no aparece, solicita acceso a Stripe Support.
   - Cuando esté disponible, actívalo en Dashboard y usa las banderas de entorno abajo.

## Variables de entorno
```
STRIPE_KEY=pk_test_xxx
STRIPE_SECRET=sk_test_xxx

STRIPE_ENABLE_OXXO=true
STRIPE_ENABLE_BANK_TRANSFER=false
STRIPE_BANK_TRANSFER_TYPE=mx_bank_transfer
```

Tras cambios:
```
php artisan config:clear
php artisan cache:clear
```

## Flujo Checkout
- El botón en `/carrito` redirige a Stripe Checkout con el total.
- En Checkout, el usuario elige el método disponible.
- Éxito: `/pago-exitoso`.
- Cancelado: `/pago-cancelado`.

## Webhooks (pagos diferidos: OXXO/SPEI)
- Configura un endpoint en Stripe: Developers → Webhooks → Add endpoint → URL: `https://tu-dominio/stripe/webhook`.
- Eventos recomendados:
  - `payment_intent.succeeded`
  - `payment_intent.payment_failed`
  - `charge.succeeded`

### Secret del webhook
- Copia el `Signing secret` de Stripe y colócalo en `.env`:
```
STRIPE_WEBHOOK_SECRET=whsec_xxx
```

### Qué hacer en el webhook
- Marcar pedidos como pagados cuando llegue `payment_intent.succeeded` o `charge.succeeded`.
- Registrar errores en `payment_intent.payment_failed`.

Este repo incluye un controlador de ejemplo `StripeWebhookController` y la ruta `POST /stripe/webhook`.
