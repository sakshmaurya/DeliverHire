<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobCategory extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'is_delivery_focus' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function subcategories()
    {
        return $this->hasMany(JobSubcategory::class, 'category_id');
    }

    public function attributes()
    {
        return $this->hasMany(JobAttribute::class, 'category_id');
    }

    public function jobs()
    {
        return $this->hasMany(JobPosting::class, 'category_id');
    }
}

