<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pendeta extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama_pendeta',
        'gambar',
        'jabatan',
        'quote',
        'order',
        'periode',
        'selesai',
        'profile_img',
        'status',
    ];

    protected $casts = [
        'selesai' => 'datetime:Y-m-d',
    ];
}
