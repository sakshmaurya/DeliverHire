<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Company;
use App\Models\CandidateProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * User registration (Employer or Candidate)
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'required|string|max:20|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'required|in:employer,candidate',
            // Employer specific
            'company_name' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            // Candidate specific
            'has_bike' => 'nullable|boolean',
            'has_driving_licence' => 'nullable|boolean',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'is_verified' => true,
        ]);

        if ($validated['role'] === 'employer') {
            Company::create([
                'user_id' => $user->id,
                'company_name' => $validated['company_name'] ?? ($validated['name'] . ' Logistics'),
                'slug' => Str::slug($validated['company_name'] ?? $validated['name']) . '-' . rand(100, 999),
                'city' => $validated['city'] ?? 'Delhi-NCR',
                'state' => 'All India',
                'industry' => 'Delivery & Logistics',
                'verification_status' => 'verified',
            ]);
        } else {
            CandidateProfile::create([
                'user_id' => $user->id,
                'full_name' => $validated['name'],
                'current_city' => $validated['city'] ?? 'Delhi-NCR',
                'has_bike' => $request->boolean('has_bike', true),
                'has_driving_licence' => $request->boolean('has_driving_licence', true),
                'has_smartphone' => true,
                'is_immediate_joiner' => true,
                'expected_salary_min' => 18000,
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Registration successful',
            'token' => $token,
            'user' => $this->formatUserData($user),
        ], 201);
    }

    /**
     * Standard Login
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'login' => 'required|string', // email or phone
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['login'])
            ->orWhere('phone', $validated['login'])
            ->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email/phone or password',
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'token' => $token,
            'user' => $this->formatUserData($user),
        ]);
    }

    /**
     * Send OTP (development-ready OTP generator)
     */
    public function sendOtp(Request $request)
    {
        $request->validate([
            'phone' => 'required|string|min:10',
        ]);

        $phone = $request->input('phone');
        $otp = '123456'; // Simulated dev OTP for high reliability

        return response()->json([
            'success' => true,
            'message' => 'OTP sent successfully to ' . $phone,
            'dev_otp' => $otp, // Explicit transparent development OTP
            'notice' => 'Development mode: Use 123456 as verification code.',
        ]);
    }

    /**
     * Verify OTP & Login / Quick Register
     */
    public function verifyOtp(Request $request)
    {
        $request->validate([
            'phone' => 'required|string|min:10',
            'otp' => 'required|string',
            'role' => 'nullable|in:employer,candidate',
        ]);

        if ($request->input('otp') !== '123456') {
            return response()->json([
                'success' => false,
                'message' => 'Invalid OTP code. Please enter 123456.',
            ], 422);
        }

        $phone = $request->input('phone');
        $role = $request->input('role', 'candidate');

        $user = User::where('phone', $phone)->first();

        if (!$user) {
            // Instant onboarding
            $user = User::create([
                'name' => 'Rider ' . substr($phone, -4),
                'email' => 'user_' . $phone . '@deliverhire.local',
                'phone' => $phone,
                'password' => Hash::make(Str::random(12)),
                'role' => $role,
                'is_verified' => true,
            ]);

            if ($role === 'employer') {
                Company::create([
                    'user_id' => $user->id,
                    'company_name' => 'Fast Logistics ' . substr($phone, -4),
                    'slug' => 'fast-logistics-' . substr($phone, -4),
                    'city' => 'Delhi-NCR',
                    'industry' => 'Delivery Fleet',
                ]);
            } else {
                CandidateProfile::create([
                    'user_id' => $user->id,
                    'full_name' => $user->name,
                    'current_city' => 'Delhi-NCR',
                    'has_bike' => true,
                    'has_driving_licence' => true,
                    'has_smartphone' => true,
                ]);
            }
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Phone verified successfully',
            'token' => $token,
            'user' => $this->formatUserData($user),
        ]);
    }

    /**
     * Get Current Authenticated User
     */
    public function me(Request $request)
    {
        $user = $request->user();
        return response()->json([
            'success' => true,
            'user' => $this->formatUserData($user),
        ]);
    }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully',
        ]);
    }

    private function formatUserData(User $user)
    {
        $user->load(['company', 'candidateProfile', 'activeSubscription.pricingPlan']);
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'phone' => $user->phone,
            'role' => $user->role,
            'is_verified' => $user->is_verified,
            'company' => $user->company,
            'candidate_profile' => $user->candidateProfile,
            'subscription' => $user->activeSubscription,
        ];
    }

    public function linkCredentials(Request $request)
    {
        $user = $request->user();
        $validated = $request->validate([
            'email' => 'required|email|unique:users,email,' . $user->id,
            'password' => 'required|string|min:6',
        ]);

        $user->update([
            'email' => $validated['email'],
            'password' => bcrypt($validated['password']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Email and password linked to your account.',
            'user' => $this->formatUserResponse($user),
        ]);
    }
}

