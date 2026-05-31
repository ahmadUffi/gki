<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\SettingsService;
use App\Services\ImageUploadService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SettingsController extends Controller
{
    protected $settingsService;
    protected $imageUploadService;

    public function __construct(
        SettingsService $settingsService,
        ImageUploadService $imageUploadService
    ) {
        $this->settingsService = $settingsService;
        $this->imageUploadService = $imageUploadService;
    }

    /**
     * Display homepage settings form.
     */
    public function showHomepage()
    {
        $settings = $this->settingsService->getGroupSettings('homepage');
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Admin/Settings/Homepage', [
            'settings' => $settings,
            'footerSettings' => $footerSettings,
        ]);
    }

    /**
     * Update homepage settings.
     */
    public function updateHomepage(Request $request)
    {
        $validated = $request->validate([
            'hero_background' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'church_interior_photo' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'pastor_photo' => 'nullable|image|mimes:jpeg,png,webp|max:2048',
            'pastor_name' => 'required|string|max:100',
            'pastor_quote' => 'required|string|max:500',
            'pastor_bible_verse' => 'required|string|max:100',
            'youtube_url' => 'nullable|url|max:255',
            'instagram_url' => 'nullable|url|max:255',
            'facebook_url' => 'nullable|url|max:255',
            'phone_number' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
        ], [
            'hero_background.image' => 'File harus berupa gambar',
            'hero_background.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'hero_background.max' => 'Ukuran gambar maksimal 5MB',
            'church_interior_photo.image' => 'File harus berupa gambar',
            'church_interior_photo.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'church_interior_photo.max' => 'Ukuran gambar maksimal 5MB',
            'pastor_photo.image' => 'File harus berupa gambar',
            'pastor_photo.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'pastor_photo.max' => 'Ukuran foto pendeta maksimal 2MB',
            'pastor_name.required' => 'Nama pendeta wajib diisi',
            'pastor_name.max' => 'Nama pendeta maksimal 100 karakter',
            'pastor_quote.required' => 'Kutipan pendeta wajib diisi',
            'pastor_quote.max' => 'Kutipan pendeta maksimal 500 karakter',
            'pastor_bible_verse.required' => 'Ayat Alkitab wajib diisi',
            'pastor_bible_verse.max' => 'Ayat Alkitab maksimal 100 karakter',
            'youtube_url.url' => 'URL YouTube tidak valid',
            'instagram_url.url' => 'URL Instagram tidak valid',
            'facebook_url.url' => 'URL Facebook tidak valid',
            'email.email' => 'Format email tidak valid',
        ]);

        DB::beginTransaction();
        try {
            // Handle image uploads
            if ($request->hasFile('hero_background')) {
                $path = $this->imageUploadService->upload(
                    $request->file('hero_background'),
                    'settings/homepage',
                    'hero_background'
                );
                $this->settingsService->set('homepage.hero_background', $path, 'image');
            }

            if ($request->hasFile('church_interior_photo')) {
                $path = $this->imageUploadService->upload(
                    $request->file('church_interior_photo'),
                    'settings/homepage',
                    'church_interior'
                );
                $this->settingsService->set('homepage.church_interior_photo', $path, 'image');
            }

            if ($request->hasFile('pastor_photo')) {
                $path = $this->imageUploadService->upload(
                    $request->file('pastor_photo'),
                    'settings/homepage',
                    'pastor'
                );
                $this->settingsService->set('homepage.pastor_photo', $path, 'image');
            }

            // Update text settings
            $this->settingsService->setMultiple([
                'homepage.pastor_name' => $validated['pastor_name'],
                'homepage.pastor_quote' => $validated['pastor_quote'],
                'homepage.pastor_bible_verse' => $validated['pastor_bible_verse'],
            ]);

            // Update footer settings
            $this->settingsService->set('footer.youtube_url', $validated['youtube_url'] ?? null, 'url');
            $this->settingsService->set('footer.instagram_url', $validated['instagram_url'] ?? null, 'url');
            $this->settingsService->set('footer.facebook_url', $validated['facebook_url'] ?? null, 'url');
            $this->settingsService->set('footer.phone_number', $validated['phone_number'] ?? null, 'phone');
            $this->settingsService->set('footer.email', $validated['email'] ?? null, 'email');

            DB::commit();

            return redirect()->back()->with('success', 'Pengaturan beranda berhasil diperbarui');
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Homepage settings update failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Gagal memperbarui pengaturan: ' . $e->getMessage());
        }
    }

    /**
     * Display donation settings form.
     */
    public function showDonation()
    {
        $settings = $this->settingsService->getGroupSettings('donation');
        $bankAccounts = \App\Models\BankAccount::orderBy('category')->orderBy('display_order')->get();

        return Inertia::render('Admin/Settings/Donation', [
            'settings' => $settings,
            'bankAccounts' => $bankAccounts,
        ]);
    }

    /**
     * Update donation settings.
     */
    public function updateDonation(Request $request)
    {
        // Validate all fields together first for backward compatibility
        $validated = $request->validate([
            'address' => 'required|string|max:300',
            'service_hours' => 'required|string|max:200',
            'phone_number' => 'required|string|max:20',
            'whatsapp_number' => 'required|string|max:20',
            'email' => 'required|email|max:255',
            'qr_code' => 'nullable|image|mimes:jpeg,png,webp|max:2048',
        ], [
            'address.required' => 'Alamat wajib diisi',
            'address.max' => 'Alamat maksimal 300 karakter',
            'service_hours.required' => 'Jam pelayanan wajib diisi',
            'service_hours.max' => 'Jam pelayanan maksimal 200 karakter',
            'phone_number.required' => 'Nomor telepon wajib diisi',
            'phone_number.max' => 'Nomor telepon maksimal 20 karakter',
            'whatsapp_number.required' => 'Nomor WhatsApp wajib diisi',
            'whatsapp_number.max' => 'Nomor WhatsApp maksimal 20 karakter',
            'email.required' => 'Email wajib diisi',
            'email.email' => 'Format email tidak valid',
            'email.max' => 'Email maksimal 255 karakter',
            'qr_code.image' => 'File harus berupa gambar',
            'qr_code.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'qr_code.max' => 'Ukuran gambar QR code maksimal 2MB',
        ]);

        // Try granular approach: separate transactions for contact info and file upload
        $contactSaved = false;
        $fileSaved = false;
        $errors = [];
        $successMessages = [];

        // First, try to save contact information (higher priority)
        DB::beginTransaction();
        try {
            $this->settingsService->setMultiple([
                'donation.address' => $validated['address'],
                'donation.service_hours' => $validated['service_hours'],
                'donation.phone_number' => $validated['phone_number'],
                'donation.whatsapp_number' => $validated['whatsapp_number'],
                'donation.email' => $validated['email'],
            ]);
            
            DB::commit();
            $contactSaved = true;
            
            \Log::info('Donation contact settings saved successfully', [
                'user_id' => auth()->id(),
                'settings_updated' => ['address', 'service_hours', 'phone_number', 'whatsapp_number', 'email']
            ]);
            
        } catch (\Illuminate\Database\QueryException $e) {
            DB::rollBack();
            \Log::error('Database transaction failed for contact info during donation settings update', [
                'error' => $e->getMessage(),
                'code' => $e->getCode(),
                'sql_state' => $e->errorInfo[0] ?? null,
                'user_id' => auth()->id(),
                'trace' => $e->getTraceAsString()
            ]);
            $errors[] = 'Gagal menyimpan informasi kontak ke database. Silakan coba lagi.';
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Unexpected error saving contact info during donation settings update', [
                'error' => $e->getMessage(),
                'user_id' => auth()->id(),
                'trace' => $e->getTraceAsString()
            ]);
            $errors[] = 'Terjadi kesalahan saat menyimpan informasi kontak.';
        }

        // Then, try to save file uploads (if any)
        if ($request->hasFile('qr_code')) {
            DB::beginTransaction();
            try {
                $path = $this->imageUploadService->upload(
                    $request->file('qr_code'),
                    'settings/donation',
                    'qr_code'
                );
                $this->settingsService->set('donation.qr_code', $path, 'image');
                
                DB::commit();
                $fileSaved = true;
                
                \Log::info('Donation QR code uploaded successfully', [
                    'user_id' => auth()->id(),
                    'file_path' => $path
                ]);
                
            } catch (\InvalidArgumentException $e) {
                DB::rollBack();
                \Log::error('QR code validation failed during donation settings update', [
                    'error' => $e->getMessage(),
                    'user_id' => auth()->id(),
                    'file_name' => $request->file('qr_code')->getClientOriginalName()
                ]);
                $errors[] = 'QR code tidak valid: ' . $e->getMessage();
            } catch (\RuntimeException $e) {
                DB::rollBack();
                \Log::error('QR code upload failed during donation settings update', [
                    'error' => $e->getMessage(),
                    'user_id' => auth()->id(),
                    'file_name' => $request->file('qr_code')->getClientOriginalName(),
                    'trace' => $e->getTraceAsString()
                ]);
                $errors[] = 'Gagal mengunggah QR code. Silakan coba lagi.';
            } catch (\Illuminate\Database\QueryException $e) {
                DB::rollBack();
                \Log::error('Database transaction failed for QR code during donation settings update', [
                    'error' => $e->getMessage(),
                    'code' => $e->getCode(),
                    'sql_state' => $e->errorInfo[0] ?? null,
                    'user_id' => auth()->id(),
                    'trace' => $e->getTraceAsString()
                ]);
                $errors[] = 'Gagal menyimpan QR code ke database. Silakan coba lagi.';
            } catch (\Exception $e) {
                DB::rollBack();
                \Log::error('Unexpected error uploading QR code during donation settings update', [
                    'error' => $e->getMessage(),
                    'user_id' => auth()->id(),
                    'trace' => $e->getTraceAsString()
                ]);
                $errors[] = 'Terjadi kesalahan saat mengunggah QR code.';
            }
        } else {
            // No file uploaded, consider this successful
            $fileSaved = true;
        }

        // Determine response based on results
        if ($contactSaved && $fileSaved && empty($errors)) {
            // Complete success - maintain original behavior for preservation tests
            return redirect()->back()->with('success', 'Pengaturan donasi berhasil diperbarui');
        } elseif ($contactSaved && !empty($errors)) {
            // Partial success: contact saved but file failed
            // Preserve form input for retry (bug condition requirement 2.6)
            return redirect()->back()
                ->withInput($request->except('qr_code')) // Preserve all input except file
                ->with('success', 'Informasi kontak berhasil disimpan')
                ->with('error', 'Namun ada masalah dengan QR code: ' . implode('. ', $errors));
        } else {
            // Complete failure - maintain original behavior for bug condition tests
            return redirect()->back()
                ->withInput()
                ->with('error', 'Gagal menyimpan pengaturan: ' . implode('. ', $errors));
        }
    }

    /**
     * Display page thumbnails settings form.
     */
    public function showPageThumbnails()
    {
        $settings = $this->settingsService->getGroupSettings('thumbnail');

        $pages = [
            ['key' => 'visi_misi', 'label' => 'Visi & Misi'],
            ['key' => 'sejarah', 'label' => 'Sejarah'],
            ['key' => 'struktur_organisasi', 'label' => 'Struktur Organisasi'],
            ['key' => 'warta', 'label' => 'Warta'],
            ['key' => 'agenda', 'label' => 'Agenda'],
            ['key' => 'katekisasi', 'label' => 'Katekisasi'],
            ['key' => 'atestasi', 'label' => 'Atestasi'],
        ];

        return Inertia::render('Admin/Settings/PageThumbnails', [
            'settings' => $settings,
            'pages' => $pages,
        ]);
    }

    /**
     * Update page thumbnails settings.
     */
    public function updatePageThumbnails(Request $request)
    {
        $validated = $request->validate([
            'visi_misi' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'sejarah' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'struktur_organisasi' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'warta' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'agenda' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'donasi' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'katekisasi' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
            'atestasi' => 'nullable|image|mimes:jpeg,png,webp|max:5120',
        ], [
            'visi_misi.image' => 'File harus berupa gambar',
            'visi_misi.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'visi_misi.max' => 'Ukuran gambar maksimal 5MB',
            'sejarah.image' => 'File harus berupa gambar',
            'sejarah.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'sejarah.max' => 'Ukuran gambar maksimal 5MB',
            'struktur_organisasi.image' => 'File harus berupa gambar',
            'struktur_organisasi.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'struktur_organisasi.max' => 'Ukuran gambar maksimal 5MB',
            'warta.image' => 'File harus berupa gambar',
            'warta.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'warta.max' => 'Ukuran gambar maksimal 5MB',
            'agenda.image' => 'File harus berupa gambar',
            'agenda.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'agenda.max' => 'Ukuran gambar maksimal 5MB',
            'donasi.image' => 'File harus berupa gambar',
            'donasi.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'donasi.max' => 'Ukuran gambar maksimal 5MB',
            'katekisasi.image' => 'File harus berupa gambar',
            'katekisasi.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'katekisasi.max' => 'Ukuran gambar maksimal 5MB',
            'atestasi.image' => 'File harus berupa gambar',
            'atestasi.mimes' => 'Format gambar harus JPEG, PNG, atau WebP',
            'atestasi.max' => 'Ukuran gambar maksimal 5MB',
        ]);

        DB::beginTransaction();
        try {
            foreach ($validated as $key => $file) {
                if ($request->hasFile($key)) {
                    $path = $this->imageUploadService->upload(
                        $file,
                        'settings/thumbnails',
                        $key
                    );
                    $this->settingsService->set("thumbnail.{$key}", $path, 'image');
                }
            }

            DB::commit();

            return redirect()->back()->with('success', 'Thumbnail halaman berhasil diperbarui');
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Page thumbnails update failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Gagal memperbarui thumbnail: ' . $e->getMessage());
        }
    }

    /**
     * Display footer settings form.
     */
    public function showFooter()
    {
        $settings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Admin/Settings/Footer', [
            'settings' => $settings,
        ]);
    }

    /**
     * Update footer settings.
     */
    public function updateFooter(Request $request)
    {
        $validated = $request->validate([
            'youtube_url' => 'nullable|url|max:255',
            'instagram_url' => 'nullable|url|max:255',
            'facebook_url' => 'nullable|url|max:255',
            'phone_number' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
        ], [
            'youtube_url.url' => 'URL YouTube tidak valid',
            'youtube_url.max' => 'URL YouTube maksimal 255 karakter',
            'instagram_url.url' => 'URL Instagram tidak valid',
            'instagram_url.max' => 'URL Instagram maksimal 255 karakter',
            'facebook_url.url' => 'URL Facebook tidak valid',
            'facebook_url.max' => 'URL Facebook maksimal 255 karakter',
            'phone_number.max' => 'Nomor telepon maksimal 20 karakter',
            'email.email' => 'Format email tidak valid',
            'email.max' => 'Email maksimal 255 karakter',
        ]);

        DB::beginTransaction();
        try {
            $this->settingsService->set('footer.youtube_url', $validated['youtube_url'] ?? null, 'url');
            $this->settingsService->set('footer.instagram_url', $validated['instagram_url'] ?? null, 'url');
            $this->settingsService->set('footer.facebook_url', $validated['facebook_url'] ?? null, 'url');
            $this->settingsService->set('footer.phone_number', $validated['phone_number'] ?? null, 'phone');
            $this->settingsService->set('footer.email', $validated['email'] ?? null, 'email');

            DB::commit();

            return redirect()->back()->with('success', 'Pengaturan footer berhasil diperbarui');
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Footer settings update failed: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Gagal memperbarui pengaturan footer: ' . $e->getMessage());
        }
    }

    /**
     * Display appearance settings form.
     */
    public function showAppearance()
    {
        $settings = $this->settingsService->getGroupSettings('appearance');

        return Inertia::render('Admin/Settings/Appearance', [
            'settings' => $settings,
        ]);
    }

    /**
     * Update appearance settings.
     */
    public function updateAppearance(Request $request)
    {
        $validated = $request->validate([
            'font_family' => 'required|string|in:Inter,Roboto,Outfit,Playfair Display,Merriweather',
            'site_name' => 'nullable|string|max:100',
            'home_title' => 'nullable|string|max:200',
            'home_subtitle' => 'nullable|string|max:500',
            'persembahan_title' => 'nullable|string|max:200',
            'persembahan_hero_subtitle' => 'nullable|string|max:500',
            'persembahan_content_title' => 'nullable|string|max:200',
            'persembahan_content_subtitle' => 'nullable|string|max:500',
            'katekisasi_steps' => 'nullable|string',
            'atestasi_steps' => 'nullable|string',
            'katekisasi_title' => 'nullable|string|max:200',
            'katekisasi_subtitle' => 'nullable|string|max:500',
            'atestasi_title' => 'nullable|string|max:200',
            'atestasi_subtitle' => 'nullable|string|max:500',
            
            // Profil & Publik Lainnya
            'visi_misi_badge' => 'nullable|string|max:100',
            'visi_misi_title' => 'nullable|string|max:200',
            'visi_misi_subtitle' => 'nullable|string|max:200',
            'visi_misi_description' => 'nullable|string|max:1000',
            'visi_misi_section_badge' => 'nullable|string|max:100',
            'visi_misi_section_title' => 'nullable|string|max:200',
            
            'sejarah_badge' => 'nullable|string|max:100',
            'sejarah_title' => 'nullable|string|max:200',
            'sejarah_subtitle' => 'nullable|string|max:200',
            'sejarah_description' => 'nullable|string|max:1000',
            
            'struktur_badge' => 'nullable|string|max:100',
            'struktur_title' => 'nullable|string|max:200',
            'struktur_subtitle' => 'nullable|string|max:200',
            'struktur_description' => 'nullable|string|max:1000',
            'struktur_section_badge' => 'nullable|string|max:100',
            'struktur_section_title' => 'nullable|string|max:200',
            'struktur_section_description' => 'nullable|string|max:1000',
            
            'warta_badge' => 'nullable|string|max:100',
            'warta_title' => 'nullable|string|max:200',
            'warta_subtitle' => 'nullable|string|max:200',
            'warta_description' => 'nullable|string|max:1000',
            
            'agenda_badge' => 'nullable|string|max:100',
            'agenda_title' => 'nullable|string|max:200',
            'agenda_subtitle' => 'nullable|string|max:200',
            'agenda_description' => 'nullable|string|max:1000',
        ]);

        DB::beginTransaction();
        try {
            foreach ($validated as $key => $value) {
                $this->settingsService->set("appearance.{$key}", $value, 'text');
            }

            DB::commit();

            return redirect()->back()->with('success', 'Pengaturan tampilan berhasil diperbarui');
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Appearance settings update failed: ' . $e->getMessage());
            return redirect()->back()
                ->with('error', 'Gagal memperbarui pengaturan tampilan')
                ->with('error_detail', $e->getMessage());
        }
    }
}
