<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => [
                'required', 
                'confirmed', 
                Rules\Password::min(8) // Minimal 8 karakter saja
            ],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'member', // Default role for new registrations
            'status' => 'pending', // Require admin approval
        ]);

        event(new Registered($user));

        // Only auto-login if user is not already authenticated
        // This prevents admin from being logged out when registering new members
        if (!Auth::check()) {
            Auth::login($user);
            
            // Redirect new user to waiting page (pending approval)
            return redirect()->route('member.waiting');
        }

        // If already logged in (e.g., admin registering a member)
        // Stay logged in as current user and redirect back
        return back()->with('success', 'Member baru berhasil didaftarkan. Silakan verifikasi akun di menu Verifikasi Akun.');
    }
}
