<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobPosting;
use App\Models\JobApplication;
use App\Models\SavedJob;
use Illuminate\Http\Request;

class JobController extends Controller
{
    /**
     * List jobs with rich delivery-first filters
     */
    public function index(Request $request)
    {
        $query = JobPosting::with(['company', 'category'])
            ->where('status', 'active');

        // Search query
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('city', 'like', "%{$search}%")
                  ->orWhere('area_locality', 'like', "%{$search}%")
                  ->orWhereHas('company', function ($cq) use ($search) {
                      $cq->where('company_name', 'like', "%{$search}%");
                  });
            });
        }

        // Location filters: explicit "All India" returns nationwide; otherwise filter by city/state, defaulting to Mumbai if neither is provided
        $city = $request->input('city');
        $state = $request->input('state');
        if ($city && strcasecmp($city, 'All India') !== 0) {
            $query->where('city', $city);
        } elseif ($state && strcasecmp($state, 'All India') !== 0) {
            $query->where('state', $state);
        } elseif (!$city && !$state) {
            $query->where('city', config('app.default_city', 'Mumbai'));
        }

        // Locality
        if ($locality = $request->input('locality')) {
            $query->where('area_locality', 'like', "%{$locality}%");
        }

        // Category filter
        if ($categorySlug = $request->input('category')) {
            $query->whereHas('category', function ($q) use ($categorySlug) {
                $q->where('slug', $categorySlug);
            });
        }

        // Shift type
        if ($shift = $request->input('shift')) {
            $query->where('shift_type', $shift);
        }

        // Vehicle required
        if ($request->has('two_wheeler_required')) {
            $query->where('two_wheeler_required', $request->boolean('two_wheeler_required'));
        }

        // Min Salary
        if ($minSalary = $request->input('min_salary')) {
            $query->where('max_salary', '>=', intval($minSalary));
        }

        // Fuel Allowance flag
        if ($request->boolean('has_fuel_allowance')) {
            $query->whereNotNull('fuel_allowance_details');
        }

        // Featured jobs on top
        $query->orderBy('is_featured', 'desc')->latest();

        $jobs = $query->paginate($request->input('per_page', 12));

        return response()->json([
            'success' => true,
            'data' => $jobs->items(),
            'current_page' => $jobs->currentPage(),
            'last_page' => $jobs->lastPage(),
            'total' => $jobs->total(),
        ]);
    }

    /**
     * Job Details
     */
    public function show($id)
    {
        $job = JobPosting::with(['company', 'category', 'subcategory'])->findOrFail($id);
        
        // Increment view count
        $job->increment('views_count');

        // Similar jobs
        $similarJobs = JobPosting::with('company')
            ->where('id', '!=', $job->id)
            ->where('status', 'active')
            ->where(function ($q) use ($job) {
                $q->where('city', $job->city)
                  ->orWhere('category_id', $job->category_id);
            })
            ->take(3)
            ->get();

        return response()->json([
            'success' => true,
            'job' => $job,
            'similar_jobs' => $similarJobs,
        ]);
    }

    /**
     * Candidate Apply to Job
     */
    public function apply(Request $request, $id)
    {
        $user = $request->user();
        if ($user->role !== 'candidate') {
            return response()->json([
                'success' => false,
                'message' => 'Only job seeker accounts can apply to jobs',
            ], 403);
        }

        $job = JobPosting::findOrFail($id);

        $existing = JobApplication::where('job_posting_id', $job->id)
            ->where('user_id', $user->id)
            ->first();

        if ($existing) {
            return response()->json([
                'success' => false,
                'message' => 'You have already applied for this position.',
            ], 422);
        }

        $application = JobApplication::create([
            'job_posting_id' => $job->id,
            'user_id' => $user->id,
            'cover_note' => $request->input('cover_note', 'Immediate joiner with two wheeler and driving licence.'),
            'status' => 'applied',
        ]);

        $job->increment('applications_count');

        return response()->json([
            'success' => true,
            'message' => 'Application submitted successfully! The recruiter will review your profile.',
            'application' => $application,
        ], 201);
    }

    /**
     * Save / Bookmark Job
     */
    public function toggleSave(Request $request, $id)
    {
        $user = $request->user();
        $job = JobPosting::findOrFail($id);

        $saved = SavedJob::where('user_id', $user->id)
            ->where('job_posting_id', $job->id)
            ->first();

        if ($saved) {
            $saved->delete();
            return response()->json([
                'success' => true,
                'is_saved' => false,
                'message' => 'Job removed from bookmarks',
            ]);
        }

        SavedJob::create([
            'user_id' => $user->id,
            'job_posting_id' => $job->id,
        ]);

        return response()->json([
            'success' => true,
            'is_saved' => true,
            'message' => 'Job saved to bookmarks',
        ]);
    }
}

