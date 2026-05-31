<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MemberProfile;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminFamilyHubController extends Controller
{
    public function index(Request $request): Response
    {
        $filterStatus = $request->get('status', 'all');

        // Scan semua member_profiles yang punya list_keluarga
        $profiles = MemberProfile::with('user')
            ->whereNotNull('list_keluarga')
            ->get();

        $pengajuan = [];

        foreach ($profiles as $profile) {
            $listKeluarga = $profile->list_keluarga ?? [];
            foreach ($listKeluarga as $idx => $entry) {
                // Filter berdasarkan status
                if ($filterStatus !== 'all' && ($entry['status'] ?? 'menunggu') !== $filterStatus) {
                    continue;
                }

                $pengajuan[] = [
                    'user_id'          => $profile->user_id,
                    'nama_member'      => $profile->user?->full_name ?? '-',
                    'nama_anggota'     => $entry['nama'] ?? null,
                    'nomor_id'         => $entry['nomor_id'] ?? null,
                    'hubungan'         => $entry['hubungan'] ?? '-',
                    'tanggal_lahir'    => $entry['tanggal_lahir'] ?? null,
                    'catatan'          => $entry['catatan'] ?? null,
                    'status'           => $entry['status'] ?? 'menunggu',
                    'catatan_admin'    => $entry['catatan_admin'] ?? null,
                    'ditambahkan_pada' => $entry['ditambahkan_pada'] ?? null,
                    'idx'              => $idx,
                    'biodata'          => $entry['biodata'] ?? null,
                    'profile_data'     => null, // diisi di bawah
                    // Add all biodata fields for wizard
                    'nik'              => $entry['nik'] ?? null,
                    'nama_panggilan'   => $entry['nama_panggilan'] ?? null,
                    'jenis_kelamin'    => $entry['jenis_kelamin'] ?? null,
                    'no_hp'            => $entry['no_hp'] ?? null,
                    'email'            => $entry['email'] ?? null,
                    'alamat'           => $entry['alamat'] ?? null,
                    'tempat_lahir'     => $entry['tempat_lahir'] ?? null,
                    'status_nikah'     => $entry['status_nikah'] ?? null,
                    'golongan_darah'   => $entry['golongan_darah'] ?? null,
                    'gereja_asal'      => $entry['gereja_asal'] ?? null,
                    'pendidikan'       => $entry['pendidikan'] ?? null,
                    'profesi'          => $entry['profesi'] ?? null,
                    'status_baptis'    => $entry['status_baptis'] ?? null,
                    'tanggal_baptis'   => $entry['tanggal_baptis'] ?? null,
                    'tempat_baptis'    => $entry['tempat_baptis'] ?? null,
                    'tanggal_sidi'     => $entry['tanggal_sidi'] ?? null,
                ];
            }
        }

        // Enrich profile_data untuk entri yang punya nomor_id
        $nomorIds = collect($pengajuan)->pluck('nomor_id')->filter()->unique()->values()->toArray();
        $profileMap = [];
        if (!empty($nomorIds)) {
            $profileMap = MemberProfile::with('user')
                ->whereIn('nomor_id', $nomorIds)
                ->get()
                ->keyBy('nomor_id')
                ->toArray();
        }

        foreach ($pengajuan as &$item) {
            if (!empty($item['nomor_id']) && isset($profileMap[$item['nomor_id']])) {
                $item['profile_data'] = $profileMap[$item['nomor_id']];
                // Isi nama_anggota dari profil DB jika import DB
                $item['nama_anggota'] = $profileMap[$item['nomor_id']]['user']['full_name'] ?? $item['nomor_id'];
            }
        }
        unset($item);

        // Sort by ditambahkan_pada desc
        usort($pengajuan, fn($a, $b) => strcmp($b['ditambahkan_pada'] ?? '', $a['ditambahkan_pada'] ?? ''));

        return Inertia::render('Admin/FamilyHub/Index', [
            'pengajuan'    => $pengajuan,
            'filterStatus' => $filterStatus,
        ]);
    }

    public function approve(Request $request, int $userId, int $idx): RedirectResponse
    {
        $createdMember = null;

        DB::transaction(function () use ($userId, $idx, &$createdMember) {
            $profile = MemberProfile::where('user_id', $userId)->lockForUpdate()->firstOrFail();
            $listKeluarga = $profile->list_keluarga ?? [];

            if ($idx < 0 || $idx >= count($listKeluarga)) {
                abort(404, 'Entri tidak ditemukan');
            }

            $entry = $listKeluarga[$idx];

            if (($entry['type'] ?? null) === 'manual' && empty($entry['linked_user_id'])) {
                $linkedProfile = null;

                if (!empty($entry['nomor_id'])) {
                    $linkedProfile = MemberProfile::where('nomor_id', $entry['nomor_id'])->first();
                }

                if ($linkedProfile) {
                    $listKeluarga[$idx]['linked_user_id'] = $linkedProfile->user_id;
                    $listKeluarga[$idx]['linked_profile_id'] = $linkedProfile->id;
                } else {
                    $createdMember = $this->createManualMemberFromFamilyEntry($entry);
                    $listKeluarga[$idx]['nomor_id'] = $createdMember['nomor_id'];
                    $listKeluarga[$idx]['linked_user_id'] = $createdMember['user']->id;
                    $listKeluarga[$idx]['linked_profile_id'] = $createdMember['profile']->id;
                    $listKeluarga[$idx]['synced_to_member_at'] = now()->toIso8601String();
                }
            }

            $listKeluarga[$idx]['status'] = 'disetujui';
            $listKeluarga[$idx]['catatan_admin'] = null;
            $profile->list_keluarga = $listKeluarga;
            $profile->save();
        });

        if ($createdMember) {
            return back()->with(
                'success',
                "Pengajuan berhasil disetujui. Anggota manual masuk daftar anggota dengan Nomor ID: {$createdMember['nomor_id']} dan biodatanya menunggu verifikasi."
            );
        }

        return back()->with('success', 'Pengajuan berhasil disetujui');
    }

    private function createManualMemberFromFamilyEntry(array $entry): array
    {
        $nomorId = $this->generateNomorId();
        $fullName = trim($entry['nama'] ?? '') ?: 'Anggota Manual';

        $user = User::create([
            'name' => $fullName,
            'full_name' => $fullName,
            'email' => $this->resolveManualEmail($entry, $nomorId),
            'whatsapp_number' => $this->resolveManualWhatsapp($entry),
            'password' => Hash::make(Str::random(40)),
            'role' => 'member',
            'status' => 'approved',
            'account_approved_at' => now(),
            'account_approved_by' => auth()->id(),
        ]);

        $profile = MemberProfile::create([
            'user_id' => $user->id,
            'nomor_id' => $nomorId,
            'nik' => $entry['nik'] ?? null,
            'birth_date' => $entry['tanggal_lahir'] ?? null,
            'birth_place' => $entry['tempat_lahir'] ?? null,
            'gender' => $this->mapGender($entry['jenis_kelamin'] ?? null),
            'address' => $entry['alamat'] ?? null,
            'marital_status' => $this->mapMaritalStatus($entry['status_nikah'] ?? null),
            'baptism_place' => $entry['tempat_baptis'] ?? null,
            'baptism_date' => $entry['tanggal_baptis'] ?? null,
            'sidi_date' => $entry['tanggal_sidi'] ?? null,
            'previous_church' => $entry['gereja_asal'] ?? null,
            'education' => $entry['pendidikan'] ?? null,
            'occupation' => $entry['profesi'] ?? null,
            'profile_approved' => false,
            'nama_alias' => $entry['nama_panggilan'] ?? null,
            'golongan_darah' => $entry['golongan_darah'] ?? null,
            'status_baptis' => $entry['status_baptis'] ?? null,
        ]);

        return [
            'user' => $user,
            'profile' => $profile,
            'nomor_id' => $nomorId,
        ];
    }

    private function generateNomorId(): string
    {
        $year = date('Y');
        $lastNumber = MemberProfile::where('nomor_id', 'like', "GKI-{$year}-%")
            ->orderBy('nomor_id', 'desc')
            ->value('nomor_id');

        $lastSequence = $lastNumber ? (int) substr($lastNumber, -4) : 0;
        $newSequence = str_pad($lastSequence + 1, 4, '0', STR_PAD_LEFT);

        return "GKI-{$year}-{$newSequence}";
    }

    private function resolveManualEmail(array $entry, string $nomorId): string
    {
        $email = trim((string) ($entry['email'] ?? ''));

        if ($email !== '' && !User::where('email', $email)->exists()) {
            return $email;
        }

        $base = Str::lower(str_replace('-', '', $nomorId));
        $generatedEmail = "{$base}@familyhub.gki";

        while (User::where('email', $generatedEmail)->exists()) {
            $generatedEmail = "{$base}-" . Str::lower(Str::random(6)) . "@familyhub.gki";
        }

        return $generatedEmail;
    }

    private function resolveManualWhatsapp(array $entry): ?string
    {
        $whatsapp = trim((string) ($entry['no_hp'] ?? ''));

        if ($whatsapp === '' || User::where('whatsapp_number', $whatsapp)->exists()) {
            return null;
        }

        return $whatsapp;
    }

    private function mapGender(?string $gender): ?string
    {
        return match ($gender) {
            'L' => 'Laki-laki',
            'P' => 'Perempuan',
            default => $gender,
        };
    }

    private function mapMaritalStatus(?string $status): ?string
    {
        return match ($status) {
            'B' => 'Belum Menikah',
            'M' => 'Menikah',
            'C' => 'Duda',
            'T' => 'Janda',
            default => $status,
        };
    }

    public function reject(Request $request, int $userId, int $idx): RedirectResponse
    {
        $request->validate([
            'catatan_admin' => 'required|string|min:5|max:500',
        ], [
            'catatan_admin.required' => 'Catatan penolakan wajib diisi',
        ]);

        $profile = MemberProfile::where('user_id', $userId)->firstOrFail();
        $listKeluarga = $profile->list_keluarga ?? [];

        if ($idx < 0 || $idx >= count($listKeluarga)) {
            abort(404, 'Entri tidak ditemukan');
        }

        $listKeluarga[$idx]['status'] = 'ditolak';
        $listKeluarga[$idx]['catatan_admin'] = $request->catatan_admin;
        $profile->list_keluarga = $listKeluarga;
        $profile->save();

        return back()->with('success', 'Pengajuan berhasil ditolak');
    }
}
