<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('vip_guests', function (Blueprint $table) {
            // Add unique constraint for nama_tamu per event
            $table->unique(['event_id', 'nama_tamu'], 'unique_nama_per_event');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vip_guests', function (Blueprint $table) {
            // Drop unique constraint
            $table->dropUnique('unique_nama_per_event');
        });
    }
};
