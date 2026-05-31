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
        Schema::table('member_profiles', function (Blueprint $table) {
            // Kolom list_keluarga untuk menyimpan array nomor_id anggota keluarga
            $table->json('list_keluarga')->nullable()->after('marital_status');
            
            // Kolom list_ibadah untuk menyimpan array data ibadah
            $table->json('list_ibadah')->nullable()->after('list_keluarga');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('member_profiles', function (Blueprint $table) {
            $table->dropColumn(['list_keluarga', 'list_ibadah']);
        });
    }
};
