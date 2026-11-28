<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobPosting;
use App\Models\JobApplication;
use App\Models\CandidateProfile;
use App\Models\PricingPlan;
use App\Models\Order;
use App\Models\Subscription;
use App\Models\Company;
use App\Models\Interview;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class EmployerController extends Controller
{
    /**
     * Employer Dashboard KPIs
     */
    public function dashboard(Request $request)
    {
        $user = $request->user();
        $company = $user->company;

        if (!$company) {
            $company = Company::create([
                'user_id' => $user->id,
                'company_name' => $user->name . ' Logistics',
                'slug' => Str::slug($user->name) . '-' . rand(100, 999),
                'city' => $request->input('city') ?? $user->city ?? config('app.default_city', 'Mumbai'),
            ]);
        }

        $jobs = JobPosting::where('company_id', $company->id)->get();
        $jobIds = $jobs->pluck('id');

        $activeJobsCount = $jobs->where('status', 'active')->count();
        $totalVacancies = $jobs->sum('vacancies');
        $totalApplications = JobApplication::whereIn('job_posting_id', $jobIds)->count();
        $shortlistedCount = JobApplication::whereIn('job_posting_id', $jobIds)->where('status', 'shortlisted')->count();

        // Recent applications
        $recentApplications = JobApplication::with(['jobPosting', 'user.candidateProfile'])
            ->whereIn('job_posting_id', $jobIds)
            ->latest()
            ->take(5)
            ->get();

        // Active subscription / credits
        $subscription = Subscription::with('pricingPlan')
            ->where('user_id', $user->id)
            ->where('status', 'active')
            ->where('expires_at', '>', now())
            ->latest()
            ->first();

        return response()->json([
            'success' => true,
            'company' => $company,
            'stats' => [
                'active_jobs' => $activeJobsCount,
                'total_vacancies' => $totalVacancies,
                'total_applicants' => $totalApplications,
                'shortlisted_candidates' => $shortlistedCount,
                'job_posts_remaining' => $subscription ? $subscription->job_posts_remaining : 0,
                'candidate_unlocks_remaining' => $subscription ? $subscription->candidate_unlocks_remaining : 0,
                'whatsapp_alerts_remaining' => $subscription ? $subscription->whatsapp_alerts_remaining : 0,
                'plan_name' => $subscription && $subscription->pricingPlan ? $subscription->pricingPlan->name : 'No Active Plan',
            ],
            'recent_applications' => $recentApplications,
        ]);
    }

    /**
     * List Employer's Jobs
     */
    public function jobs(Request $request)
    {
        $company = $request->user()->company;
        if (!$company) {
            return response()->json(['success' => true, 'data' => []]);
        }

        $query = JobPosting::with(['category', 'subcategory'])
            ->where('company_id', $company->id);

        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }

        $jobs = $query->withCount('applications')->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $jobs,
        ]);
    }

    /**
     * Create Delivery Job
     */
    public function storeJob(Request $request)
    {
        $user = $request->user();
        $company = $user->company;

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:job_categories,id',
            'subcategory_id' => 'nullable|exists:job_subcategories,id',
            'description' => 'required|string',
            'city' => 'required|string|max:100',
            'area_locality' => 'required|string|max:255',
            'pincode' => 'nullable|string|max:10',
            'vacancies' => 'required|integer|min:1',
            'salary_type' => 'required|string|in:monthly,per_delivery,hourly',
            'min_salary' => 'required|integer|min:0',
            'max_salary' => 'required|integer|gte:min_salary',
            'per_delivery_amount' => 'nullable|numeric',
            'fuel_allowance_details' => 'nullable|string',
            'incentives_details' => 'nullable|string',
            'employment_type' => 'required|string',
            'shift_type' => 'required|string',
            'working_hours' => 'required|string',
            'weekly_off_days' => 'required|string',
            'min_experience' => 'required|string',
            'min_education' => 'required|string',
            'two_wheeler_required' => 'required|boolean',
            'driving_licence_required' => 'required|boolean',
            'vehicle_ownership' => 'required|string',
            'smartphone_required' => 'required|boolean',
            'joining_timeline' => 'required|string',
            'contact_person' => 'nullable|string',
            'contact_phone' => 'nullable|string',
            'contact_whatsapp' => 'nullable|string',
            'status' => 'nullable|in:active,draft',
        ]);

        $job = JobPosting::create(array_merge($validated, [
            'company_id' => $company->id,
            'slug' => Str::slug($validated['title']) . '-' . rand(1000, 9999),
            'status' => $validated['status'] ?? 'active',
        ]));

        // Decrement job post credit if subscription exists
        $subscription = Subscription::where('user_id', $user->id)
            ->where('status', 'active')
            ->where('job_posts_remaining', '>', 0)
            ->first();

        if ($subscription) {
            $subscription->decrement('job_posts_remaining');
        }

        return response()->json([
            'success' => true,
            'message' => 'Delivery job posted successfully! It is now live on DeliverHire.',
            'job' => $job,
        ], 201);
    }

    /**
     * Update Job
     */
    public function updateJob(Request $request, $id)
    {
        $company = $request->user()->company;
        $job = JobPosting::where('company_id', $company->id)->findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'city' => 'sometimes|required|string|max:100',
            'area_locality' => 'sometimes|required|string|max:255',
            'vacancies' => 'sometimes|required|integer|min:1',
            'min_salary' => 'sometimes|required|integer|min:0',
            'max_salary' => 'sometimes|required|integer|gte:min_salary',
            'fuel_allowance_details' => 'nullable|string',
            'incentives_details' => 'nullable|string',
            'shift_type' => 'sometimes|required|string',
            'two_wheeler_required' => 'sometimes|required|boolean',
            'driving_licence_required' => 'sometimes|required|boolean',
            'status' => 'sometimes|required|in:active,paused,draft,closed',
        ]);

        $job->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Job details updated successfully',
            'job' => $job,
        ]);
    }

    /**
     * Toggle status (active, paused, closed)
     */
    public function toggleJobStatus(Request $request, $id)
    {
        $company = $request->user()->company;
        $job = JobPosting::where('company_id', $company->id)->findOrFail($id);

        $status = $request->input('status');
        if (!in_array($status, ['active', 'paused', 'closed'])) {
            return response()->json(['success' => false, 'message' => 'Invalid status'], 422);
        }

        $job->update(['status' => $status]);

        return response()->json([
            'success' => true,
            'message' => 'Job status changed to ' . ucfirst($status),
            'job' => $job,
        ]);
    }

    /**
     * Delete Job
     */
    public function destroyJob(Request $request, $id)
    {
        $company = $request->user()->company;
        $job = JobPosting::where('company_id', $company->id)->findOrFail($id);
        $job->delete();

        return response()->json([
            'success' => true,
            'message' => 'Job deleted successfully',
        ]);
    }

    /**
     * View Applicants for a Job
     */
    public function jobApplicants(Request $request, $id)
    {
        $company = $request->user()->company;
        $job = JobPosting::where('company_id', $company->id)->findOrFail($id);

        $query = JobApplication::with(['user.candidateProfile'])
            ->where('job_posting_id', $job->id);

        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }

        $applicants = $query->latest()->get();

        return response()->json([
            'success' => true,
            'job' => $job,
            'applicants' => $applicants,
        ]);
    }

    /**
     * Update Applicant Status (Shortlist, Hire, Reject)
     */
    public function updateApplicationStatus(Request $request, $id)
    {
        $company = $request->user()->company;
        $application = JobApplication::whereHas('jobPosting', function ($q) use ($company) {
            $q->where('company_id', $company->id);
        })->findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|in:applied,viewed,shortlisted,interview_scheduled,rejected,hired',
            'recruiter_notes' => 'nullable|string',
            'interview_at' => 'nullable|date',
        ]);

        $application->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Applicant marked as ' . str_replace('_', ' ', $validated['status']),
            'application' => $application,
        ]);
    }

    /**
     * Candidate Talent Pool Search (Verified delivery boys)
     */
    public function candidateDatabase(Request $request)
    {
        $query = CandidateProfile::with('user');

        if ($city = $request->input('city')) {
            $query->where('current_city', $city);
        }

        if ($request->has('has_bike')) {
            $query->where('has_bike', $request->boolean('has_bike'));
        }

        if ($request->has('has_driving_licence')) {
            $query->where('has_driving_licence', $request->boolean('has_driving_licence'));
        }

        if ($shift = $request->input('preferred_shift')) {
            $query->where('preferred_shift', $shift);
        }

        $candidates = $query->latest()->paginate(15);

        return response()->json([
            'success' => true,
            'candidates' => $candidates->items(),
            'total' => $candidates->total(),
        ]);
    }

    /**
     * Create Order & Upgrade Plan
     */
    public function createOrder(Request $request)
    {
        $user = $request->user();
        $validated = $request->validate([
            'pricing_plan_id' => 'required|exists:pricing_plans,id',
            'city' => 'nullable|string',
            'payment_method' => 'nullable|string',
        ]);

        $plan = PricingPlan::findOrFail($validated['pricing_plan_id']);
        $taxAmount = intval($plan->price * 0.18);
        $totalAmount = $plan->price + $taxAmount;

        $order = Order::create([
            'user_id' => $user->id,
            'pricing_plan_id' => $plan->id,
            'order_number' => 'ORD-DH-' . strtoupper(Str::random(8)),
            'amount' => $plan->price,
            'tax_amount' => $taxAmount,
            'total_amount' => $totalAmount,
            'city' => $validated['city'] ?? 'Delhi-NCR',
            'status' => 'completed', // Instant mock checkout for turnkey functionality
            'payment_method' => $validated['payment_method'] ?? 'UPI (Instant Demo)',
            'transaction_id' => 'tx_' . substr(md5(uniqid()), 0, 12),
        ]);

        // Provision subscription
        $subscription = Subscription::create([
            'user_id' => $user->id,
            'pricing_plan_id' => $plan->id,
            'order_id' => $order->id,
            'job_posts_remaining' => $plan->job_posts_count,
            'candidate_unlocks_remaining' => $plan->candidate_unlocks,
            'whatsapp_alerts_remaining' => $plan->whatsapp_alerts_count,
            'starts_at' => now(),
            'expires_at' => now()->addDays($plan->validity_days),
            'status' => 'active',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Subscription activated successfully! You can now post featured jobs.',
            'order' => $order,
            'subscription' => $subscription,
        ], 201);
    }

    /**
     * Order history
     */
    public function orders(Request $request)
    {
        $orders = Order::with('pricingPlan')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'orders' => $orders,
        ]);
    }

    /**
     * Update Company Profile
     */
    public function updateCompany(Request $request)
    {
        $company = $request->user()->company;
        $validated = $request->validate([
            'company_name' => 'sometimes|required|string|max:255',
            'website' => 'nullable|string',
            'logo_url' => 'nullable|string',
            'city' => 'sometimes|required|string',
            'address' => 'nullable|string',
            'gstin' => 'nullable|string',
        ]);

        $company->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Company profile updated',
            'company' => $company,
        ]);
    }

    /**
     * Recruitment Analytics (Real tracked data only)
     */
    public function analytics(Request $request)
    {
        $company = $request->user()->company;
        if (!$company) {
            return response()->json([
                'success' => true,
                'funnel' => [
                    'views' => 0,
                    'applications' => 0,
                    'shortlisted' => 0,
                    'interviewed' => 0,
                    'hired' => 0,
                ],
                'conversion_rate' => 0,
                'per_job_performance' => [],
            ]);
        }

        $jobs = JobPosting::where('company_id', $company->id)->get();
        $jobIds = $jobs->pluck('id');

        $totalViews = (int) $jobs->sum('views_count');
        $applications = JobApplication::whereIn('job_posting_id', $jobIds)->get();
        $totalApplications = $applications->count();
        $shortlisted = $applications->where('status', 'shortlisted')->count();
        $interviewed = Interview::where('employer_id', $request->user()->id)
            ->whereIn('status', ['scheduled', 'rescheduled', 'completed'])
            ->count();
        $hired = $applications->where('status', 'hired')->count();

        $conversionRate = $totalViews > 0 ? round(($totalApplications / $totalViews) * 100, 2) : 0;

        $perJob = $jobs->map(function ($job) use ($applications) {
            $jobApps = $applications->where('job_posting_id', $job->id);
            return [
                'id' => $job->id,
                'title' => $job->title,
                'status' => $job->status,
                'views' => (int) ($job->views_count ?? 0),
                'applications' => $jobApps->count(),
                'shortlisted' => $jobApps->where('status', 'shortlisted')->count(),
                'hired' => $jobApps->where('status', 'hired')->count(),
            ];
        })->values();

        return response()->json([
            'success' => true,
            'funnel' => [
                'views' => $totalViews,
                'applications' => $totalApplications,
                'shortlisted' => $shortlisted,
                'interviewed' => $interviewed,
                'hired' => $hired,
            ],
            'conversion_rate' => $conversionRate,
            'per_job_performance' => $perJob,
        ]);
    }

    /**
     * List Employer Interviews
     */
    public function interviews(Request $request)
    {
        $interviews = Interview::with(['jobApplication.jobPosting', 'candidate.candidateProfile'])
            ->where('employer_id', $request->user()->id)
            ->latest('scheduled_at')
            ->get();

        return response()->json(['success' => true, 'interviews' => $interviews]);
    }

    /**
     * Schedule an Interview (Supports multiple interviews per application)
     */
    public function scheduleInterview(Request $request)
    {
        $validated = $request->validate([
            'job_application_id' => 'required|exists:job_applications,id',
            'scheduled_at' => 'required|date',
            'mode' => 'required|in:online,offline,phone',
            'location_or_link' => 'nullable|string|max:500',
            'notes' => 'nullable|string|max:1000',
        ]);

        $company = $request->user()->company;
        $application = JobApplication::with('jobPosting')->findOrFail($validated['job_application_id']);

        if (!$company || $application->jobPosting->company_id !== $company->id) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }

        $interview = Interview::create([
            'job_application_id' => $application->id,
            'employer_id' => $request->user()->id,
            'candidate_id' => $application->user_id,
            'scheduled_at' => $validated['scheduled_at'],
            'mode' => $validated['mode'],
            'location_or_link' => $validated['location_or_link'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'status' => 'scheduled',
            'outcome' => 'pending',
        ]);

        $application->update(['status' => 'interview_scheduled']);

        Notification::notifyOnce(
            $application->user_id,
            'Interview Scheduled',
            "Your interview for {$application->jobPosting->title} is scheduled.",
            'interview',
            "interview_scheduled_{$interview->id}",
            '/applies'
        );

        return response()->json(['success' => true, 'interview' => $interview], 201);
    }

    /**
     * Update / Reschedule / Cancel Interview (Preserves history)
     */
    public function updateInterview(Request $request, int $id)
    {
        $interview = Interview::where('employer_id', $request->user()->id)->findOrFail($id);

        $validated = $request->validate([
            'scheduled_at' => 'sometimes|date',
            'mode' => 'sometimes|in:online,offline,phone',
            'location_or_link' => 'nullable|string|max:500',
            'notes' => 'nullable|string|max:1000',
            'status' => 'sometimes|in:scheduled,rescheduled,completed,cancelled',
            'outcome' => 'sometimes|in:pending,passed,failed,no_show',
        ]);

        $interview->update($validated);

        return response()->json(['success' => true, 'interview' => $interview]);
    }
}

