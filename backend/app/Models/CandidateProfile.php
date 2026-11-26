<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CandidateProfile extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'has_bike' => 'boolean',
        'has_driving_licence' => 'boolean',
        'has_smartphone' => 'boolean',
        'is_immediate_joiner' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}

