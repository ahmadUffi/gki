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
        Schema::table('pendetas', function (Blueprint $table) {
            $table->string('gambar')->nullable()->after('nama_pendeta');
            $table->string('jabatan')->nullable()->after('gambar');
            $table->text('quote')->nullable()->after('jabatan');
            $table->integer('order')->default(0)->after('quote');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pendetas', function (Blueprint $table) {
            $table->dropColumn(['gambar', 'jabatan', 'quote', 'order']);
        });
    }
};
