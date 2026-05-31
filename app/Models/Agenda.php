<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Agenda extends Model
{
    protected $table = 'agendas';
    
    protected $fillable = [
        'tanggal',
        'start_time',
        'end_time',
        'judul',
        'kategori',
        'thumbnail',
        'location_url',
        'keterangan_singkat',
        'deskripsi'
    ];

    protected $casts = [
        'tanggal' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the start_time attribute in H:i format for form inputs
     */
    public function getStartTimeAttribute($value)
    {
        if (!$value) return null;
        
        // Try to parse as datetime first
        try {
            $date = new \DateTime($value);
            return $date->format('H:i');
        } catch (\Exception $e) {
            // If it fails, try to extract time from string
            if (preg_match('/(\d{2}):(\d{2})/', $value, $matches)) {
                return $matches[1] . ':' . $matches[2];
            }
        }
        
        return $value;
    }

    /**
     * Get the end_time attribute in H:i format for form inputs
     */
    public function getEndTimeAttribute($value)
    {
        if (!$value) return null;
        
        // Try to parse as datetime first
        try {
            $date = new \DateTime($value);
            return $date->format('H:i');
        } catch (\Exception $e) {
            // If it fails, try to extract time from string
            if (preg_match('/(\d{2}):(\d{2})/', $value, $matches)) {
                return $matches[1] . ':' . $matches[2];
            }
        }
        
        return $value;
    }
}
