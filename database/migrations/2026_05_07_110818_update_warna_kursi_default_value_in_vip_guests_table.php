<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update existing NULL or empty warna_kursi values to #5c5c5c
        DB::table('vip_guests')
            ->whereNull('warna_kursi')
            ->orWhere('warna_kursi', '')
            ->update(['warna_kursi' => '#5c5c5c']);
        
        // Modify column to have default value
        Schema::table('vip_guests', function (Blueprint $table) {
            $table->string('warna_kursi', 7)->default('#5c5c5c')->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vip_guests', function (Blueprint $table) {
            $table->string('warna_kursi', 7)->nullable()->change();
        });
    }
};
