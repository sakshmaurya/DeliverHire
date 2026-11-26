<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CandidateProfile;
use App\Models\JobPosting;
use App\Models\JobApplication;
use App\Models\SavedJob;
use Illuminate\Http\Request;

class CandidateController extends Controller
{
    /**
     * Candidate Dashboard
     */
    public function dashboard(Request $request)
    {
        $user = $request->user();
        $profile = $user->candidateProfile;

        if (!$profile) {
            $profile = CandidateProfile::create([
                'user_id' => $user->id,
                'full_name' => $user->name,
                'current_city' => 'Delhi-NCR',
                'has_bike' => true,
                'has_driving_licence' => true,
                'has_smartphone' => true,
            ]);
        }

        $appliedJobsCount = JobApplication::where('user_id', $user->id)->count();
        $shortlistedCount = JobApplication::where('user_id', $user->id)->where('status', 'shortlisted')->count();
        $savedJobsCount = SavedJob::where('user_id', $user->id)->count();

        // Recommended jobs in candidate's city
        $recommendedJobs = JobPosting::with('company')
            ->where('status', 'active')
            ->where('city', $profile->current_city)
            ->latest()
            ->take(4)
            ->get();

        // Recent applications
        $recentApplications = JobApplication::with(['jobPosting.company'])
            ->where('user_id', $user->id)
            ->latest()
            ->take(5)
            ->get();

        return response()->json([
            'success' => true,
            'profile' => $profile,
            'stats' => [
                'applied_jobs' => $appliedJobsCount,
                'shortlisted' => $shortlistedCount,
                'saved_jobs' => $savedJobsCount,
                'profile_completion' => 90,
            ],
            'recommended_jobs' => $recommendedJobs,
            'recent_applications' => $recentApplications,
        ]);
    }

    /**
     * Update Profile
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();
        $profile = $user->candidateProfile;

        $validated = $request->validate([
            'full_name' => 'sometimes|required|string|max:255',
            'alternate_phone' => 'nullable|string',
            'gender' => 'nullable|string',
            'current_city' => 'sometimes|required|string',
            'preferred_locality' => 'nullable|string',
            'highest_education' => 'nullable|string',
            'experience_months' => 'nullable|integer',
            'has_bike' => 'sometimes|required|boolean',
            'vehicle_type' => 'nullable|string',
            'has_driving_licence' => 'sometimes|required|boolean',
            'driving_licence_number' => 'nullable|string',
            'has_smartphone' => 'sometimes|required|boolean',
            'preferred_shift' => 'nullable|string',
            'expected_salary_min' => 'nullable|integer',
            'is_immediate_joiner' => 'sometimes|required|boolean',
            'preferred_categories' => 'nullable|string',
            'bio' => 'nullable|string',
        ]);

        $profile->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Profile updated successfully',
            'profile' => $profile,
        ]);
    }

    /**
     * My Applications
     */
    public function applications(Request $request)
    {
        $applications = JobApplication::with(['jobPosting.company', 'jobPosting.category'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'applications' => $applications,
        ]);
    }

    /**
     * Saved Jobs
     */
    public function savedJobs(Request $request)
    {
        $saved = SavedJob::with(['jobPosting.company', 'jobPosting.category'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'saved_jobs' => $saved,
        ]);
    }
}

