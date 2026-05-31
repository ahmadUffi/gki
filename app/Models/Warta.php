<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Warta extends Model
{
    protected $table = 'wartas';
    
    protected $fillable = [
        'judul_warta',
        'pdf_warta',
        'thumbnail',
        'deskripsi_warta',
        'tipe'
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
