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
        Schema::create('regular_guests', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('event_id');
            $table->enum('gender', ['Laki-laki', 'Perempuan']);
            $table->timestamp('arrived_at')->useCurrent();
            $table->timestamps();

            // Foreign key constraint with cascade delete
            $table->foreign('event_id')
                  ->references('id')
                  ->on('events')
                  ->onDelete('cascade');

            // Indexes for performance
            $table->index('event_id');
            $table->index('gender');
            $table->index('arrived_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('regular_guests');
    }
};
