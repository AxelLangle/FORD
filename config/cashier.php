<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Default Currency
    |--------------------------------------------------------------------------
    |
    | Configure the default currency for Cashier/Stripe charges. For Ford MX
    | store we force MXN globally instead of setting per-request in controllers.
    |
    */
    'currency' => 'mxn',
];
