<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    protected $fillable = [
        'full_name',
        'company',
        'email',
        'phone',
        'country',
        'solution',
        'project_type',
        'description',
        'consent',
        'source',
        'locale',
        'ip_address',
        'user_agent',
    ];

    protected $casts = [
        'consent' => 'boolean',
    ];
}
