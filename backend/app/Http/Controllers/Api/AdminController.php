<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Company;
use App\Models\CandidateProfile;
use App\Models\JobPosting;
use App\Models\JobCategory;
use App\Models\JobSubcategory;
use App\Models\JobAttribute;
use App\Models\PricingPlan;
use App\Models\LocationPricing;
use App\Models\Order;
use App\Models\Faq;
use App\Models\Testimonial;
use App\Models\ContactEnquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    /**
     * Admin Overview Analytics
     */
    public function dashboard()
    {
        return response()->json([
            'success' => true,
            'stats' => [
                'total_users' => User::count(),
                'total_employers' => User::where('role', 'employer')->count(),
                'total_candidates' => User::where('role', 'candidate')->count(),
                'total_jobs' => JobPosting::count(),
                'active_jobs' => JobPosting::where('status', 'active')->count(),
                'total_applications' => \App\Models\JobApplication::count(),
                'total_orders' => Order::count(),
                'gross_revenue' => Order::where('status', 'completed')->sum('total_amount'),
                'pending_enquiries' => ContactEnquiry::where('status', 'new')->count(),
            ],
            'recent_employers' => Company::with('user')->latest()->take(5)->get(),
            'recent_jobs' => JobPosting::with('company')->latest()->take(5)->get(),
            'recent_orders' => Order::with(['user', 'pricingPlan'])->latest()->take(5)->get(),
        ]);
    }

    /**
     * Employer Management
     */
    public function employers()
    {
        $companies = Company::with(['user', 'jobs'])->latest()->paginate(20);
        return response()->json(['success' => true, 'employers' => $companies]);
    }

    public function verifyEmployer(Request $request, $id)
    {
        $company = Company::findOrFail($id);
        $status = $request->input('status', 'verified');
        $company->update(['verification_status' => $status]);

        return response()->json([
            'success' => true,
            'message' => 'Employer status updated to ' . $status,
            'company' => $company,
        ]);
    }

    /**
     * Candidates List
     */
    public function candidates()
    {
        $candidates = CandidateProfile::with('user')->latest()->paginate(20);
        return response()->json(['success' => true, 'candidates' => $candidates]);
    }

    /**
     * Job Moderation
     */
    public function jobs()
    {
        $jobs = JobPosting::with(['company', 'category'])->latest()->paginate(20);
        return response()->json(['success' => true, 'jobs' => $jobs]);
    }

    public function toggleJobFeature(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);
        $job->update([
            'is_featured' => !$job->is_featured,
            'featured_until' => !$job->is_featured ? now()->addDays(7) : null,
        ]);

        return response()->json([
            'success' => true,
            'message' => $job->is_featured ? 'Job promoted to Featured' : 'Job unfeatured',
            'job' => $job,
        ]);
    }

    public function updateJobStatus(Request $request, $id)
    {
        $job = JobPosting::findOrFail($id);
        $job->update(['status' => $request->input('status')]);
        return response()->json(['success' => true, 'job' => $job]);
    }

    /**
     * Dynamic Category & Subcategory Management (Enables future non-delivery categories)
     */
    public function categories()
    {
        $categories = JobCategory::with(['subcategories', 'attributes'])->orderBy('display_order')->get();
        return response()->json(['success' => true, 'categories' => $categories]);
    }

    public function storeCategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'icon' => 'nullable|string|max:50',
            'description' => 'nullable|string',
            'is_delivery_focus' => 'nullable|boolean',
        ]);

        $category = JobCategory::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'icon' => $validated['icon'] ?? 'Briefcase',
            'description' => $validated['description'] ?? null,
            'is_delivery_focus' => $request->boolean('is_delivery_focus', false),
            'is_active' => true,
            'display_order' => JobCategory::count() + 1,
        ]);

        return response()->json(['success' => true, 'category' => $category], 201);
    }

    /**
     * Pricing Plans Management
     */
    public function pricingPlans()
    {
        $plans = PricingPlan::with('locationPricings')->orderBy('price')->get();
        return response()->json(['success' => true, 'plans' => $plans]);
    }

    public function updatePricingPlan(Request $request, $id)
    {
        $plan = PricingPlan::findOrFail($id);
        $plan->update($request->only([
            'name', 'price', 'original_price', 'validity_days', 'job_posts_count',
            'candidate_unlocks', 'whatsapp_alerts_count', 'top_featured_days', 'is_popular', 'is_active'
        ]));

        return response()->json(['success' => true, 'plan' => $plan]);
    }

    /**
     * Orders & Revenue
     */
    public function orders()
    {
        $orders = Order::with(['user.company', 'pricingPlan'])->latest()->paginate(20);
        return response()->json(['success' => true, 'orders' => $orders]);
    }

    /**
     * Contact & Bulk Enquiries
     */
    public function enquiries()
    {
        $enquiries = ContactEnquiry::latest()->paginate(20);
        return response()->json(['success' => true, 'enquiries' => $enquiries]);
    }

    public function updateEnquiryStatus(Request $request, $id)
    {
        $enquiry = ContactEnquiry::findOrFail($id);
        $enquiry->update(['status' => $request->input('status')]);
        return response()->json(['success' => true, 'enquiry' => $enquiry]);
    }

    /**
     * FAQs and Testimonials Management
     */
    public function faqs()
    {
        $faqs = Faq::orderBy('display_order')->get();
        return response()->json(['success' => true, 'faqs' => $faqs]);
    }

    public function storeFaq(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'question' => 'required|string',
            'answer' => 'required|string',
        ]);
        $faq = Faq::create(array_merge($validated, ['is_active' => true, 'display_order' => Faq::count() + 1]));
        return response()->json(['success' => true, 'faq' => $faq], 201);
    }

    public function deleteFaq($id)
    {
        Faq::destroy($id);
        return response()->json(['success' => true, 'message' => 'FAQ removed']);
    }

    public function testimonials()
    {
        $testimonials = Testimonial::orderBy('display_order')->get();
        return response()->json(['success' => true, 'testimonials' => $testimonials]);
    }
}

