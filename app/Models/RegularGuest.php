<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RegularGuest extends Model
{
    use HasUuids;

    protected $table = 'regular_guests';

    protected $fillable = [
        'event_id',
        'gender',
        'arrived_at',
    ];

    protected $casts = [
        'arrived_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the event that owns this regular guest
     */
    public function event(): BelongsTo
    {
        return $this->belongsTo(Event::class, 'event_id');
    }

    /**
     * Boot method to set arrived_at automatically
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($guest) {
            if (!$guest->arrived_at) {
                $guest->arrived_at = now();
            }
        });
    }
}
