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
            $table->string('warna_kursi', 7)->nullable()->after('no_kursi');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vip_guests', function (Blueprint $table) {
            $table->dropColumn('warna_kursi');
        });
    }
};
