<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Atestasi extends Model
{
    use HasFactory;

    protected $table = 'atestasi';

    protected $fillable = [
        'atestasi_number',
        'user_id',
        'destination_church',
        'destination_city',
        'reason',
        'members_data',
        'form_data',
        'status',
        'approved_by',
        'approved_at',
        'rejection_reason',
        'document_path',
    ];

    protected $casts = [
        'approved_at' => 'datetime',
        'members_data' => 'array',
        'form_data' => 'array',
    ];

    /**
     * Get the user that owns the atestasi
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the admin who approved the atestasi
     */
    public function approver()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    /**
     * Generate atestasi number
     */
    public static function generateNumber()
    {
        $year = date('Y');
        $lastAtestasi = self::whereYear('created_at', $year)
            ->orderBy('id', 'desc')
            ->first();

        if ($lastAtestasi) {
            $lastNumber = (int) substr($lastAtestasi->atestasi_number, -3);
            $newNumber = $lastNumber + 1;
        } else {
            $newNumber = 1;
        }

        return 'ANS-' . $year . '-' . str_pad($newNumber, 3, '0', STR_PAD_LEFT);
    }
}
