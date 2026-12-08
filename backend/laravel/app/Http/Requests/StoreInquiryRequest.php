<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Field names match the payload sent by src/lib/api.ts (InquiryPayload).
     */
    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:150'],
            'company' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['nullable', 'string', 'max:30', 'regex:/^[+()\d\s.\-]{6,20}$/'],
            'country' => ['required', 'string', 'max:100'],
            'solution' => ['required', Rule::in(['fire', 'microwave', 'leak', 'other'])],
            'project_type' => ['nullable', Rule::in(['new', 'upgrade', 'replacement', 'study', 'quotation'])],
            'description' => ['required', 'string', 'min:20', 'max:5000'],
            'consent' => ['accepted'],
            'source' => ['required', Rule::in(['contact', 'fire', 'microwave', 'leak'])],
            'locale' => ['required', Rule::in(['en', 'fr'])],
            // Honeypot: must be empty
            'website' => ['prohibited'],
        ];
    }
}
