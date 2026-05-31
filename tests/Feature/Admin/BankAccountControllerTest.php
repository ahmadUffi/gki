<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use App\Models\BankAccount;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BankAccountControllerTest extends TestCase
{
    use RefreshDatabase;

    protected $admin;
    protected $member;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->create([
            'role' => 'admin',
            'status' => 'approved',
        ]);

        $this->member = User::factory()->create([
            'role' => 'member',
            'status' => 'approved',
        ]);
    }

    /** @test */
    public function admin_can_create_bank_account()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Rekening bank berhasil ditambahkan');

        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);
    }

    /** @test */
    public function admin_can_create_bank_account_with_pembangunan_category()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '9876543210',
                'bank_name' => 'Bank Mandiri',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Pembangunan & Pemeliharaan',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Rekening bank berhasil ditambahkan');

        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '9876543210',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);
    }

    /** @test */
    public function admin_can_create_bank_account_with_bejana_kasih_category()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '5555555555',
                'bank_name' => 'Bank BNI',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Bejana Kasih',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Rekening bank berhasil ditambahkan');

        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '5555555555',
            'category' => 'Bejana Kasih',
        ]);
    }

    /** @test */
    public function bank_account_creation_requires_account_number()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertSessionHasErrors('account_number');
    }

    /** @test */
    public function bank_account_creation_requires_bank_name()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertSessionHasErrors('bank_name');
    }

    /** @test */
    public function bank_account_creation_requires_account_holder_name()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'category' => 'Operasional',
            ]);

        $response->assertSessionHasErrors('account_holder_name');
    }

    /** @test */
    public function bank_account_creation_requires_category()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
            ]);

        $response->assertSessionHasErrors('category');
    }

    /** @test */
    public function bank_account_creation_validates_account_number_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => str_repeat('1', 51),
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertSessionHasErrors('account_number');
    }

    /** @test */
    public function bank_account_creation_validates_bank_name_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => str_repeat('a', 101),
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertSessionHasErrors('bank_name');
    }

    /** @test */
    public function bank_account_creation_validates_account_holder_name_max_length()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => str_repeat('a', 101),
                'category' => 'Operasional',
            ]);

        $response->assertSessionHasErrors('account_holder_name');
    }

    /** @test */
    public function bank_account_creation_validates_category_values()
    {
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Invalid Category',
            ]);

        $response->assertSessionHasErrors('category');
    }

    /** @test */
    public function bank_account_creation_enforces_unique_account_number()
    {
        // Create first bank account
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        // Try to create another with same account number
        $response = $this->actingAs($this->admin)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank Mandiri',
                'account_holder_name' => 'Gereja Test 2',
                'category' => 'Pembangunan & Pemeliharaan',
            ]);

        $response->assertSessionHasErrors('account_number');
    }

    /** @test */
    public function admin_can_update_bank_account()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->admin)
            ->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
                'account_number' => '0987654321',
                'bank_name' => 'Bank Mandiri',
                'account_holder_name' => 'Gereja Test Updated',
                'category' => 'Pembangunan & Pemeliharaan',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Rekening bank berhasil diperbarui');

        $this->assertDatabaseHas('bank_accounts', [
            'id' => $bankAccount->id,
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test Updated',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);
    }

    /** @test */
    public function admin_can_update_bank_account_keeping_same_account_number()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->admin)
            ->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
                'account_number' => '1234567890', // Same account number
                'bank_name' => 'Bank BCA Updated',
                'account_holder_name' => 'Gereja Test Updated',
                'category' => 'Operasional',
            ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Rekening bank berhasil diperbarui');

        $this->assertDatabaseHas('bank_accounts', [
            'id' => $bankAccount->id,
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA Updated',
        ]);
    }

    /** @test */
    public function bank_account_update_enforces_unique_account_number_except_self()
    {
        $bankAccount1 = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test 1',
            'category' => 'Operasional',
        ]);

        $bankAccount2 = BankAccount::create([
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test 2',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        // Try to update bankAccount2 with bankAccount1's account number
        $response = $this->actingAs($this->admin)
            ->put(route('admin.settings.bank-accounts.update', $bankAccount2->id), [
                'account_number' => '1234567890', // Already used by bankAccount1
                'bank_name' => 'Bank Mandiri',
                'account_holder_name' => 'Gereja Test 2',
                'category' => 'Pembangunan & Pemeliharaan',
            ]);

        $response->assertSessionHasErrors('account_number');
    }

    /** @test */
    public function bank_account_update_requires_all_fields()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->admin)
            ->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
                'account_number' => '0987654321',
                // Missing other fields
            ]);

        $response->assertSessionHasErrors(['bank_name', 'account_holder_name', 'category']);
    }

    /** @test */
    public function bank_account_update_validates_category_values()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->admin)
            ->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Invalid Category',
            ]);

        $response->assertSessionHasErrors('category');
    }

    /** @test */
    public function bank_account_update_returns_404_for_nonexistent_account()
    {
        $response = $this->actingAs($this->admin)
            ->put(route('admin.settings.bank-accounts.update', 99999), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertStatus(404);
    }

    /** @test */
    public function admin_can_delete_bank_account()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->admin)
            ->delete(route('admin.settings.bank-accounts.destroy', $bankAccount->id));

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Rekening bank berhasil dihapus');

        $this->assertDatabaseMissing('bank_accounts', [
            'id' => $bankAccount->id,
        ]);
    }

    /** @test */
    public function bank_account_delete_returns_404_for_nonexistent_account()
    {
        $response = $this->actingAs($this->admin)
            ->delete(route('admin.settings.bank-accounts.destroy', 99999));

        $response->assertStatus(404);
    }

    /** @test */
    public function member_cannot_create_bank_account()
    {
        $response = $this->actingAs($this->member)
            ->post(route('admin.settings.bank-accounts.store'), [
                'account_number' => '1234567890',
                'bank_name' => 'Bank BCA',
                'account_holder_name' => 'Gereja Test',
                'category' => 'Operasional',
            ]);

        $response->assertStatus(403);
    }

    /** @test */
    public function member_cannot_update_bank_account()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->member)
            ->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
                'account_number' => '0987654321',
                'bank_name' => 'Bank Mandiri',
                'account_holder_name' => 'Gereja Test Updated',
                'category' => 'Pembangunan & Pemeliharaan',
            ]);

        $response->assertStatus(403);
    }

    /** @test */
    public function member_cannot_delete_bank_account()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->actingAs($this->member)
            ->delete(route('admin.settings.bank-accounts.destroy', $bankAccount->id));

        $response->assertStatus(403);
    }

    /** @test */
    public function guest_cannot_create_bank_account()
    {
        $response = $this->post(route('admin.settings.bank-accounts.store'), [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response->assertRedirect(route('login'));
    }

    /** @test */
    public function guest_cannot_update_bank_account()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->put(route('admin.settings.bank-accounts.update', $bankAccount->id), [
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test Updated',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        $response->assertRedirect(route('login'));
    }

    /** @test */
    public function guest_cannot_delete_bank_account()
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $response = $this->delete(route('admin.settings.bank-accounts.destroy', $bankAccount->id));

        $response->assertRedirect(route('login'));
    }
}
