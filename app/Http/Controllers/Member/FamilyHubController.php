<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\MemberProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class FamilyHubController extends Controller
{
    /**
     * Search members by full_name or nomor_id.
     *
     * GET /member/family/search?q=...
     *
     * Feature: family-hub
     */
    public function search(Request $request): JsonResponse
    {
        $q = $request->get('q', '');

        // Property 1: Search threshold enforcement — return [] without DB query
        if (strlen($q) < 2) {
            return response()->json([]);
        }

        $results = User::join('member_profiles', 'users.id', '=', 'member_profiles.user_id')
            ->where('users.role', 'member')
            ->where('users.status', 'approved')
            ->where('users.id', '!=', auth()->id())
            ->where(function ($query) use ($q) {
                $query->where('users.full_name', 'like', "%{$q}%")
                    ->orWhere('member_profiles.nomor_id', 'like', "%{$q}%");
            })
            ->limit(10)
            ->get(['users.id as user_id', 'users.full_name', 'member_profiles.nomor_id']);

        return response()->json($results);
    }

    /**
     * Store a new family member entry.
     *
     * POST /member/family
     *
     * Feature: family-hub
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'type'          => 'required|in:manual,import',
            'hubungan'      => 'required|string|max:100',
            
            // Manual mode fields
            'nama'          => 'required_if:type,manual|nullable|string|max:255',
            'nik'           => 'nullable|string|max:20',
            'nama_panggilan' => 'nullable|string|max:100',
            'jenis_kelamin' => 'nullable|in:L,P',
            'no_hp'         => 'nullable|string|max:20',
            'email'         => 'nullable|email|max:255',
            'alamat'        => 'nullable|string|max:500',
            'tempat_lahir'  => 'nullable|string|max:100',
            'tanggal_lahir' => 'nullable|date',
            'status_nikah'  => 'nullable|in:B,M,C,T',
            'golongan_darah' => 'nullable|in:A,B,AB,O',
            'gereja_asal'   => 'nullable|string|max:255',
            'pendidikan'    => 'nullable|in:SD,SMP,SMA,D3,S1,S2,S3',
            'profesi'       => 'nullable|string|max:255',
            'status_baptis' => 'nullable|in:Sudah,Belum',
            'tanggal_baptis' => 'nullable|date',
            'tempat_baptis' => 'nullable|string|max:255',
            'tanggal_sidi'  => 'nullable|date',
            'catatan'       => 'nullable|string|max:500',
            
            // Import mode fields
            'nomor_id'      => 'required_if:type,import|nullable|string',
        ]);

        $type = $validated['type'];

        $memberProfile = auth()->user()->memberProfile
            ?? MemberProfile::create(['user_id' => auth()->id()]);

        $listKeluarga = $memberProfile->list_keluarga ?? [];

        // Cek duplikasi untuk tipe import
        if ($type === 'import') {
            $nomorId = $validated['nomor_id'];
            $exists = collect($listKeluarga)->contains(fn ($e) => ($e['nomor_id'] ?? null) === $nomorId);
            if ($exists) {
                return back()->withErrors(['nomor_id' => 'Anggota ini sudah ada dalam daftar keluarga Anda']);
            }
        }

        // Cek duplikasi untuk tipe manual (berdasarkan nama dan tanggal lahir)
        if ($type === 'manual') {
            $nama = $validated['nama'];
            $tanggalLahir = $validated['tanggal_lahir'] ?? null;
            $exists = collect($listKeluarga)->contains(function ($e) use ($nama, $tanggalLahir) {
                return ($e['nama'] ?? null) === $nama && 
                       ($e['tanggal_lahir'] ?? null) === $tanggalLahir;
            });
            if ($exists) {
                return back()->withErrors(['nama' => 'Anggota dengan nama dan tanggal lahir yang sama sudah ada dalam daftar keluarga Anda']);
            }
        }

        $entry = [
            'type'            => $type,
            'nomor_id'        => $type === 'import' ? $validated['nomor_id'] : ($validated['nomor_id'] ?? null),
            'hubungan'        => $validated['hubungan'],
            'status'          => 'menunggu',
            'catatan_admin'   => null,
            'ditambahkan_pada' => now()->toIso8601String(),
        ];

        // Untuk manual mode, simpan semua data biodata
        if ($type === 'manual') {
            $entry['nama'] = $validated['nama'];
            $entry['nik'] = $validated['nik'] ?? null;
            $entry['nama_panggilan'] = $validated['nama_panggilan'] ?? null;
            $entry['jenis_kelamin'] = $validated['jenis_kelamin'] ?? null;
            $entry['no_hp'] = $validated['no_hp'] ?? null;
            $entry['email'] = $validated['email'] ?? null;
            $entry['alamat'] = $validated['alamat'] ?? null;
            $entry['tempat_lahir'] = $validated['tempat_lahir'] ?? null;
            $entry['tanggal_lahir'] = $validated['tanggal_lahir'] ?? null;
            $entry['status_nikah'] = $validated['status_nikah'] ?? null;
            $entry['golongan_darah'] = $validated['golongan_darah'] ?? null;
            $entry['gereja_asal'] = $validated['gereja_asal'] ?? null;
            $entry['pendidikan'] = $validated['pendidikan'] ?? null;
            $entry['profesi'] = $validated['profesi'] ?? null;
            $entry['status_baptis'] = $validated['status_baptis'] ?? null;
            $entry['tanggal_baptis'] = $validated['tanggal_baptis'] ?? null;
            $entry['tempat_baptis'] = $validated['tempat_baptis'] ?? null;
            $entry['tanggal_sidi'] = $validated['tanggal_sidi'] ?? null;
            $entry['catatan'] = $validated['catatan'] ?? null;
        } else {
            // Untuk import mode, hanya simpan data minimal
            $entry['nama'] = null;
            $entry['tanggal_lahir'] = $validated['tanggal_lahir'] ?? null;
            $entry['catatan'] = $validated['catatan'] ?? null;
        }

        $listKeluarga[] = $entry;
        $memberProfile->list_keluarga = $listKeluarga;
        $memberProfile->save();

        return back()->with('success', 'Anggota keluarga berhasil ditambahkan');
    }

    /**
     * Update biodata for a manual family member entry.
     *
     * PUT /member/family/{idx}/biodata
     */
    public function updateBiodata(Request $request, int $idx): RedirectResponse
    {
        $memberProfile = auth()->user()->memberProfile;
        $listKeluarga = $memberProfile?->list_keluarga ?? [];

        if ($idx < 0 || $idx >= count($listKeluarga)) {
            abort(404, 'Entri tidak ditemukan');
        }

        // Simpan semua field biodata yang dikirim ke dalam entry
        $biodata = $request->except(['_token', '_method']);
        $listKeluarga[$idx]['biodata'] = $biodata;
        $listKeluarga[$idx]['status'] = 'menunggu'; // reset ke menunggu saat biodata diupdate

        $memberProfile->list_keluarga = $listKeluarga;
        $memberProfile->save();

        return back()->with('success', 'Biodata anggota berhasil disimpan');
    }

    /**
     * Remove a family member entry by index.
     *
     * DELETE /member/family/{idx}
     *
     * Feature: family-hub
     */
    public function destroy(Request $request, int $idx): RedirectResponse
    {
        $memberProfile = auth()->user()->memberProfile;

        $listKeluarga = $memberProfile?->list_keluarga ?? [];

        if ($idx < 0 || $idx >= count($listKeluarga)) {
            abort(404, 'Entri tidak ditemukan');
        }

        array_splice($listKeluarga, $idx, 1);
        $memberProfile->list_keluarga = array_values($listKeluarga);
        $memberProfile->save();

        return back()->with('success', 'Anggota keluarga berhasil dihapus');
    }
}
