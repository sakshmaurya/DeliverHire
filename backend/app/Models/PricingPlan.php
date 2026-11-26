<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PricingPlan extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'unlimited_applications' => 'boolean',
        'is_popular' => 'boolean',
        'is_active' => 'boolean',
        'features_json' => 'array',
    ];

    public function locationPricings()
    {
        return $this->hasMany(LocationPricing::class);
    }
}

