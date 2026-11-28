<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobAlert extends Model
{
    protected $fillable = [
        'user_id',
        'preferred_city',
        'preferred_categories',
        'is_active',
    ];

    protected $casts = [
        'preferred_categories' => 'array',
        'is_active' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}

