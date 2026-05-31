<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $settingsService = app(\App\Services\SettingsService::class);
        
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->full_name,
                    'email' => $request->user()->email,
                    'role' => $request->user()->role,
                    'status' => $request->user()->status,
                    'profile' => $request->user()->memberProfile ? [
                        'birth_place' => $request->user()->memberProfile->birth_place,
                        'birth_date' => $request->user()->memberProfile->birth_date,
                        'gender' => $request->user()->memberProfile->gender,
                    ] : null,
                ] : null,
            ],
            'appearance' => $settingsService->getGroupSettings('appearance'),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'error_detail' => fn () => $request->session()->get('error_detail'),
            ],
        ];
    }
}
