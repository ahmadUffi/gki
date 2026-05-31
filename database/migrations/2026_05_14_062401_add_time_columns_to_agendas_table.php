<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::hasColumn('agendas', 'start_time')) {
            DB::statement('ALTER TABLE agendas MODIFY start_time TIME NULL AFTER tanggal');
        } else {
            Schema::table('agendas', function ($table) {
                $table->time('start_time')->nullable()->after('tanggal');
            });
        }

        if (Schema::hasColumn('agendas', 'end_time')) {
            DB::statement('ALTER TABLE agendas MODIFY end_time TIME NULL AFTER start_time');
        } else {
            Schema::table('agendas', function ($table) {
                $table->time('end_time')->nullable()->after('start_time');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('agendas', 'end_time')) {
            DB::statement('ALTER TABLE agendas MODIFY end_time VARCHAR(100) NULL AFTER start_time');
        }

        if (Schema::hasColumn('agendas', 'start_time')) {
            DB::statement('ALTER TABLE agendas MODIFY start_time VARCHAR(100) NULL AFTER tanggal');
        }
    }
};
