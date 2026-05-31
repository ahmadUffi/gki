<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;
USE App\Models\Warta;
USE App\Models\Pendeta;
USE App\Models\VisiMisi;
USE App\Models\Agenda;
use App\Services\SettingsService;

class LandingPageController extends Controller
{
    protected $settingsService;

    public function __construct(SettingsService $settingsService)
    {
        $this->settingsService = $settingsService;
    }

    /**
     * Display the landing page with data from database
     */
    public function index(): Response
    {
        // Get 5 latest agendas from database (for home page)
        $agendaItems = Agenda::orderBy('tanggal', 'asc')
            ->orderBy('start_time', 'asc')
            ->take(5)
            ->get()
            ->map(function ($agenda) {
                return [
                    'id' => $agenda->id,
                    'date' => $agenda->tanggal->format('Y-m-d'),
                    'title' => $agenda->judul,
                    'location' => $agenda->location_url,
                    'isOnline' => $agenda->kategori === 'online',
                    'description' => $agenda->keterangan_singkat,
                    'start_time' => $agenda->start_time ? substr($agenda->start_time, 0, 5) : null,
                    'end_time' => $agenda->end_time ? substr($agenda->end_time, 0, 5) : null,
                ];
            });

        // Retrieve homepage settings
        $homepageSettings = $this->settingsService->getGroupSettings('homepage');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        // Build pastor data from settings with fallback to defaults
        $pastors = [
            [
                'name' => $homepageSettings['homepage.pastor_name'] ?? 'Pnt. Rahel Fenina Deborah, S.Fil',
                'title' => 'Pendeta Jemaat',
                'motto' => $homepageSettings['homepage.pastor_quote'] ?? '"Karena bagi Allah tidak ada yang mustahil." — Lukas 1:37',
                'bible_verse' => $homepageSettings['homepage.pastor_bible_verse'] ?? 'Lukas 1:37',
                'email' => 'rahel.deborah@gkimartadireja.org',
                'phone' => '0896 0945 2407',
                'location' => 'Graha Timur 5 no 9B Purwokerto',
                'image' => isset($homepageSettings['homepage.pastor_photo']) 
                    ? asset('storage/' . $homepageSettings['homepage.pastor_photo'])
                    : '/assets/images/pndt1.jpeg',
                'initials' => 'RD',
                'color' => 'from-amber-600 to-orange-700',
            ],
        ];

        // Get latest warta from database (ordered by created_at)
        $wartaItems = Warta::latest('created_at')
            ->take(1)
            ->get()
            ->map(function ($warta) {
                return [
                    'id' => $warta->id,
                    'title' => $warta->judul_warta,
                    'excerpt' => $warta->deskripsi_warta,
                    'category' => 'Warta',
                    'date' => $warta->created_at->format('d M Y'),
                    'image' => $warta->thumbnail ? asset('storage/' . $warta->thumbnail) : '/assets/images/bg-gki.jpeg',
                    'pdf_url' => asset('storage/' . $warta->pdf_warta),
                    'thumbnail_url' => $warta->thumbnail ? asset('storage/' . $warta->thumbnail) : null,
                    'tipe' => $warta->tipe,
                ];
            });

        $beritaItems = [
            [
                'title' => 'Perayaan Paskah 2025: Kebangkitan yang Membawa Harapan Baru',
                'excerpt' => 'Ribuan jemaat berkumpul dalam sukacita merayakan Kebangkitan Kristus.',
                'category' => 'Perayaan',
                'date' => '20 Apr 2025',
                'image' => 'https://images.unsplash.com/photo-1491677533189-49af044391ed?q=80&w=2070&auto=format&fit=crop',
                'slug' => 'perayaan-paskah-2025',
            ],
        ];

        // Get Visi & Misi from database
        $visi = VisiMisi::visi()->active()->first();
        $misiList = VisiMisi::misi()->active()->get();

        // Debug: Log data yang diambil (hapus setelah testing)
        \Log::info('Landing Page Visi Misi Data:', [
            'visi' => $visi,
            'misiList' => $misiList->toArray()
        ]);

        return Inertia::render('LandingPage/Index', [
            'agendaItems' => $agendaItems,
            'pastors' => $pastors,
            'wartaItems' => $wartaItems,
            'beritaItems' => $beritaItems,
            'visi' => $visi,
            'misiList' => $misiList,
            'homepageSettings' => $homepageSettings,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the warta download page
     */
    public function downloadWarta(): Response
    {
        $wartas = Warta::latest()
            ->get()
            ->map(function ($warta) {
                return [
                    'id' => $warta->id,
                    'title' => $warta->judul_warta,
                    'description' => $warta->deskripsi_warta,
                    'date' => $warta->created_at->format('d F Y'),
                    'pdf_url' => asset('storage/' . $warta->pdf_warta),
                    'thumbnail_url' => $warta->thumbnail ? asset('storage/' . $warta->thumbnail) : null,
                    'category' => 'Warta',
                    'tipe' => $warta->tipe,
                ];
            });

        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.warta');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('DownloadWarta/Index', [
            'wartas' => $wartas,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the struktur organisasi page with pendeta data from database
     */
    public function strukturOrganisasi(): Response
    {
        // Get all active pendetas ordered by order field
        $pendetas = Pendeta::where('status', 'active')
            ->orderBy('order', 'asc')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($pendeta) {
                return [
                    'id' => $pendeta->id,
                    'name' => $pendeta->nama_pendeta,
                    'role' => $pendeta->jabatan ?? 'Pendeta',
                    'image' => $pendeta->gambar ? asset($pendeta->gambar) : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=387&auto=format&fit=crop',
                    'period' => $pendeta->periode,
                    'selesai' => $pendeta->selesai ? $pendeta->selesai->format('d/m/Y') : null,
                    'quote' => $pendeta->quote ?? 'Melayani jemaat dengan dedikasi penuh.',
                    'email' => null, // Email tidak ada di database, bisa ditambahkan nanti
                    'status' => $pendeta->status,
                ];
            });

        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.struktur_organisasi');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Organisasi/Struktur', [
            'pendetas' => $pendetas,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the agenda page with data from database
     */
    public function agendaList(): Response
    {
        // Get all agendas from database ordered by date
        $agendas = Agenda::orderBy('tanggal', 'asc')
            ->orderBy('start_time', 'asc')
            ->get()
            ->map(function ($agenda) {
                return [
                    'id' => $agenda->id,
                    'title' => $agenda->judul,
                    'description' => $agenda->keterangan_singkat,
                    'full_description' => $agenda->deskripsi,
                    'date' => $agenda->tanggal->format('d M Y'),
                    'kategori' => $agenda->kategori,
                    'location_url' => $agenda->location_url,
                    'thumbnail_url' => $agenda->thumbnail ? asset('storage/' . $agenda->thumbnail) : null,
                    'start_time' => $agenda->start_time ? substr($agenda->start_time, 0, 5) : null,
                    'end_time' => $agenda->end_time ? substr($agenda->end_time, 0, 5) : null,
                ];
            });

        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.agenda');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Agenda/Index', [
            'agendas' => $agendas,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the donation page with settings and bank accounts
     */
    public function donasi(): Response
    {
        // Retrieve donation settings
        $donationSettings = $this->settingsService->getGroupSettings('donation');
        
        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.donasi');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');
        
        // Retrieve bank accounts from database - using dummy data if table doesn't exist
        try {
            $bankAccounts = \App\Models\BankAccount::orderBy('category')
                ->orderBy('display_order')
                ->get()
                ->map(function ($account) {
                    return [
                        'id' => $account->id,
                        'bank' => $account->bank_name,
                        'type' => $account->category,
                        'number' => $account->account_number,
                        'account_holder_name' => $account->account_holder_name,
                        // Assign card colors based on category
                        'cardColor' => match($account->category) {
                            'Operasional' => 'from-blue-950 via-blue-900 to-blue-800',
                            'Pembangunan & Pemeliharaan' => 'from-blue-900 via-blue-800 to-sky-700',
                            'Bejana Kasih' => 'from-blue-800 via-sky-700 to-sky-500',
                            default => 'from-blue-900 via-blue-800 to-sky-700',
                        },
                    ];
                });
        } catch (\Exception $e) {
            // Use dummy data if bank_accounts table doesn't exist
            $bankAccounts = collect([
                [
                    'id' => 1,
                    'bank' => 'Bank BCA',
                    'type' => 'Operasional',
                    'number' => '1234567890',
                    'account_holder_name' => 'GKI Martadireja',
                    'cardColor' => 'from-blue-950 via-blue-900 to-blue-800',
                ],
                [
                    'id' => 2,
                    'bank' => 'Bank Mandiri',
                    'type' => 'Pembangunan & Pemeliharaan',
                    'number' => '0987654321',
                    'account_holder_name' => 'GKI Martadireja',
                    'cardColor' => 'from-blue-900 via-blue-800 to-sky-700',
                ],
            ]);
        }

        return Inertia::render('Donasi/Index', [
            'donationSettings' => $donationSettings,
            'bankAccounts' => $bankAccounts,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the Visi & Misi page
     */
    public function visiMisi(): Response
    {
        // Get Visi & Misi from database
        $visi = VisiMisi::visi()->active()->first();
        $misiList = VisiMisi::misi()->active()->get();

        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.visi_misi');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Profile/Visi', [
            'visi' => $visi,
            'misiList' => $misiList,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the Sejarah page
     */
    public function sejarah(): Response
    {
        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.sejarah');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Profile/Sejarah', [
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }

    /**
     * Display the Katekisasi page
     */
    public function katekisasi(): Response
    {
        $user = auth()->user();
        $authData = null;
        
        if ($user) {
            $user->load('memberProfile');
            $authData = [
                'user' => [
                    'id'              => $user->id,
                    'full_name'       => $user->full_name,
                    'email'           => $user->email,
                    'whatsapp_number' => $user->whatsapp_number,
                    'role'            => $user->role,
                    'status'          => $user->status,
                    'profile'         => $user->memberProfile,
                ],
            ];
        }

        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.katekisasi');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Layanan/Katekisasi', [
            'auth' => $authData,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
        ]);
    }

    /**
     * Display the Atestasi page
     */
    public function atestasi(): Response
    {
        $user = auth()->user();
        $authData = null;
        
        if ($user) {
            $user->load('memberProfile');
            $authData = [
                'user' => [
                    'id'              => $user->id,
                    'full_name'       => $user->full_name,
                    'email'           => $user->email,
                    'whatsapp_number' => $user->whatsapp_number,
                    'role'            => $user->role,
                    'status'          => $user->status,
                    'profile'         => $user->memberProfile,
                ],
            ];
        }

        // Retrieve page thumbnail setting
        $pageThumbnail = $this->settingsService->get('thumbnail.atestasi');
        
        // Retrieve footer settings
        $footerSettings = $this->settingsService->getGroupSettings('footer');

        return Inertia::render('Layanan/Atestasi', [
            'auth' => $authData,
            'pageThumbnail' => $pageThumbnail,
            'footerSettings' => $footerSettings,
        ]);
    }
}
