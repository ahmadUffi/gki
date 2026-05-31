<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MemberProfile extends Model
{
    protected $fillable = [
        'user_id',
        // Basic fields
        'nik',
        'birth_date',
        'birth_place',
        'gender',
        'address',
        'postal_code',
        'marital_status',
        'father_name',
        'mother_name',
        'baptism_place',
        'baptism_date',
        'sidi_place',
        'sidi_date',
        'previous_church',
        'education',
        'occupation',
        'profile_approved',
        'profile_approved_at',
        'profile_approved_by',
        'pending_data',
        'is_pending_revision',
        'rejection_reason',
        
        // Additional fields from migration 2026_04_01_032447
        'nomor_id',
        'nama_alias',
        'golongan_darah',
        'etnis',
        'jurusan',
        'nomor_induk_siswa',
        'alamat_domisili',
        'kode_pos_domisili',
        'no_telp_rumah',
        'nomor_id_pasangan',
        'status_baptis',
        'nomor_induk_baptis',
        'nama_pengesah_satu',
        'nama_pengesah_dua',
        'jabatan_pengesah_satu',
        'jabatan_pengesah_dua',
        'jam_baptis',
        'nama_pendeta',
        'nomor_induk_gereja',
        'nomor_induk_sidi',
        'nama_pengesah_satu_sidi',
        'nama_pengesah_dua_sidi',
        'jabatan_pengesah_satu_sidi',
        'jabatan_pengesah_dua_sidi',
        'jam_sidi',
        'nama_pendeta_sidi',
        'lokasi_lahir',
        'jam_lahir',
        'jam_meninggal',
        'tanggal_meninggal',
        'lokasi_pemakaman',
        'nama_pendeta_pemakaman',
        
        // Family Hub & Ibadah fields
        'list_keluarga',
        'list_ibadah',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'baptism_date' => 'date',
        'sidi_date' => 'date',
        'profile_approved' => 'boolean',
        'profile_approved_at' => 'datetime',
        'pending_data' => 'array',
        'is_pending_revision' => 'boolean',
        'list_keluarga' => 'array',
        'list_ibadah' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function approvedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'profile_approved_by');
    }
}
