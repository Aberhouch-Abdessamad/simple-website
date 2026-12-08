<?php

use App\Http\Controllers\Api\InquiryController;
use Illuminate\Support\Facades\Route;

/*
| SAFECORE REST API
| Base URL configured in the frontend through VITE_API_BASE_URL (e.g. https://api.example.com/api).
|
| Future CMS resources prepared on the frontend (src/lib/api.ts `endpoints`):
|   GET /products, /industries, /faqs, /documents  (with Accept-Language: en|fr)
*/

Route::post('/inquiries', [InquiryController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('inquiries.store');
