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
            // Additional personal data fields
            $table->string('nomor_id')->nullable()->after('id');
            $table->string('nama_alias')->nullable()->after('nomor_id');
            $table->string('golongan_darah')->nullable()->after('gender');
            $table->string('etnis')->nullable()->after('golongan_darah');
            $table->string('jurusan')->nullable()->after('education');
            $table->string('nomor_induk_siswa')->nullable()->after('jurusan');
            
            // Additional address fields
            $table->text('alamat_domisili')->nullable()->after('address');
            $table->string('kode_pos_domisili')->nullable()->after('alamat_domisili');
            $table->string('no_telp_rumah')->nullable()->after('kode_pos_domisili');
            
            // Additional family fields
            $table->string('nomor_id_pasangan')->nullable()->after('spouse_name');
            
            // Baptism additional fields
            $table->string('status_baptis')->nullable()->after('baptism_date');
            $table->string('nomor_induk_baptis')->nullable()->after('status_baptis');
            $table->string('nama_pengesah_satu')->nullable()->after('nomor_induk_baptis');
            $table->string('nama_pengesah_dua')->nullable()->after('nama_pengesah_satu');
            $table->string('jabatan_pengesah_satu')->nullable()->after('nama_pengesah_dua');
            $table->string('jabatan_pengesah_dua')->nullable()->after('jabatan_pengesah_satu');
            $table->time('jam_baptis')->nullable()->after('jabatan_pengesah_dua');
            $table->string('nama_pendeta')->nullable()->after('baptism_place');
            
            // Church additional fields
            $table->string('nomor_induk_gereja')->nullable()->after('previous_church');
            $table->string('nomor_induk_sidi')->nullable()->after('sidi_date');
            $table->string('nama_pengesah_satu_sidi')->nullable()->after('nomor_induk_sidi');
            $table->string('nama_pengesah_dua_sidi')->nullable()->after('nama_pengesah_satu_sidi');
            $table->string('jabatan_pengesah_satu_sidi')->nullable()->after('nama_pengesah_dua_sidi');
            $table->string('jabatan_pengesah_dua_sidi')->nullable()->after('jabatan_pengesah_satu_sidi');
            $table->time('jam_sidi')->nullable()->after('jabatan_pengesah_dua_sidi');
            $table->string('nama_pendeta_sidi')->nullable()->after('sidi_place');
            
            // Birth additional fields
            $table->string('lokasi_lahir')->nullable()->after('birth_place');
            $table->time('jam_lahir')->nullable()->after('lokasi_lahir');
            
            // Death fields (optional)
            $table->time('jam_meninggal')->nullable()->after('jam_lahir');
            $table->date('tanggal_meninggal')->nullable()->after('jam_meninggal');
            $table->string('lokasi_pemakaman')->nullable()->after('tanggal_meninggal');
            $table->string('nama_pendeta_pemakaman')->nullable()->after('lokasi_pemakaman');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('member_profiles', function (Blueprint $table) {
            $table->dropColumn([
                'nomor_id',
                'nama_alias', 
                'golongan_darah',
                'etnis',
                'jurusan',
                'nomor_induk_siswa',
                'alamat_domisili',
                'kode_pos_domisili',
                'no_telp_rumah',
                'nomor_id_pasangan',
                'status_baptis',
                'nomor_induk_baptis',
                'nama_pengesah_satu',
                'nama_pengesah_dua',
                'jabatan_pengesah_satu',
                'jabatan_pengesah_dua',
                'jam_baptis',
                'nama_pendeta',
                'nomor_induk_gereja',
                'nomor_induk_sidi',
                'nama_pengesah_satu_sidi',
                'nama_pengesah_dua_sidi',
                'jabatan_pengesah_satu_sidi',
                'jabatan_pengesah_dua_sidi',
                'jam_sidi',
                'nama_pendeta_sidi',
                'lokasi_lahir',
                'jam_lahir',
                'jam_meninggal',
                'tanggal_meninggal',
                'lokasi_pemakaman',
                'nama_pendeta_pemakaman'
            ]);
        });
    }
};