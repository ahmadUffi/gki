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
        Schema::create('atestasi', function (Blueprint $table) {
            $table->id();
            $table->string('atestasi_number')->unique(); // ANS-2024-001
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade');
            
            // Destination church information
            $table->string('destination_church');
            $table->string('destination_city');
            $table->text('reason')->nullable();
            
            // Status: pending, approved, rejected
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
            
            // Approval information
            $table->foreignId('approved_by')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamp('approved_at')->nullable();
            $table->text('rejection_reason')->nullable();
            
            // Document path (if generated)
            $table->string('document_path')->nullable();
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('atestasi');
    }
};
