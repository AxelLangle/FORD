<?php

return [
    // Claves y switches de Stripe expuestos vía configuración
    'key' => env('STRIPE_KEY'),
    'secret' => env('STRIPE_SECRET'),

    // Métodos de pago en Checkout
    'enable_oxxo' => env('STRIPE_ENABLE_OXXO', true),
    'enable_bank_transfer' => env('STRIPE_ENABLE_BANK_TRANSFER', false),
    'bank_transfer_type' => env('STRIPE_BANK_TRANSFER_TYPE', 'mx_bank_transfer'),
];
