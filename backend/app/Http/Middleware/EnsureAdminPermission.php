<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminPermission
{
    private const PERMISSION_MAP = [
        'super_admin' => ['*'],
        'admin' => [
            'employers', 'jobs', 'applications', 'categories',
            'pricing', 'subscriptions', 'orders', 'reports',
            'enquiries', 'faqs', 'notifications',
        ], // Full operational access, excluding super_admin-only audit logs
        'job_moderator' => ['jobs', 'applications', 'categories'],
        'employer_verifier' => ['employers'],
        'finance_admin' => ['pricing', 'subscriptions', 'orders', 'reports'],
        'support_admin' => ['enquiries', 'faqs', 'notifications'],
    ];

    public function handle(Request $request, Closure $next, string $permission): Response
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['success' => false, 'message' => 'Unauthenticated.'], 401);
        }

        $role = $user->admin_role ?? $user->role;
        $allowed = self::PERMISSION_MAP[$role] ?? [];

        if (!in_array('*', $allowed, true) && !in_array($permission, $allowed, true)) {
            return response()->json([
                'success' => false,
                'message' => "Forbidden: '{$permission}' permission required.",
            ], 403);
        }

        return $next($request);
    }
}

