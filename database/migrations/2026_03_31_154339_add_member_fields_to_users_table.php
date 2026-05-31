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
        Schema::table('users', function (Blueprint $table) {
            $table->string('full_name')->nullable()->after('name');
            $table->string('whatsapp_number')->unique()->nullable()->after('email');
            $table->enum('role', ['admin', 'member'])->default('member')->after('password');
            $table->timestamp('account_approved_at')->nullable()->after('role');
            $table->foreignId('account_approved_by')->nullable()->constrained('users')->after('account_approved_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['account_approved_by']);
            $table->dropColumn([
                'full_name',
                'whatsapp_number',
                'role',
                'account_approved_at',
                'account_approved_by'
            ]);
        });
    }
};
