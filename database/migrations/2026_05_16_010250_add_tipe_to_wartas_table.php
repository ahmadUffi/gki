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
        Schema::table('wartas', function (Blueprint $table) {
            $table->string('tipe')->default('Lengkap')->after('deskripsi_warta');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('wartas', function (Blueprint $table) {
            $table->dropColumn('tipe');
        });
    }
};
