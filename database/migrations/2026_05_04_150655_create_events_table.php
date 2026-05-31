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
        Schema::create('events', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama_event', 255);
            $table->text('deskripsi')->nullable();
            $table->date('tanggal');
            $table->time('waktu');
            $table->string('lokasi', 255);
            $table->enum('status', ['Aktif', 'Dijadwalkan', 'Selesai', 'Dibatalkan'])
                  ->default('Dijadwalkan');
            $table->string('thumbnail')->nullable();
            $table->timestamps();

            // Indexes for performance
            $table->index('tanggal');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
