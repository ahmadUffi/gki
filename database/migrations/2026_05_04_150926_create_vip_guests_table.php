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
        Schema::create('vip_guests', function (Blueprint $table) {
            $table->id();
            $table->uuid('event_id');
            $table->string('nama_tamu', 255);
            $table->string('no_kursi', 50)->nullable();
            $table->string('asal', 255)->nullable();
            $table->boolean('isinap')->default(false);
            $table->string('rfid', 100)->nullable();
            $table->boolean('is_attended')->default(false);
            $table->timestamp('attended_at')->nullable();
            $table->timestamps();

            // Foreign key constraint with cascade delete
            $table->foreign('event_id')
                  ->references('id')
                  ->on('events')
                  ->onDelete('cascade');

            // Indexes for performance
            $table->index('event_id');
            $table->index('rfid');
            $table->index('is_attended');
            
            // Unique RFID per event (composite unique key)
            $table->unique(['event_id', 'rfid'], 'unique_rfid_per_event');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vip_guests');
    }
};
