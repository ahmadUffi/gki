<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VIPGuest extends Model
{
    protected $table = 'vip_guests';
    
    // UUID primary key configuration
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'event_id',
        'nama_tamu',
        'no_kursi',
        'warna_kursi',
        'asal',
        'isinap',
        'rfid',
        'is_attended',
        'attended_at',
    ];

    protected $casts = [
        'isinap' => 'boolean',
        'is_attended' => 'boolean',
        'attended_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected $attributes = [
        'warna_kursi' => '#5c5c5c',
        'isinap' => false,
        'is_attended' => false,
    ];

    /**
     * Get the event that owns this VIP guest
     */
    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class, 'event_id');
    }

    /**
     * Check in the guest with RFID
     */
    public function checkIn(): void
    {
        $this->update([
            'is_attended' => true,
            'attended_at' => now(),
        ]);
    }

    /**
     * Get seat assignment display string
     */
    public function getSeatAssignmentAttribute(): string
    {
        $parts = array_filter([
            $this->no_kursi ? "Kursi {$this->no_kursi}" : null,
        ]);

        return implode(' ', $parts) ?: 'Tidak ada kursi';
    }
}
