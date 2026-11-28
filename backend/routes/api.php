<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\JobController;
use App\Http\Controllers\Api\PricingController;
use App\Http\Controllers\Api\EmployerController;
use App\Http\Controllers\Api\CandidateController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\PublicContentController;
use App\Http\Controllers\Api\NotificationController;

/*
|--------------------------------------------------------------------------
| API Routes - DeliverHire Platform
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {

    // 1. Authentication
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/send-otp', [AuthController::class, 'sendOtp']);
    Route::post('/auth/verify-otp', [AuthController::class, 'verifyOtp']);

    // 2. Public Platform Content
    Route::get('/jobs', [JobController::class, 'index']);
    Route::get('/jobs/{id}', [JobController::class, 'show']);
    Route::get('/pricing/plans', [PricingController::class, 'index']);
    Route::post('/pricing/calculate', [PricingController::class, 'calculate']);
    Route::get('/categories', [PublicContentController::class, 'categories']);
    Route::get('/locations', [PublicContentController::class, 'locations']);
    Route::get('/faqs', [PublicContentController::class, 'faqs']);
    Route::get('/testimonials', [PublicContentController::class, 'testimonials']);
    Route::post('/enquiries', [PublicContentController::class, 'submitEnquiry']);

    // 3. Authenticated Routes (Sanctum)
    Route::middleware('auth:sanctum')->group(function () {
        
        // Common Auth
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        // Shared Notifications
        Route::get('/notifications', [NotificationController::class, 'index']);
        Route::patch('/notifications/{id}/read', [NotificationController::class, 'markRead']);
        Route::patch('/notifications/read-all', [NotificationController::class, 'markAllRead']);

        // Candidate Endpoints
        Route::middleware('role:candidate')->prefix('candidate')->group(function () {
            Route::get('/dashboard', [CandidateController::class, 'dashboard']);
            Route::get('/profile', [CandidateController::class, 'dashboard']);
            Route::put('/profile', [CandidateController::class, 'updateProfile']);
            Route::post('/resume', [CandidateController::class, 'uploadResume']);
            Route::get('/applications', [CandidateController::class, 'applications']);
            Route::get('/saved-jobs', [CandidateController::class, 'savedJobs']);
            Route::get('/job-alerts', [CandidateController::class, 'jobAlerts']);
            Route::put('/job-alerts', [CandidateController::class, 'updateJobAlerts']);
        });

        // Job Actions for Candidates
        Route::middleware('role:candidate')->group(function () {
            Route::post('/jobs/{id}/apply', [JobController::class, 'apply']);
            Route::post('/jobs/{id}/save', [JobController::class, 'toggleSave']);
        });

        // Employer Endpoints
        Route::middleware('role:employer')->prefix('employer')->group(function () {
            Route::get('/dashboard', [EmployerController::class, 'dashboard']);
            Route::get('/analytics', [EmployerController::class, 'analytics']);
            Route::get('/interviews', [EmployerController::class, 'interviews']);
            Route::post('/interviews', [EmployerController::class, 'scheduleInterview']);
            Route::patch('/interviews/{id}', [EmployerController::class, 'updateInterview']);
            Route::get('/jobs', [EmployerController::class, 'jobs']);
            Route::post('/jobs', [EmployerController::class, 'storeJob']);
            Route::put('/jobs/{id}', [EmployerController::class, 'updateJob']);
            Route::patch('/jobs/{id}/status', [EmployerController::class, 'toggleJobStatus']);
            Route::delete('/jobs/{id}', [EmployerController::class, 'destroyJob']);
            Route::get('/jobs/{id}/applicants', [EmployerController::class, 'jobApplicants']);
            Route::patch('/applications/{id}/status', [EmployerController::class, 'updateApplicationStatus']);
            Route::get('/candidates', [EmployerController::class, 'candidateDatabase']);
            Route::post('/orders', [EmployerController::class, 'createOrder']);
            Route::get('/orders', [EmployerController::class, 'orders']);
            Route::put('/company', [EmployerController::class, 'updateCompany']);
        });

        // Admin Endpoints
        Route::middleware('role:admin')->prefix('admin')->group(function () {
            Route::get('/dashboard', [AdminController::class, 'dashboard']);
            Route::get('/employers', [AdminController::class, 'employers']);
            Route::patch('/employers/{id}/verify', [AdminController::class, 'verifyEmployer']);
            Route::get('/candidates', [AdminController::class, 'candidates']);
            Route::get('/jobs', [AdminController::class, 'jobs']);
            Route::patch('/jobs/{id}/feature', [AdminController::class, 'toggleJobFeature']);
            Route::patch('/jobs/{id}/status', [AdminController::class, 'updateJobStatus']);
            Route::get('/categories', [AdminController::class, 'categories']);
            Route::post('/categories', [AdminController::class, 'storeCategory']);
            Route::get('/pricing', [AdminController::class, 'pricingPlans']);
            Route::put('/pricing/{id}', [AdminController::class, 'updatePricingPlan']);
            Route::get('/orders', [AdminController::class, 'orders']);
            Route::get('/enquiries', [AdminController::class, 'enquiries']);
            Route::patch('/enquiries/{id}/status', [AdminController::class, 'updateEnquiryStatus']);
            Route::get('/faqs', [AdminController::class, 'faqs']);
            Route::post('/faqs', [AdminController::class, 'storeFaq']);
            Route::delete('/faqs/{id}', [AdminController::class, 'deleteFaq']);
            Route::get('/testimonials', [AdminController::class, 'testimonials']);
        });

    });

});
