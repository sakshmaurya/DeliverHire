<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobAttribute extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'options_json' => 'array',
        'is_required' => 'boolean',
    ];

    public function category()
    {
        return $this->belongsTo(JobCategory::class, 'category_id');
    }
}

