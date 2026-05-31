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
        // Drop existing table if exists
        Schema::dropIfExists('visi_misi');
        
        // Create table with correct structure
        Schema::create('visi_misi', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['visi', 'misi']); // Tipe: visi atau misi
            $table->text('text_visi')->nullable(); // Text visi (hanya untuk type visi)
            $table->text('quote')->nullable(); // Quote/Firman (hanya untuk type visi)
            $table->string('title')->nullable(); // Title (hanya untuk type misi)
            $table->text('description')->nullable(); // Deskripsi (hanya untuk type misi)
            $table->integer('order')->default(0); // Order untuk misi
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('visi_misi');
    }
};