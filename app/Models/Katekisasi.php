<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Katekisasi extends Model
{
    use HasFactory;

    protected $table = 'katekisasi';

    protected $fillable = [
        'katekisasi_number',
        'user_id',
        'form_data',
        'status',
        'approved_by',
        'approved_at',
        'rejection_reason',
        'document_path',
    ];

    protected $casts = [
        'form_data' => 'array',
        'approved_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function approver()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public static function generateNumber()
    {
        $year = date('Y');
        $last = self::whereYear('created_at', $year)->orderBy('id', 'desc')->first();

        if ($last) {
            $lastNumber = (int) substr($last->katekisasi_number, -3);
            $newNumber = $lastNumber + 1;
        } else {
            $newNumber = 1;
        }

        return 'KAT-' . $year . '-' . str_pad($newNumber, 3, '0', STR_PAD_LEFT);
    }
}
