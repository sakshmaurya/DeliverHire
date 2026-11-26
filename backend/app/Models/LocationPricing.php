<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LocationPricing extends Model
{
    use HasFactory;

    protected $table = 'location_pricing';
    protected $guarded = ['id'];

    protected $casts = [
        'multiplier' => 'decimal:2',
    ];

    public function pricingPlan()
    {
        return $this->belongsTo(PricingPlan::class);
    }
}

