<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobPosting extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'two_wheeler_required' => 'boolean',
        'driving_licence_required' => 'boolean',
        'smartphone_required' => 'boolean',
        'is_featured' => 'boolean',
        'featured_until' => 'datetime',
        'per_delivery_amount' => 'decimal:2',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function category()
    {
        return $this->belongsTo(JobCategory::class, 'category_id');
    }

    public function subcategory()
    {
        return $this->belongsTo(JobSubcategory::class, 'subcategory_id');
    }

    public function applications()
    {
        return $this->hasMany(JobApplication::class, 'job_posting_id');
    }

    public function attributeValues()
    {
        return $this->hasMany(JobAttributeValue::class, 'job_posting_id');
    }
}

