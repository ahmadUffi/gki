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
        Schema::create('member_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            
            // Data Pribadi
            $table->string('nik')->nullable();
            $table->date('birth_date')->nullable();
            $table->string('birth_place')->nullable();
            $table->enum('gender', ['Laki-laki', 'Perempuan'])->nullable();
            $table->text('address')->nullable();
            $table->string('city')->nullable();
            $table->string('province')->nullable();
            $table->string('postal_code')->nullable();
            
            // Data Keluarga
            $table->enum('marital_status', ['Belum Menikah', 'Menikah', 'Duda', 'Janda'])->nullable();
            $table->string('spouse_name')->nullable();
            $table->string('father_name')->nullable();
            $table->string('mother_name')->nullable();
            
            // Data Gereja
            $table->string('baptism_place')->nullable();
            $table->date('baptism_date')->nullable();
            $table->string('sidi_place')->nullable();
            $table->date('sidi_date')->nullable();
            $table->string('previous_church')->nullable();
            
            // Data Pekerjaan & Pendidikan
            $table->string('education')->nullable();
            $table->string('occupation')->nullable();
            $table->string('company')->nullable();
            
            // Approval
            $table->boolean('profile_approved')->default(false);
            $table->timestamp('profile_approved_at')->nullable();
            $table->foreignId('profile_approved_by')->nullable()->constrained('users');
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('member_profiles');
    }
};
