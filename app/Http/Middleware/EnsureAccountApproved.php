<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAccountApproved
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        // Skip check for admin users
        if ($user && $user->role === 'admin') {
            return $next($request);
        }

        // Allow rejected users to access profile page to see rejection reason
        if ($user && $user->status === 'rejected' && $request->routeIs('member.profile')) {
            return $next($request);
        }

        // Redirect to waiting page if account not approved
        if ($user && $user->status !== 'approved') {
            return redirect()->route('member.waiting');
        }

        return $next($request);
    }
}
