<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VisiMisi extends Model
{
    protected $table = 'visi_misi';

    protected $fillable = [
        'type',
        'text_visi',
        'quote',
        'title',
        'description',
        'order',
        'status',
    ];

    protected $casts = [
        'order' => 'integer',
    ];

    // Scope untuk filter berdasarkan type
    public function scopeVisi($query)
    {
        return $query->where('type', 'visi');
    }

    public function scopeMisi($query)
    {
        return $query->where('type', 'misi')->orderBy('order');
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}
