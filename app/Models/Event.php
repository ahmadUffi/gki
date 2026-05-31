<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Event extends Model
{
    use HasUuids;

    protected $table = 'events';

    protected $fillable = [
        'nama_event',
        'deskripsi',
        'tanggal',
        'waktu',
        'lokasi',
        'status',
        'thumbnail',
    ];

    protected $casts = [
        'tanggal' => 'date',
        'waktu' => 'datetime:H:i',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected $appends = [
        'total_vip',
        'total_regular',
        'vip_attended',
        'total_guests',
        'regular_guests_by_gender',
    ];

    /**
     * Get all VIP guests for this event
     */
    public function vipGuests(): HasMany
    {
        return $this->hasMany(VIPGuest::class, 'event_id');
    }

    /**
     * Get all regular guests for this event
     */
    public function regularGuests(): HasMany
    {
        return $this->hasMany(RegularGuest::class, 'event_id');
    }

    /**
     * Get total VIP guest count
     */
    public function getTotalVipAttribute(): int
    {
        return $this->vipGuests()->count();
    }

    /**
     * Get total regular guest count
     */
    public function getTotalRegularAttribute(): int
    {
        return $this->regularGuests()->count();
    }

    /**
     * Get attended VIP guest count
     */
    public function getVipAttendedAttribute(): int
    {
        return $this->vipGuests()->where('is_attended', true)->count();
    }

    /**
     * Get total guest count (VIP + Regular)
     */
    public function getTotalGuestsAttribute(): int
    {
        return $this->vipGuests()->count() + $this->regularGuests()->count();
    }

    /**
     * Get attended VIP guest count (alias for backward compatibility)
     */
    public function getAttendedVipCountAttribute(): int
    {
        return $this->vip_attended;
    }

    /**
     * Get regular guest count by gender
     */
    public function getRegularGuestsByGenderAttribute(): array
    {
        return [
            'Laki-laki' => $this->regularGuests()->where('gender', 'Laki-laki')->count(),
            'Perempuan' => $this->regularGuests()->where('gender', 'Perempuan')->count(),
        ];
    }

    /**
     * Get event statistics
     */
    public function getStatisticsAttribute(): array
    {
        return [
            'total_vip_guests' => $this->vipGuests()->count(),
            'total_regular_guests' => $this->regularGuests()->count(),
            'attended_vip_guests' => $this->attended_vip_count,
            'regular_guests_by_gender' => $this->regular_guests_by_gender,
            'total_guests' => $this->total_guests,
        ];
    }
}
