<?php

namespace Tests\Feature\Admin;

use App\Models\MemberProfile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FamilyHubManualMemberTest extends TestCase
{
    use RefreshDatabase;

    public function test_approving_manual_family_entry_creates_member_and_pending_profile(): void
    {
        $admin = User::factory()->create([
            'full_name' => 'Admin GKI',
            'role' => 'admin',
            'status' => 'approved',
        ]);

        $requestingMember = User::factory()->create([
            'full_name' => 'Anggota Pengaju',
            'role' => 'member',
            'status' => 'approved',
        ]);

        $profile = MemberProfile::create([
            'user_id' => $requestingMember->id,
            'list_keluarga' => [[
                'type' => 'manual',
                'nomor_id' => null,
                'hubungan' => 'Anak',
                'status' => 'menunggu',
                'catatan_admin' => null,
                'ditambahkan_pada' => now()->toIso8601String(),
                'nama' => 'Maria Manual',
                'nik' => '3301123456789000',
                'jenis_kelamin' => 'P',
                'email' => null,
                'no_hp' => null,
                'alamat' => 'Jl. Contoh No. 1',
                'tempat_lahir' => 'Purwokerto',
                'tanggal_lahir' => '2010-01-15',
                'status_nikah' => 'B',
                'status_baptis' => 'Sudah',
            ]],
        ]);

        $response = $this->actingAs($admin)
            ->post(route('admin.family-hub.approve', [
                'userId' => $requestingMember->id,
                'idx' => 0,
            ]));

        $response->assertRedirect();

        $approvedEntry = $profile->refresh()->list_keluarga[0];

        $this->assertSame('disetujui', $approvedEntry['status']);
        $this->assertNotEmpty($approvedEntry['nomor_id']);
        $this->assertNotEmpty($approvedEntry['linked_user_id']);

        $createdUser = User::findOrFail($approvedEntry['linked_user_id']);
        $createdProfile = MemberProfile::where('user_id', $createdUser->id)->firstOrFail();

        $this->assertSame('Maria Manual', $createdUser->full_name);
        $this->assertSame('member', $createdUser->role);
        $this->assertSame('approved', $createdUser->status);
        $this->assertSame($admin->id, $createdUser->account_approved_by);

        $this->assertSame($approvedEntry['nomor_id'], $createdProfile->nomor_id);
        $this->assertFalse($createdProfile->profile_approved);
        $this->assertSame('Perempuan', $createdProfile->gender);
        $this->assertSame('Belum Menikah', $createdProfile->marital_status);
    }
}
