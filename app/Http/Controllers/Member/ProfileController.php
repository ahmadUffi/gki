<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProfileResource;
use App\Models\MemberProfile;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProfileController extends Controller
{
    public function index()
    {
        $user = auth()->user()->fresh(); // Force fresh data from DB

        // Kirim hanya data user yang diperlukan untuk UI (tidak sensitif)
        $minimalUser = [
            'id' => $user->id,
            'full_name' => $user->full_name,
            'email' => $user->email,
            'whatsapp_number' => $user->whatsapp_number,
            'rfid' => $user->rfid,
            'role' => $user->role,
            'status' => $user->status,
            'msg_validation' => $user->msg_validation,
            'rejection_reason' => $user->rejection_reason, // Alasan penolakan untuk admin
        ];

        $profile = $user->memberProfile()->first();

        return Inertia::render('Member/Profile', [
            'auth' => [
                'user' => $minimalUser
            ],
            // Kirim data profile langsung agar tidak hilang saat refresh
            'profile' => $profile ? [
                'id' => $profile->id,
                'nomor_id' => $profile->nomor_id,
                'nik' => $profile->nik,
                'birth_date' => $profile->birth_date,
                'birth_place' => $profile->birth_place,
                'gender' => $profile->gender,
                'address' => $profile->address,
                'postal_code' => $profile->postal_code,
                'marital_status' => $profile->marital_status,
                'father_name' => $profile->father_name,
                'mother_name' => $profile->mother_name,
                'education' => $profile->education,
                'occupation' => $profile->occupation,
                // Status fields
                'profile_approved' => $profile->profile_approved,
                'profile_approved_at' => $profile->profile_approved_at,
                'rejection_reason' => $profile->rejection_reason,
                'is_pending_revision' => $profile->is_pending_revision,
                'pending_data' => $profile->pending_data,
                // Extra fields
                'nama_alias' => $profile->nama_alias,
                'golongan_darah' => $profile->golongan_darah,
                'etnis' => $profile->etnis,
                'nomor_induk_siswa' => $profile->nomor_induk_siswa,
                'alamat_domisili' => $profile->alamat_domisili,
                'kode_pos_domisili' => $profile->kode_pos_domisili,
                'no_telp_rumah' => $profile->no_telp_rumah,
                'nomor_id_pasangan' => $profile->nomor_id_pasangan,
                'status_baptis' => $profile->status_baptis,
                'nomor_induk_baptis' => $profile->nomor_induk_baptis,
                'baptism_date' => $profile->baptism_date,
                'baptism_place' => $profile->baptism_place,
                'jam_baptis' => $profile->jam_baptis,
                'nama_pendeta' => $profile->nama_pendeta,
                'nama_pengesah_satu' => $profile->nama_pengesah_satu,
                'jabatan_pengesah_satu' => $profile->jabatan_pengesah_satu,
                'nama_pengesah_dua' => $profile->nama_pengesah_dua,
                'jabatan_pengesah_dua' => $profile->jabatan_pengesah_dua,
                'nomor_induk_gereja' => $profile->nomor_induk_gereja,
                'previous_church' => $profile->previous_church,
                'sidi_date' => $profile->sidi_date,
                'sidi_place' => $profile->sidi_place,
                'nomor_induk_sidi' => $profile->nomor_induk_sidi,
                'jam_sidi' => $profile->jam_sidi,
                'nama_pendeta_sidi' => $profile->nama_pendeta_sidi,
                'lokasi_lahir' => $profile->lokasi_lahir,
                'jam_lahir' => $profile->jam_lahir,
                'created_at' => $profile->created_at,
                'updated_at' => $profile->updated_at,
            ] : null
        ]);
    }

    /**
     * Get profile data via API (tidak muncul di data-page attribute)
     */
    public function getProfile()
    {
        $user = auth()->user();
        $profile = $user->memberProfile()->first();
        
        return response()->json([
            'profile' => $profile ? new ProfileResource($profile) : null
        ]);
    }

    public function store(Request $request)
    {
        try {
            // Log incoming data for debugging
            \Log::info('Profile store request data:', $request->all());

            $validated = $request->validate([
                // User account fields (editable)
                'full_name' => 'nullable|string|max:255',
                'email' => 'nullable|email|unique:users,email,' . auth()->id(),
                'whatsapp_number' => [
                    'nullable',
                    'string',
                    'regex:/^08[0-9]{8,13}$/',
                    'unique:users,whatsapp_number,' . auth()->id()
                ],
                'rfid' => 'nullable|string|max:255',
                
                // Basic fields
                'nik' => 'nullable|string|max:20', // Increased from 16 to 20
                'birth_date' => 'nullable|date',
                'birth_place' => 'nullable|string|max:255',
                'gender' => 'nullable|in:Laki-laki,Perempuan',
                'address' => 'nullable|string',
                'postal_code' => 'nullable|string|max:10',
                'marital_status' => 'nullable|in:Belum Menikah,Menikah,Duda,Janda',
                'father_name' => 'nullable|string|max:255',
                'mother_name' => 'nullable|string|max:255',
                'baptism_place' => 'nullable|string|max:255',
                'baptism_date' => 'nullable|date',
                'sidi_place' => 'nullable|string|max:255',
                'sidi_date' => 'nullable|date',
                'previous_church' => 'nullable|string|max:255',
                'education' => 'nullable|string|max:255',
                'occupation' => 'nullable|string|max:255',
                
                // Additional fields from 52-field form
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
            ], [
                'whatsapp_number.regex' => 'Nomor WhatsApp harus format Indonesia yang diawali 08 (contoh: 081234567890)',
                'whatsapp_number.unique' => 'Nomor WhatsApp sudah terdaftar',
                'email.unique' => 'Email sudah terdaftar',
            ]);

            \Log::info('Validation passed');

            // Update user account data if provided
            $user = auth()->user();
            $userUpdates = [];
            
            if (isset($validated['full_name']) && $validated['full_name'] !== $user->full_name) {
                $userUpdates['full_name'] = $validated['full_name'];
                $userUpdates['name'] = $validated['full_name']; // Sync name with full_name
            }
            
            if (isset($validated['email']) && $validated['email'] !== $user->email) {
                $userUpdates['email'] = $validated['email'];
            }
            
            if (isset($validated['whatsapp_number']) && $validated['whatsapp_number'] !== $user->whatsapp_number) {
                $userUpdates['whatsapp_number'] = $validated['whatsapp_number'];
            }
            
            if (isset($validated['rfid']) && $validated['rfid'] !== $user->rfid) {
                $userUpdates['rfid'] = $validated['rfid'];
            }
            
            if (!empty($userUpdates)) {
                $user->update($userUpdates);
                \Log::info('User account data updated:', $userUpdates);
            }

            // Remove user fields from profile data
            unset($validated['full_name'], $validated['email'], $validated['whatsapp_number'], $validated['rfid']);

            // Sanitize: Convert empty strings to null for time fields
            $timeFields = ['jam_baptis', 'jam_sidi', 'jam_lahir', 'jam_meninggal'];
            foreach ($timeFields as $field) {
                if (isset($validated[$field]) && $validated[$field] === '') {
                    $validated[$field] = null;
                }
            }

            \Log::info('About to save profile');

            $existingProfile = auth()->user()->memberProfile()->first();

            if ($existingProfile && $existingProfile->profile_approved) {
                // If profile is already approved, save changes as draft/pending
                $profile = $existingProfile->update([
                    'pending_data' => $validated,
                    'is_pending_revision' => true,
                    // Keep the previous profile_approved status and approved_at
                ]);
                $message = 'Perubahan biodata berhasil diajukan dan sedang menunggu persetujuan admin. Status veriikasi Anda sebelumnya tetap terjaga.';
            } else {
                // If not approved yet (new or rejected previously), save directly
                $profile = auth()->user()->memberProfile()->updateOrCreate(
                    ['user_id' => auth()->id()],
                    array_merge($validated, [
                        'profile_approved' => false,
                        'profile_approved_at' => null, // Reset approval timestamp
                        'profile_approved_by' => null, // Reset approver
                        'rejection_reason' => null,    // Clear any previous rejection
                        'is_pending_revision' => false,
                        'pending_data' => null,
                    ])
                );
                $message = 'Biodata berhasil disimpan dan menunggu persetujuan admin.';
            }

            \Log::info('Profile saved successfully:', ['profile_id' => $existingProfile ? $existingProfile->id : (isset($profile->id) ? $profile->id : 'updated')]);

            // Return success response without redirect for Inertia
            return back()->with('success', $message);
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            \Log::error('Validation error:', ['errors' => $e->errors()]);
            throw $e;
        } catch (\Exception $e) {
            \Log::error('Profile save error:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            throw $e;
        }
    }

    public function update(Request $request)
    {
        return $this->store($request);
    }

    /**
     * Update basic user information (for rejected accounts to resubmit)
     */
    public function updateBasicInfo(Request $request)
    {
        try {
            $user = auth()->user();

            $validated = $request->validate([
                'full_name' => 'required|string|max:255',
                'email' => 'required|email|unique:users,email,' . $user->id,
                'whatsapp_number' => [
                    'required',
                    'string',
                    'regex:/^08[0-9]{8,13}$/',
                    'unique:users,whatsapp_number,' . $user->id
                ],
            ], [
                'whatsapp_number.regex' => 'Nomor WhatsApp harus format Indonesia yang diawali 08 (contoh: 081234567890)',
                'whatsapp_number.unique' => 'Nomor WhatsApp sudah terdaftar',
                'email.unique' => 'Email sudah terdaftar',
            ]);

            // Update user data
            $user->update([
                'full_name' => $validated['full_name'],
                'name' => $validated['full_name'], // Sync name with full_name
                'email' => $validated['email'],
                'whatsapp_number' => $validated['whatsapp_number'],
                'status' => 'pending', // Reset to pending for re-verification
                'msg_validation' => null, // Clear validation message
                'rejection_reason' => null, // Clear rejection reason
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Data berhasil diperbarui. Akun Anda akan diverifikasi kembali oleh admin.',
                'user' => $user->only(['id', 'full_name', 'email', 'whatsapp_number', 'status'])
            ]);
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            \Log::error('Basic info update error:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memperbarui data.'
            ], 500);
        }
    }
}
