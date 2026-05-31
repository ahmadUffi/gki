<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProfileResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            
            // Data Pribadi - hanya yang perlu ditampilkan
            'nomor_id' => $this->nomor_id,
            'nama_alias' => $this->nama_alias,
            'nik' => $this->nik, // Bisa di-mask jika perlu: substr($this->nik, 0, 4) . '********' . substr($this->nik, -4)
            'birth_date' => $this->birth_date,
            'birth_place' => $this->birth_place,
            'gender' => $this->gender,
            'golongan_darah' => $this->golongan_darah,
            'etnis' => $this->etnis,
            'education' => $this->education,
            'jurusan' => $this->jurusan,
            'occupation' => $this->occupation,
            'nomor_induk_siswa' => $this->nomor_induk_siswa,
            
            // Alamat & Kontak
            'address' => $this->address,
            'postal_code' => $this->postal_code,
            'alamat_domisili' => $this->alamat_domisili,
            'kode_pos_domisili' => $this->kode_pos_domisili,
            'no_telp_rumah' => $this->no_telp_rumah,
            
            // Data Keluarga
            'marital_status' => $this->marital_status,
            'nomor_id_pasangan' => $this->nomor_id_pasangan,
            'father_name' => $this->father_name,
            'mother_name' => $this->mother_name,
            
            // Data Baptis
            'status_baptis' => $this->status_baptis,
            'baptism_date' => $this->baptism_date,
            'baptism_place' => $this->baptism_place,
            'nomor_induk_baptis' => $this->nomor_induk_baptis,
            'nama_pengesah_satu' => $this->nama_pengesah_satu,
            'nama_pengesah_dua' => $this->nama_pengesah_dua,
            'jabatan_pengesah_satu' => $this->jabatan_pengesah_satu,
            'jabatan_pengesah_dua' => $this->jabatan_pengesah_dua,
            'jam_baptis' => $this->jam_baptis,
            'nama_pendeta' => $this->nama_pendeta,
            
            // Data Gereja & Sidi
            'nomor_induk_gereja' => $this->nomor_induk_gereja,
            'previous_church' => $this->previous_church,
            'sidi_date' => $this->sidi_date,
            'sidi_place' => $this->sidi_place,
            'nomor_induk_sidi' => $this->nomor_induk_sidi,
            'nama_pengesah_satu_sidi' => $this->nama_pengesah_satu_sidi,
            'nama_pengesah_dua_sidi' => $this->nama_pengesah_dua_sidi,
            'jabatan_pengesah_satu_sidi' => $this->jabatan_pengesah_satu_sidi,
            'jabatan_pengesah_dua_sidi' => $this->jabatan_pengesah_dua_sidi,
            'jam_sidi' => $this->jam_sidi,
            'nama_pendeta_sidi' => $this->nama_pendeta_sidi,
            
            // Data Kelahiran
            'lokasi_lahir' => $this->lokasi_lahir,
            'jam_lahir' => $this->jam_lahir,
            
            // Data Kematian
            'jam_meninggal' => $this->jam_meninggal,
            'tanggal_meninggal' => $this->tanggal_meninggal,
            'lokasi_pemakaman' => $this->lokasi_pemakaman,
            'nama_pendeta_pemakaman' => $this->nama_pendeta_pemakaman,
            
            // Status Approval & Revison
            'profile_approved' => $this->profile_approved,
            'profile_approved_at' => $this->profile_approved_at,
            'is_pending_revision' => $this->is_pending_revision,
            'pending_data' => $this->pending_data,
            'rejection_reason' => $this->rejection_reason,
            
            // Timestamps
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
