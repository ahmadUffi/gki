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
            $table->json('pending_data')->nullable()->after('profile_approved_by');
            $table->boolean('is_pending_revision')->default(false)->after('pending_data');
            $table->text('rejection_reason')->nullable()->after('is_pending_revision');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('member_profiles', function (Blueprint $table) {
            $table->dropColumn(['pending_data', 'is_pending_revision', 'rejection_reason']);
        });
    }
};
