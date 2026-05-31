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
        Schema::table('agendas', function (Blueprint $table) {
            // Rename jam to start_time
            $table->renameColumn('jam', 'start_time');
            
            // Add end_time column after start_time
            $table->string('end_time', 100)->nullable()->after('start_time');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('agendas', function (Blueprint $table) {
            // Remove end_time column
            $table->dropColumn('end_time');
            
            // Rename start_time back to jam
            $table->renameColumn('start_time', 'jam');
        });
    }
};
