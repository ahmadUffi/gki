<?php

use App\Http\Controllers\LandingPageController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Member\FamilyHubController;
use App\Http\Controllers\Admin\AdminFamilyHubController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

// ─── PUBLIC LANDING PAGE ROUTES ──────────────────────────────────────────────
// Root - Landing Page (accessible by all, including logged-in members)
Route::get('/', function () {
    // Only redirect admin to dashboard
    if (auth()->check() && auth()->user()->role === 'admin') {
        return redirect()->route('admin.dashboard');
    }
    
    // Member (pending/rejected/approved) and guests can access landing page
    return app(LandingPageController::class)->index();
})->name('home');

// Landing page route (no redirect, accessible by everyone including admin)
Route::get('/beranda', function () {
    return app(LandingPageController::class)->index();
})->name('landing');

// ─── Profil ──────────────────────────────────────────────────────────────────
Route::prefix('profil')->name('profil.')->group(function () {
    Route::get('/visi', [LandingPageController::class, 'visiMisi'])->name('visi');
    Route::get('/sejarah', [LandingPageController::class, 'sejarah'])->name('sejarah');
});

// ─── Organisasi ──────────────────────────────────────────────────────────────
Route::prefix('organisasi')->name('organisasi.')->group(function () {
    Route::get('/struktur', [LandingPageController::class, 'strukturOrganisasi'])->name('struktur');
});
 
// ─── Warta (Public) ──────────────────────────────────────────────────────────
Route::get('/warta/download', [LandingPageController::class, 'downloadWarta'])->name('warta.download');

// ─── Layanan Submit (Member, requires auth) ──────────────────────────────────
Route::middleware(['auth', 'member', 'approved'])->group(function () {
    Route::post('/layanan/katekisasi/submit', [\App\Http\Controllers\Member\MemberLayananController::class, 'storeKatekisasi'])->name('layanan.katekisasi.submit');
    Route::post('/layanan/atestasi/submit', [\App\Http\Controllers\Member\MemberLayananController::class, 'storeAtestasi'])->name('layanan.atestasi.submit');
});

// ─── Layanan (Public) ────────────────────────────────────────────────────────
Route::get('/layanan/katekisasi', [LandingPageController::class, 'katekisasi'])->name('layanan.katekisasi');
Route::get('/layanan/atestasi', [LandingPageController::class, 'atestasi'])->name('layanan.atestasi');

// ─── Donasi ──────────────────────────────────────────────────────────────────
Route::get('/donasi', [\App\Http\Controllers\LandingPageController::class, 'donasi'])->name('donasi');
 
// ─── Berita (Public) ─────────────────────────────────────────────────────────
Route::get('/berita',       fn () => inertia('Berita/Index'))->name('berita.index');
Route::get('/berita/{slug}', fn (string $slug) => inertia('Berita/Show', ['slug' => $slug]))->name('berita.show');
 
// ─── Agenda (Public) ─────────────────────────────────────────────────────────
Route::get('/agenda', [LandingPageController::class, 'agendaList'])->name('agenda.index');

// ─── ADMIN ROUTES (Protected with admin middleware) ─────────────────────────
Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index'])->name('dashboard');

    // Account Verification (must be before resource to avoid route conflict)
    Route::prefix('members')->name('members.')->group(function () {
        Route::get('/account-verification', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'accountIndex'])->name('account-verification');
        Route::get('/account-verification/{id}', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'accountShow'])->name('account-verification.show');
        Route::post('/account-verification/{id}/approve', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'accountApprove'])->name('account-verification.approve');
        Route::post('/account-verification/{id}/reject', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'accountReject'])->name('account-verification.reject');
        
        // Profile Verification
        Route::get('/profile-verification', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'profileIndex'])->name('profile-verification');
        Route::get('/profile-verification/{id}', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'profileShow'])->name('profile-verification.show');
        Route::post('/profile-verification/{id}/approve', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'profileApprove'])->name('profile-verification.approve');
        Route::post('/profile-verification/{id}/reject', [\App\Http\Controllers\Admin\MemberVerificationController::class, 'profileReject'])->name('profile-verification.reject');
    });

    // Members Management
    Route::resource('members', \App\Http\Controllers\Admin\MemberController::class);

    // Atestasi Management
    Route::resource('atestasi', \App\Http\Controllers\Admin\AtestasiController::class);
    Route::post('atestasi/{id}/approve', [\App\Http\Controllers\Admin\AtestasiController::class, 'approve'])->name('atestasi.approve');
    Route::post('atestasi/{id}/reject', [\App\Http\Controllers\Admin\AtestasiController::class, 'reject'])->name('atestasi.reject');

    // Katekisasi Management
    Route::get('katekisasi/search-members', [\App\Http\Controllers\Admin\KatekisasiController::class, 'searchMembers'])->name('katekisasi.search-members');
    Route::resource('katekisasi', \App\Http\Controllers\Admin\KatekisasiController::class);
    Route::post('katekisasi/{id}/approve', [\App\Http\Controllers\Admin\KatekisasiController::class, 'approve'])->name('katekisasi.approve');
    Route::post('katekisasi/{id}/reject', [\App\Http\Controllers\Admin\KatekisasiController::class, 'reject'])->name('katekisasi.reject');

    // Ibadah Management
    Route::prefix('ibadah')->name('ibadah.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('Admin/Ibadah/Index');
        })->name('index');
    });

    // Warta Management
    Route::resource('warta', \App\Http\Controllers\Admin\WartaController::class);

    // Agenda Management
    Route::resource('agenda', \App\Http\Controllers\Admin\AgendaController::class);

    // Pendeta Management
    Route::resource('pendeta', \App\Http\Controllers\Admin\PendetaController::class);
    Route::post('pendeta/{id}/move-up', [\App\Http\Controllers\Admin\PendetaController::class, 'moveUp'])->name('pendeta.move-up');
    Route::post('pendeta/{id}/move-down', [\App\Http\Controllers\Admin\PendetaController::class, 'moveDown'])->name('pendeta.move-down');

    // Visi Misi Management (Management Content)
    Route::resource('visi-misi', \App\Http\Controllers\Admin\VisiMisiController::class);
    Route::post('visi-misi/{id}/move-up', [\App\Http\Controllers\Admin\VisiMisiController::class, 'moveUp'])->name('visi-misi.move-up');
    Route::post('visi-misi/{id}/move-down', [\App\Http\Controllers\Admin\VisiMisiController::class, 'moveDown'])->name('visi-misi.move-down');

    // Settings Management
    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/homepage', [\App\Http\Controllers\Admin\SettingsController::class, 'showHomepage'])->name('homepage');
        Route::post('/homepage', [\App\Http\Controllers\Admin\SettingsController::class, 'updateHomepage'])->name('homepage.update');
        Route::get('/donation', [\App\Http\Controllers\Admin\SettingsController::class, 'showDonation'])->name('donation');
        Route::post('/donation', [\App\Http\Controllers\Admin\SettingsController::class, 'updateDonation'])->name('donation.update');
        Route::get('/page-thumbnails', [\App\Http\Controllers\Admin\SettingsController::class, 'showPageThumbnails'])->name('page-thumbnails');
        Route::post('/page-thumbnails', [\App\Http\Controllers\Admin\SettingsController::class, 'updatePageThumbnails'])->name('page-thumbnails.update');
        Route::get('/footer', [\App\Http\Controllers\Admin\SettingsController::class, 'showFooter'])->name('footer');
        Route::post('/footer', [\App\Http\Controllers\Admin\SettingsController::class, 'updateFooter'])->name('footer.update');
        Route::get('/appearance', [\App\Http\Controllers\Admin\SettingsController::class, 'showAppearance'])->name('appearance');
        Route::post('/appearance', [\App\Http\Controllers\Admin\SettingsController::class, 'updateAppearance'])->name('appearance.update');
        
        // Bank Account Management
        Route::post('/bank-accounts', [\App\Http\Controllers\Admin\BankAccountController::class, 'store'])->name('bank-accounts.store');
        Route::put('/bank-accounts/{id}', [\App\Http\Controllers\Admin\BankAccountController::class, 'update'])->name('bank-accounts.update');
        Route::delete('/bank-accounts/{id}', [\App\Http\Controllers\Admin\BankAccountController::class, 'destroy'])->name('bank-accounts.destroy');
    });

    // Family Hub Verification
    Route::get('/family-hub', [AdminFamilyHubController::class, 'index'])->name('family-hub.index');
    Route::post('/family-hub/{userId}/{idx}/approve', [AdminFamilyHubController::class, 'approve'])->name('family-hub.approve');
    Route::post('/family-hub/{userId}/{idx}/reject', [AdminFamilyHubController::class, 'reject'])->name('family-hub.reject');

    // Events Management - Resource Routes
    Route::resource('events', \App\Http\Controllers\Admin\EventController::class);
    
    // Event Detail Pages
    Route::prefix('events/{eventId}')->name('events.')->group(function () {
        // VIP Guest Management API
        Route::post('/vip-guests', [\App\Http\Controllers\Admin\VIPGuestController::class, 'store'])->name('vip-guests.store');
        
        // VIP Guest Bulk Operations (MUST BE BEFORE {id} routes!)
        Route::post('/vip-guests/import', [\App\Http\Controllers\Admin\VIPGuestBulkController::class, 'importExcel'])->name('vip-guests.import');
        Route::delete('/vip-guests/delete-all', [\App\Http\Controllers\Admin\VIPGuestBulkController::class, 'deleteAll'])->name('vip-guests.delete-all');
        Route::get('/vip-guests/export', [\App\Http\Controllers\Admin\VIPGuestBulkController::class, 'exportExcel'])->name('vip-guests.export');
        Route::get('/vip-guests/template', [\App\Http\Controllers\Admin\VIPGuestBulkController::class, 'downloadTemplate'])->name('vip-guests.template');
        
        // VIP Guest CRUD (with {id} parameter - MUST BE AFTER specific routes!)
        Route::put('/vip-guests/{id}', [\App\Http\Controllers\Admin\VIPGuestController::class, 'update'])->name('vip-guests.update');
        Route::delete('/vip-guests/{id}', [\App\Http\Controllers\Admin\VIPGuestController::class, 'destroy'])->name('vip-guests.destroy');
        
        // Regular Guest Management API
        Route::post('/regular-guests', [\App\Http\Controllers\Admin\RegularGuestController::class, 'store'])->name('regular-guests.store');
        Route::delete('/regular-guests/{id}', [\App\Http\Controllers\Admin\RegularGuestController::class, 'destroy'])->name('regular-guests.destroy');
        
        // RFID Check-in API
        Route::post('/rfid-checkin', [\App\Http\Controllers\Admin\RFIDCheckInController::class, 'checkIn'])->name('rfid-checkin');
    });
});

// ─── MEMBER ROUTES ───────────────────────────────────────────────────────────
Route::middleware(['auth', 'member'])->prefix('member')->name('member.')->group(function () {
    Route::get('/waiting', function () {
        // Redirect approved users to profile
        if (auth()->user()->status === 'approved') {
            return redirect()->route('member.dashboard');
        }
        return Inertia::render('Member/WaitingApproval');
    })->name('waiting');
    
    // API endpoint to check approval status (no redirect)
    Route::get('/check-approval', function () {
        return response()->json([
            'user' => auth()->user()->only(['id', 'full_name', 'status', 'account_approved_at', 'rejection_reason', 'msg_validation'])
        ]);
    })->name('check-approval');
    
    // Update basic info (for rejected accounts to resubmit) - OUTSIDE approved middleware
    Route::put('/profile/basic-info', [\App\Http\Controllers\Member\ProfileController::class, 'updateBasicInfo'])->name('profile.update-basic-info');
    
    // Profile routes - require account approval
    Route::middleware('approved')->group(function () {
        // Member dashboard menus
        Route::get('/dashboard', [\App\Http\Controllers\Member\MemberAreaController::class, 'dashboard'])->name('dashboard');
        Route::get('/family', [\App\Http\Controllers\Member\MemberAreaController::class, 'family'])->name('family');
        Route::get('/services', [\App\Http\Controllers\Member\MemberAreaController::class, 'services'])->name('services');
        Route::get('/ibadah', [\App\Http\Controllers\Member\MemberAreaController::class, 'ibadah'])->name('ibadah');
        Route::get('/directory', [\App\Http\Controllers\Member\MemberAreaController::class, 'directory'])->name('directory');

        Route::get('/profile', [\App\Http\Controllers\Member\ProfileController::class, 'index'])->name('profile');
        Route::get('/profile/data', [\App\Http\Controllers\Member\ProfileController::class, 'getProfile'])->name('profile.data');
        Route::post('/profile', [\App\Http\Controllers\Member\ProfileController::class, 'store'])->name('profile.store');
        Route::put('/profile', [\App\Http\Controllers\Member\ProfileController::class, 'update'])->name('profile.update');

        // Family Hub
        Route::get('/family/search', [FamilyHubController::class, 'search'])->name('family.search');
        Route::post('/family', [FamilyHubController::class, 'store'])->name('family.store');
        Route::put('/family/{idx}/biodata', [FamilyHubController::class, 'updateBiodata'])->name('family.biodata');
        Route::delete('/family/{idx}', [FamilyHubController::class, 'destroy'])->name('family.destroy');

        // Pengajuan Layanan Routes
        Route::prefix('pengajuan-layanan')->name('pengajuan-layanan.')->group(function () {
            // Main pengajuan layanan page
            Route::get('/', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'index'])->name('index');
            
            // Atestasi routes
            Route::prefix('atestasi')->name('atestasi.')->group(function () {
                Route::get('/', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'atestasiList'])->name('index');
                Route::get('/create', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'atestasiCreate'])->name('create');
                Route::post('/', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'atestasiStore'])->name('store');
                Route::put('/{id}', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'atestasiUpdate'])->name('update');
            });
            
            // Katekisasi routes
            Route::prefix('katekisasi')->name('katekisasi.')->group(function () {
                Route::get('/', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'katekisasiList'])->name('index');
                Route::get('/create', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'katekisasiCreate'])->name('create');
                Route::post('/', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'katekisasiStore'])->name('store');
                Route::put('/{id}', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'katekisasiUpdate'])->name('update');
            });
            
            // Download PDF route
            Route::get('/{type}/{id}/download', [\App\Http\Controllers\Member\PengajuanLayananController::class, 'downloadPdf'])->name('download');
        });
    });
});

// ─── LEGACY ROUTES (Redirect to new structure) ──────────────────────────────
Route::get('/dashboard', function () {
    return redirect()->route('admin.dashboard');
});

Route::get('/members', function () {
    return redirect()->route('admin.members.index');
});

Route::get('/members/create', function () {
    return redirect()->route('admin.members.create');
});

Route::get('/atestasi', function () {
    return redirect()->route('admin.atestasi.index');
});

Route::get('/ibadah', function () {
    return redirect()->route('admin.ibadah.index');
});

Route::get('/warta', function () {
    return redirect()->route('admin.warta.index');
});

Route::get('/events', function () {
    return redirect()->route('admin.events.index');
});

require __DIR__.'/auth.php';
