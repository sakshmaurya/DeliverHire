<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobCategory;
use App\Models\Faq;
use App\Models\Testimonial;
use App\Models\ContactEnquiry;
use Illuminate\Http\Request;

class PublicContentController extends Controller
{
    /**
     * Active Categories
     */
    public function categories()
    {
        $categories = JobCategory::with('subcategories')
            ->where('is_active', true)
            ->orderBy('display_order')
            ->get();

        return response()->json([
            'success' => true,
            'categories' => $categories,
        ]);
    }

    /**
     * Supported Cities / Hiring Locations
     */
    public function locations()
    {
        $cities = [
            [
                'name' => 'Delhi-NCR',
                'state' => 'Delhi / Haryana / UP',
                'active_jobs' => 140,
                'popular_localities' => ['Okhla', 'Noida', 'Gurugram', 'South Delhi', 'Lajpat Nagar', 'Rohini', 'Dwarka']
            ],
            [
                'name' => 'Bengaluru',
                'state' => 'Karnataka',
                'active_jobs' => 220,
                'popular_localities' => ['Koramangala', 'HSR Layout', 'Indiranagar', 'Whitefield', 'Electronic City', 'Marathahalli']
            ],
            [
                'name' => 'Mumbai',
                'state' => 'Maharashtra',
                'active_jobs' => 195,
                'popular_localities' => ['Andheri East', 'Powai', 'BKC', 'Thane', 'Navi Mumbai', 'Bandra', 'Goregaon']
            ],
            [
                'name' => 'Hyderabad',
                'state' => 'Telangana',
                'active_jobs' => 135,
                'popular_localities' => ['Hitec City', 'Madhapur', 'Gachibowli', 'Kukatpally', 'Secunderabad', 'Ameerpet']
            ],
            [
                'name' => 'Pune',
                'state' => 'Maharashtra',
                'active_jobs' => 95,
                'popular_localities' => ['Hinjewadi', 'Viman Nagar', 'Kothrud', 'Wakad', 'Hadapsar', 'Baner']
            ],
            [
                'name' => 'Chennai',
                'state' => 'Tamil Nadu',
                'active_jobs' => 80,
                'popular_localities' => ['OMR', 'Guindy', 'T. Nagar', 'Velachery', 'Anna Nagar']
            ],
            [
                'name' => 'Tier 2 Cities (Lucknow, Jaipur, Indore)',
                'state' => 'Multiple States',
                'active_jobs' => 120,
                'popular_localities' => ['Gomti Nagar', 'Malviya Nagar', 'Vijay Nagar', 'Civil Lines']
            ]
        ];

        return response()->json([
            'success' => true,
            'locations' => $cities,
        ]);
    }

    /**
     * FAQs
     */
    public function faqs(Request $request)
    {
        $query = Faq::where('is_active', true)->orderBy('display_order');
        if ($category = $request->input('category')) {
            $query->where('category', $category);
        }

        return response()->json([
            'success' => true,
            'faqs' => $query->get(),
        ]);
    }

    /**
     * Testimonials
     */
    public function testimonials()
    {
        $testimonials = Testimonial::where('is_active', true)->orderBy('display_order')->get();
        return response()->json([
            'success' => true,
            'testimonials' => $testimonials,
        ]);
    }

    /**
     * Submit Contact / Bulk Hiring Enquiry
     */
    public function submitEnquiry(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'company_name' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'enquiry_type' => 'nullable|string|in:general,bulk_hiring,enterprise_sales',
            'hiring_volume' => 'nullable|integer',
            'message' => 'required|string',
        ]);

        $enquiry = ContactEnquiry::create(array_merge($validated, [
            'enquiry_type' => $validated['enquiry_type'] ?? 'general',
            'status' => 'new',
        ]));

        return response()->json([
            'success' => true,
            'message' => 'Thank you! Your inquiry has been submitted. Our Enterprise Recruitment Team will contact you within 2 hours.',
            'enquiry' => $enquiry,
        ], 201);
    }
}

