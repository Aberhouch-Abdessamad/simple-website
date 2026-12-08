<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreInquiryRequest;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;

class InquiryController extends Controller
{
    /**
     * POST /api/inquiries
     * Stores a contact / quotation / technical inquiry.
     * Returns 201 on success, 422 with Laravel's standard error bag on validation failure.
     */
    public function store(StoreInquiryRequest $request): JsonResponse
    {
        $inquiry = Inquiry::create([
            ...$request->safe()->except('website'),
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 255),
        ]);

        // Hook point: notify the sales/technical team, e.g.
        // Mail::to(config('mail.inquiries_to'))->queue(new InquiryReceived($inquiry));

        return response()->json(['id' => $inquiry->id], 201);
    }
}
