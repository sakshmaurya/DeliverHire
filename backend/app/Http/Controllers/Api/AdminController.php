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
        \App\Models\AuditLog::record($request->user()->id, 'verify_employer', 'company', $company->id, ['verification_status' => $status]);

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
        \App\Models\AuditLog::record($request->user()->id, 'update_job_status', 'job_posting', $job->id, ['status' => $job->status]);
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
        \App\Models\AuditLog::record($request->user()->id, 'update_pricing_plan', 'pricing_plan', $plan->id, ['name' => $plan->name, 'price' => $plan->price]);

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

    public function applications(Request $request)
    {
        $query = \App\Models\JobApplication::with(['user.candidateProfile', 'jobPosting.company']);
        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }
        if ($jobId = $request->input('job_id')) {
            $query->where('job_posting_id', $jobId);
        }
        if ($employerId = $request->input('employer_id')) {
            $query->whereHas('jobPosting', fn($jq) => $jq->where('company_id', $employerId));
        }
        if ($city = $request->input('city')) {
            $query->whereHas('jobPosting', fn($jq) => $jq->where('city', $city));
        }
        if ($state = $request->input('state')) {
            $query->whereHas('jobPosting', fn($jq) => $jq->where('state', $state));
        }
        if ($from = $request->input('from')) {
            $query->whereDate('created_at', '>=', $from);
        }
        if ($to = $request->input('to')) {
            $query->whereDate('created_at', '<=', $to);
        }
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('user', fn($uq) => $uq->where('name', 'like', "%{$search}%")->orWhere('email', 'like', "%{$search}%"))
                  ->orWhereHas('jobPosting', fn($jq) => $jq->where('title', 'like', "%{$search}%"));
            });
        }
        return response()->json([
            'success' => true,
            'applications' => $query->latest()->paginate(20),
        ]);
    }

    public function subscriptions(Request $request)
    {
        $query = \App\Models\Subscription::with(['user.company', 'pricingPlan']);
        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }
        return response()->json([
            'success' => true,
            'subscriptions' => $query->latest()->paginate(20),
        ]);
    }

    public function sendNotification(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'message' => 'required|string|max:2000',
            'target' => 'required|in:candidate,employer,both',
        ]);

        $usersQuery = \App\Models\User::query();
        if ($validated['target'] !== 'both') {
            $usersQuery->where('role', $validated['target']);
        } else {
            $usersQuery->whereIn('role', ['candidate', 'employer']);
        }

        $count = 0;
        foreach ($usersQuery->cursor() as $u) {
            \App\Models\Notification::notifyOnce(
                $u->id,
                $validated['title'],
                $validated['message'],
                'announcement',
                'admin_ann_' . md5($validated['title'] . $validated['message'])
            );
            $count++;
        }

        \App\Models\AuditLog::record($request->user()->id, 'send_announcement', 'notification', null, [
            'target' => $validated['target'],
            'recipients' => $count,
        ]);

        return response()->json(['success' => true, 'recipients_notified' => $count]);
    }

    public function reports(Request $request)
    {
        $from = $request->input('from');
        $to = $request->input('to');

        $applyDate = function ($q) use ($from, $to) {
            if ($from) $q->whereDate('created_at', '>=', $from);
            if ($to) $q->whereDate('created_at', '<=', $to);
            return $q;
        };

        $reports = [
            'candidates_registered' => $applyDate(\App\Models\User::where('role', 'candidate'))->count(),
            'employers_registered' => $applyDate(\App\Models\User::where('role', 'employer'))->count(),
            'jobs_posted' => $applyDate(JobPosting::query())->count(),
            'jobs_active' => $applyDate(JobPosting::where('status', 'active'))->count(),
            'applications_total' => $applyDate(\App\Models\JobApplication::query())->count(),
            'hired_total' => $applyDate(\App\Models\JobApplication::where('status', 'hired'))->count(),
            'verified_revenue' => (float) $applyDate(Order::where('status', 'paid'))->sum('amount'),
        ];

        if ($request->input('export') === 'csv') {
            $csv = "Metric,Value\n";
            foreach ($reports as $k => $v) {
                $csv .= "{$k},{$v}\n";
            }
            return response($csv, 200, [
                'Content-Type' => 'text/csv',
                'Content-Disposition' => 'attachment; filename="deliverhire-admin-report.csv"',
            ]);
        }

        return response()->json([
            'success' => true,
            'reports' => $reports,
        ]);
    }

    public function auditLogs(Request $request)
    {
        $query = \App\Models\AuditLog::with('admin:id,name,email');
        if ($action = $request->input('action')) {
            $query->where('action', $action);
        }
        return response()->json([
            'success' => true,
            'audit_logs' => $query->latest()->paginate(25),
        ]);
    }
}

