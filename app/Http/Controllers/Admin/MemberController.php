<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\MemberProfile;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;

class MemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = User::with('memberProfile')
            ->where('role', 'member');

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('whatsapp_number', 'like', "%{$search}%");
            });
        }

        // Pagination
        $perPage = $request->get('per_page', 10);
        $members = $query->latest()->paginate($perPage);

        // Transform data for frontend
        $members->getCollection()->transform(function ($member) {
            return [
                'id' => 'GKI-' . date('Y') . '-' . str_pad($member->id, 3, '0', STR_PAD_LEFT),
                'user_id' => $member->id,
                'name' => $member->full_name,
                'email' => $member->email,
                'whatsapp' => $member->whatsapp_number,
                'rfid' => $member->rfid,
                'joinDate' => $member->created_at->format('d M Y'),
                'status' => $member->status === 'approved' ? 'Aktif' : 'Tidak Aktif',
                'profile' => $member->memberProfile,
            ];
        });

        return Inertia::render('Admin/Members/Index', [
            'members' => $members,
            'filters' => $request->only(['search', 'per_page']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/AddMember');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            // Personal Data
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'whatsapp_number' => 'required|string|unique:users,whatsapp_number',
            'rfid' => 'nullable|string|max:255',
            'password' => 'nullable|string|min:6', // Add password field
            
            // Profile Data - Basic
            'nik' => 'nullable|string|max:16',
            'birth_date' => 'nullable|date',
            'birth_place' => 'nullable|string|max:255',
            'gender' => 'nullable|in:Laki-laki,Perempuan',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:255',
            'province' => 'nullable|string|max:255',
            'postal_code' => 'nullable|string|max:10',
            'marital_status' => 'nullable|in:Belum Menikah,Menikah,Duda,Janda',
            'spouse_name' => 'nullable|string|max:255',
            'father_name' => 'nullable|string|max:255',
            'mother_name' => 'nullable|string|max:255',
            'baptism_place' => 'nullable|string|max:255',
            'baptism_date' => 'nullable|date',
            'sidi_place' => 'nullable|string|max:255',
            'sidi_date' => 'nullable|date',
            'previous_church' => 'nullable|string|max:255',
            'education' => 'nullable|string|max:255',
            'occupation' => 'nullable|string|max:255',
            'company' => 'nullable|string|max:255',
            
            // Additional 52 fields
            'nomor_id' => 'nullable|string|max:255',
            'nama_alias' => 'nullable|string|max:255',
            'golongan_darah' => 'nullable|string|max:10',
            'etnis' => 'nullable|string|max:255',
            'jurusan' => 'nullable|string|max:255',
            'nomor_induk_siswa' => 'nullable|string|max:255',
            'alamat_domisili' => 'nullable|string',
            'kode_pos_domisili' => 'nullable|string|max:10',
            'no_telp_rumah' => 'nullable|string|max:20',
            'nomor_id_pasangan' => 'nullable|string|max:255',
            'status_baptis' => 'nullable|string|max:255',
            'nomor_induk_baptis' => 'nullable|string|max:255',
            'nama_pengesah_satu' => 'nullable|string|max:255',
            'nama_pengesah_dua' => 'nullable|string|max:255',
            'jabatan_pengesah_satu' => 'nullable|string|max:255',
            'jabatan_pengesah_dua' => 'nullable|string|max:255',
            'jam_baptis' => 'nullable|string|max:10', // Changed from date_format:H:i
            'nama_pendeta' => 'nullable|string|max:255',
            'nomor_induk_gereja' => 'nullable|string|max:255',
            'nomor_induk_sidi' => 'nullable|string|max:255',
            'nama_pengesah_satu_sidi' => 'nullable|string|max:255',
            'nama_pengesah_dua_sidi' => 'nullable|string|max:255',
            'jabatan_pengesah_satu_sidi' => 'nullable|string|max:255',
            'jabatan_pengesah_dua_sidi' => 'nullable|string|max:255',
            'jam_sidi' => 'nullable|string|max:10', // Changed from date_format:H:i
            'nama_pendeta_sidi' => 'nullable|string|max:255',
            'lokasi_lahir' => 'nullable|string|max:255',
            'jam_lahir' => 'nullable|string|max:10', // Changed from date_format:H:i
            'jam_meninggal' => 'nullable|string|max:10', // Changed from date_format:H:i
            'tanggal_meninggal' => 'nullable|date',
            'lokasi_pemakaman' => 'nullable|string|max:255',
            'nama_pendeta_pemakaman' => 'nullable|string|max:255',
        ]);

        // Generate nomor_id with format GKI-YYYY-XXXX
        $year = date('Y');
        $lastNumber = MemberProfile::where('nomor_id', 'like', "GKI-{$year}-%")
            ->orderBy('nomor_id', 'desc')
            ->first();
        
        if ($lastNumber) {
            // Extract the last 4 digits and increment
            $lastSequence = (int) substr($lastNumber->nomor_id, -4);
            $newSequence = str_pad($lastSequence + 1, 4, '0', STR_PAD_LEFT);
        } else {
            // First member for this year
            $newSequence = '0001';
        }
        
        $nomor_id = "GKI-{$year}-{$newSequence}";

        // Use provided password or auto-generate secure password
        $password = !empty($validated['password']) 
            ? $validated['password'] 
            : bin2hex(random_bytes(8)); // Generate 16-character secure password
        
        $user = User::create([
            'name' => $validated['full_name'], // Add this for default Laravel users table
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'whatsapp_number' => $validated['whatsapp_number'],
            'rfid' => $validated['rfid'] ?? null,
            'password' => Hash::make($password),
            'role' => 'member',
            'status' => 'approved', // Auto-approved when created by admin
            'account_approved_by' => auth()->id(),
            'account_approved_at' => now(),
        ]);

        // Create member profile with auto-generated nomor_id
        $profileData = [
            'user_id' => $user->id,
            'nomor_id' => $nomor_id, // Auto-generated nomor_id
            'nik' => $validated['nik'] ?? null,
            'birth_date' => $validated['birth_date'] ?? null,
            'birth_place' => $validated['birth_place'] ?? null,
            'gender' => $validated['gender'] ?? null,
            'address' => $validated['address'] ?? null,
            'city' => $validated['city'] ?? null,
            'province' => $validated['province'] ?? null,
            'postal_code' => $validated['postal_code'] ?? null,
            'marital_status' => $validated['marital_status'] ?? null,
            'spouse_name' => $validated['spouse_name'] ?? null,
            'father_name' => $validated['father_name'] ?? null,
            'mother_name' => $validated['mother_name'] ?? null,
            'baptism_place' => $validated['baptism_place'] ?? null,
            'baptism_date' => $validated['baptism_date'] ?? null,
            'sidi_place' => $validated['sidi_place'] ?? null,
            'sidi_date' => $validated['sidi_date'] ?? null,
            'previous_church' => $validated['previous_church'] ?? null,
            'education' => $validated['education'] ?? null,
            'occupation' => $validated['occupation'] ?? null,
            'company' => $validated['company'] ?? null,
            'profile_approved' => true, // Auto-approved when created by admin
            'profile_approved_by' => auth()->id(),
            'profile_approved_at' => now(),
            
            // Additional 52 fields
            'nama_alias' => $validated['nama_alias'] ?? null,
            'golongan_darah' => $validated['golongan_darah'] ?? null,
            'etnis' => $validated['etnis'] ?? null,
            'jurusan' => $validated['jurusan'] ?? null,
            'nomor_induk_siswa' => $validated['nomor_induk_siswa'] ?? null,
            'alamat_domisili' => $validated['alamat_domisili'] ?? null,
            'kode_pos_domisili' => $validated['kode_pos_domisili'] ?? null,
            'no_telp_rumah' => $validated['no_telp_rumah'] ?? null,
            'nomor_id_pasangan' => $validated['nomor_id_pasangan'] ?? null,
            'status_baptis' => $validated['status_baptis'] ?? null,
            'nomor_induk_baptis' => $validated['nomor_induk_baptis'] ?? null,
            'nama_pengesah_satu' => $validated['nama_pengesah_satu'] ?? null,
            'nama_pengesah_dua' => $validated['nama_pengesah_dua'] ?? null,
            'jabatan_pengesah_satu' => $validated['jabatan_pengesah_satu'] ?? null,
            'jabatan_pengesah_dua' => $validated['jabatan_pengesah_dua'] ?? null,
            'jam_baptis' => $validated['jam_baptis'] ?? null,
            'nama_pendeta' => $validated['nama_pendeta'] ?? null,
            'nomor_induk_gereja' => $validated['nomor_induk_gereja'] ?? null,
            'nomor_induk_sidi' => $validated['nomor_induk_sidi'] ?? null,
            'nama_pengesah_satu_sidi' => $validated['nama_pengesah_satu_sidi'] ?? null,
            'nama_pengesah_dua_sidi' => $validated['nama_pengesah_dua_sidi'] ?? null,
            'jabatan_pengesah_satu_sidi' => $validated['jabatan_pengesah_satu_sidi'] ?? null,
            'jabatan_pengesah_dua_sidi' => $validated['jabatan_pengesah_dua_sidi'] ?? null,
            'jam_sidi' => $validated['jam_sidi'] ?? null,
            'nama_pendeta_sidi' => $validated['nama_pendeta_sidi'] ?? null,
            'lokasi_lahir' => $validated['lokasi_lahir'] ?? null,
            'jam_lahir' => $validated['jam_lahir'] ?? null,
            'jam_meninggal' => $validated['jam_meninggal'] ?? null,
            'tanggal_meninggal' => $validated['tanggal_meninggal'] ?? null,
            'lokasi_pemakaman' => $validated['lokasi_pemakaman'] ?? null,
            'nama_pendeta_pemakaman' => $validated['nama_pendeta_pemakaman'] ?? null,
        ];

        MemberProfile::create($profileData);

        $successMessage = "Anggota berhasil ditambahkan dengan Nomor ID: {$nomor_id}";
        if (empty($validated['password'])) {
            $successMessage .= ". Password otomatis: {$password}";
        }

        return redirect()->route('admin.members.index')
            ->with('success', $successMessage);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $member = User::with('memberProfile')->findOrFail($id);

        return Inertia::render('Admin/Members/Show', [
            'member' => [
                'id' => 'GKI-' . date('Y') . '-' . str_pad($member->id, 3, '0', STR_PAD_LEFT),
                'user_id' => $member->id,
                'name' => $member->full_name,
                'email' => $member->email,
                'whatsapp' => $member->whatsapp_number,
                'joinDate' => $member->created_at->format('d M Y'),
                'status' => $member->status === 'approved' ? 'Aktif' : 'Tidak Aktif',
                'profile' => $member->memberProfile,
            ],
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $member = User::with('memberProfile')->findOrFail($id);

        return Inertia::render('Admin/Members/Edit', [
            'member' => [
                'id' => $member->id,
                'full_name' => $member->full_name,
                'email' => $member->email,
                'whatsapp_number' => $member->whatsapp_number,
                'profile' => $member->memberProfile,
            ],
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $user = User::findOrFail($id);

        // Full update with all fields
        $validated = $request->validate([
            // Personal Data
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'whatsapp_number' => 'required|string',
            'rfid' => 'nullable|string|max:255',
            'password' => 'nullable|string|min:6',
            
            // Profile Data - Basic
            'nik' => 'nullable|string|max:16',
            'birth_date' => 'nullable|date',
            'birth_place' => 'nullable|string|max:255',
            'gender' => 'nullable|in:Laki-laki,Perempuan',
            'address' => 'nullable|string',
            'city' => 'nullable|string|max:255',
            'province' => 'nullable|string|max:255',
            'postal_code' => 'nullable|string|max:10',
            'marital_status' => 'nullable|in:Belum Menikah,Menikah,Duda,Janda',
            'spouse_name' => 'nullable|string|max:255',
            'father_name' => 'nullable|string|max:255',
            'mother_name' => 'nullable|string|max:255',
            'baptism_place' => 'nullable|string|max:255',
            'baptism_date' => 'nullable|date',
            'sidi_place' => 'nullable|string|max:255',
            'sidi_date' => 'nullable|date',
            'previous_church' => 'nullable|string|max:255',
            'education' => 'nullable|string|max:255',
            'occupation' => 'nullable|string|max:255',
            'company' => 'nullable|string|max:255',
            
            // Additional 52 fields
            'nomor_id' => 'nullable|string|max:255',
            'nama_alias' => 'nullable|string|max:255',
            'golongan_darah' => 'nullable|string|max:10',
            'etnis' => 'nullable|string|max:255',
            'jurusan' => 'nullable|string|max:255',
            'nomor_induk_siswa' => 'nullable|string|max:255',
            'alamat_domisili' => 'nullable|string',
            'kode_pos_domisili' => 'nullable|string|max:10',
            'no_telp_rumah' => 'nullable|string|max:20',
            'nomor_id_pasangan' => 'nullable|string|max:255',
            'status_baptis' => 'nullable|string|max:255',
            'nomor_induk_baptis' => 'nullable|string|max:255',
            'nama_pengesah_satu' => 'nullable|string|max:255',
            'nama_pengesah_dua' => 'nullable|string|max:255',
            'jabatan_pengesah_satu' => 'nullable|string|max:255',
            'jabatan_pengesah_dua' => 'nullable|string|max:255',
            'jam_baptis' => 'nullable|date_format:H:i',
            'nama_pendeta' => 'nullable|string|max:255',
            'nomor_induk_gereja' => 'nullable|string|max:255',
            'nomor_induk_sidi' => 'nullable|string|max:255',
            'nama_pengesah_satu_sidi' => 'nullable|string|max:255',
            'nama_pengesah_dua_sidi' => 'nullable|string|max:255',
            'jabatan_pengesah_satu_sidi' => 'nullable|string|max:255',
            'jabatan_pengesah_dua_sidi' => 'nullable|string|max:255',
            'jam_sidi' => 'nullable|date_format:H:i',
            'nama_pendeta_sidi' => 'nullable|string|max:255',
            'lokasi_lahir' => 'nullable|string|max:255',
            'jam_lahir' => 'nullable|date_format:H:i',
            'jam_meninggal' => 'nullable|date_format:H:i',
            'tanggal_meninggal' => 'nullable|date',
            'lokasi_pemakaman' => 'nullable|string|max:255',
            'nama_pendeta_pemakaman' => 'nullable|string|max:255',
        ]);

        // Update user
        $userData = [
            'name' => $validated['full_name'], // Sync name with full_name
            'full_name' => $validated['full_name'],
            'email' => $validated['email'],
            'whatsapp_number' => $validated['whatsapp_number'],
        ];
        
        // Add rfid if provided in request
        if (isset($validated['rfid'])) {
            $userData['rfid'] = $validated['rfid'];
        }

        if (!empty($validated['password'])) {
            $userData['password'] = Hash::make($validated['password']);
        }

        $user->update($userData);

        // Update or create member profile
        $profileData = [
            'nik' => $validated['nik'] ?? null,
            'birth_date' => $validated['birth_date'] ?? null,
            'birth_place' => $validated['birth_place'] ?? null,
            'gender' => $validated['gender'] ?? null,
            'address' => $validated['address'] ?? null,
            'city' => $validated['city'] ?? null,
            'province' => $validated['province'] ?? null,
            'postal_code' => $validated['postal_code'] ?? null,
            'marital_status' => $validated['marital_status'] ?? null,
            'spouse_name' => $validated['spouse_name'] ?? null,
            'father_name' => $validated['father_name'] ?? null,
            'mother_name' => $validated['mother_name'] ?? null,
            'baptism_place' => $validated['baptism_place'] ?? null,
            'baptism_date' => $validated['baptism_date'] ?? null,
            'sidi_place' => $validated['sidi_place'] ?? null,
            'sidi_date' => $validated['sidi_date'] ?? null,
            'previous_church' => $validated['previous_church'] ?? null,
            'education' => $validated['education'] ?? null,
            'occupation' => $validated['occupation'] ?? null,
            'company' => $validated['company'] ?? null,
            
            // Additional 52 fields
            'nomor_id' => $validated['nomor_id'] ?? null,
            'nama_alias' => $validated['nama_alias'] ?? null,
            'golongan_darah' => $validated['golongan_darah'] ?? null,
            'etnis' => $validated['etnis'] ?? null,
            'jurusan' => $validated['jurusan'] ?? null,
            'nomor_induk_siswa' => $validated['nomor_induk_siswa'] ?? null,
            'alamat_domisili' => $validated['alamat_domisili'] ?? null,
            'kode_pos_domisili' => $validated['kode_pos_domisili'] ?? null,
            'no_telp_rumah' => $validated['no_telp_rumah'] ?? null,
            'nomor_id_pasangan' => $validated['nomor_id_pasangan'] ?? null,
            'status_baptis' => $validated['status_baptis'] ?? null,
            'nomor_induk_baptis' => $validated['nomor_induk_baptis'] ?? null,
            'nama_pengesah_satu' => $validated['nama_pengesah_satu'] ?? null,
            'nama_pengesah_dua' => $validated['nama_pengesah_dua'] ?? null,
            'jabatan_pengesah_satu' => $validated['jabatan_pengesah_satu'] ?? null,
            'jabatan_pengesah_dua' => $validated['jabatan_pengesah_dua'] ?? null,
            'jam_baptis' => $validated['jam_baptis'] ?? null,
            'nama_pendeta' => $validated['nama_pendeta'] ?? null,
            'nomor_induk_gereja' => $validated['nomor_induk_gereja'] ?? null,
            'nomor_induk_sidi' => $validated['nomor_induk_sidi'] ?? null,
            'nama_pengesah_satu_sidi' => $validated['nama_pengesah_satu_sidi'] ?? null,
            'nama_pengesah_dua_sidi' => $validated['nama_pengesah_dua_sidi'] ?? null,
            'jabatan_pengesah_satu_sidi' => $validated['jabatan_pengesah_satu_sidi'] ?? null,
            'jabatan_pengesah_dua_sidi' => $validated['jabatan_pengesah_dua_sidi'] ?? null,
            'jam_sidi' => $validated['jam_sidi'] ?? null,
            'nama_pendeta_sidi' => $validated['nama_pendeta_sidi'] ?? null,
            'lokasi_lahir' => $validated['lokasi_lahir'] ?? null,
            'jam_lahir' => $validated['jam_lahir'] ?? null,
            'jam_meninggal' => $validated['jam_meninggal'] ?? null,
            'tanggal_meninggal' => $validated['tanggal_meninggal'] ?? null,
            'lokasi_pemakaman' => $validated['lokasi_pemakaman'] ?? null,
            'nama_pendeta_pemakaman' => $validated['nama_pendeta_pemakaman'] ?? null,
        ];

        $user->memberProfile()->updateOrCreate(
            ['user_id' => $user->id],
            $profileData
        );

        return redirect()->route('admin.members.index')
            ->with('success', 'Data anggota berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::findOrFail($id);
        
        // Set account_approved_by to null for all users approved by this user
        User::where('account_approved_by', $id)->update(['account_approved_by' => null]);
        
        // Set profile_approved_by to null for all profiles approved by this user
        MemberProfile::where('profile_approved_by', $id)->update(['profile_approved_by' => null]);
        
        // Now safe to delete the user (cascade will delete profile)
        $user->delete();

        return redirect()->route('admin.members.index')
            ->with('success', 'Anggota berhasil dihapus');
    }
}
