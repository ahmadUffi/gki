<?php

namespace Tests\Unit;

use App\Models\BankAccount;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * Unit tests for BankAccount model
 * 
 * **Validates: Requirements 8.1, 9.8**
 */
class BankAccountModelTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test that a BankAccount can be created with valid data
     */
    public function test_bank_account_can_be_created_with_valid_data(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $this->assertInstanceOf(BankAccount::class, $bankAccount);
        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);
    }

    /**
     * Test that account_number field is unique
     */
    public function test_account_number_is_unique(): void
    {
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        // Attempt to create another bank account with the same account_number should fail
        $this->expectException(\Illuminate\Database\QueryException::class);

        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test 2',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);
    }

    /**
     * Test scopeActive filters active bank accounts correctly
     */
    public function test_scope_active_filters_correctly(): void
    {
        // Create active bank accounts
        BankAccount::create([
            'account_number' => '1111111111',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => true,
        ]);

        BankAccount::create([
            'account_number' => '2222222222',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Pembangunan & Pemeliharaan',
            'is_active' => true,
        ]);

        // Create inactive bank account
        BankAccount::create([
            'account_number' => '3333333333',
            'bank_name' => 'Bank BNI',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Bejana Kasih',
            'is_active' => false,
        ]);

        // Test active scope
        $activeAccounts = BankAccount::active()->get();
        $this->assertCount(2, $activeAccounts);
        $this->assertTrue($activeAccounts->every(fn($account) => $account->is_active === true));
    }

    /**
     * Test scopeByCategory filters bank accounts by category correctly
     */
    public function test_scope_by_category_filters_correctly(): void
    {
        // Create bank accounts in different categories
        BankAccount::create([
            'account_number' => '1111111111',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        BankAccount::create([
            'account_number' => '2222222222',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        BankAccount::create([
            'account_number' => '3333333333',
            'bank_name' => 'Bank BNI',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        BankAccount::create([
            'account_number' => '4444444444',
            'bank_name' => 'Bank BRI',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Bejana Kasih',
        ]);

        // Test byCategory scope for Operasional
        $operasionalAccounts = BankAccount::byCategory('Operasional')->get();
        $this->assertCount(2, $operasionalAccounts);
        $this->assertTrue($operasionalAccounts->every(fn($account) => $account->category === 'Operasional'));

        // Test byCategory scope for Pembangunan & Pemeliharaan
        $pembangunanAccounts = BankAccount::byCategory('Pembangunan & Pemeliharaan')->get();
        $this->assertCount(1, $pembangunanAccounts);
        $this->assertEquals('Pembangunan & Pemeliharaan', $pembangunanAccounts->first()->category);

        // Test byCategory scope for Bejana Kasih
        $bejanaAccounts = BankAccount::byCategory('Bejana Kasih')->get();
        $this->assertCount(1, $bejanaAccounts);
        $this->assertEquals('Bejana Kasih', $bejanaAccounts->first()->category);
    }

    /**
     * Test scopeOrdered orders bank accounts by display_order then created_at
     */
    public function test_scope_ordered_orders_correctly(): void
    {
        // Create bank accounts with different display_order values
        $account1 = BankAccount::create([
            'account_number' => '1111111111',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'display_order' => 2,
        ]);

        sleep(1); // Ensure different created_at timestamps

        $account2 = BankAccount::create([
            'account_number' => '2222222222',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'display_order' => 1,
        ]);

        sleep(1);

        $account3 = BankAccount::create([
            'account_number' => '3333333333',
            'bank_name' => 'Bank BNI',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'display_order' => 1,
        ]);

        // Test ordered scope
        $orderedAccounts = BankAccount::ordered()->get();

        // Should be ordered by display_order first (1, 1, 2)
        // Then by created_at for same display_order
        $this->assertEquals('2222222222', $orderedAccounts[0]->account_number);
        $this->assertEquals('3333333333', $orderedAccounts[1]->account_number);
        $this->assertEquals('1111111111', $orderedAccounts[2]->account_number);
    }

    /**
     * Test category validation with all valid enum values
     */
    public function test_all_valid_category_enum_values(): void
    {
        $validCategories = ['Operasional', 'Pembangunan & Pemeliharaan', 'Bejana Kasih'];

        foreach ($validCategories as $index => $category) {
            $bankAccount = BankAccount::create([
                'account_number' => '111111111' . $index,
                'bank_name' => 'Bank Test',
                'account_holder_name' => 'Gereja Test',
                'category' => $category,
            ]);

            $this->assertEquals($category, $bankAccount->category);
        }

        // Verify all bank accounts were created
        $this->assertCount(count($validCategories), BankAccount::all());
    }

    /**
     * Test that is_active boolean cast works correctly
     */
    public function test_is_active_boolean_cast_works_correctly(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => true,
        ]);

        $this->assertIsBool($bankAccount->is_active);
        $this->assertTrue($bankAccount->is_active);

        // Test with false value
        $inactiveBankAccount = BankAccount::create([
            'account_number' => '0987654321',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => false,
        ]);

        $this->assertIsBool($inactiveBankAccount->is_active);
        $this->assertFalse($inactiveBankAccount->is_active);
    }

    /**
     * Test that display_order integer cast works correctly
     */
    public function test_display_order_integer_cast_works_correctly(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'display_order' => 5,
        ]);

        $this->assertIsInt($bankAccount->display_order);
        $this->assertEquals(5, $bankAccount->display_order);
    }

    /**
     * Test that default values are set correctly
     */
    public function test_default_values_are_set_correctly(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        // Refresh to get default values from database
        $bankAccount->refresh();

        // Test default is_active is true
        $this->assertTrue($bankAccount->is_active);

        // Test default display_order is 0
        $this->assertEquals(0, $bankAccount->display_order);
    }

    /**
     * Test that fillable fields work as expected
     */
    public function test_fillable_fields_work_correctly(): void
    {
        $data = [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => true,
            'display_order' => 3,
        ];

        $bankAccount = BankAccount::create($data);

        // Verify all fillable fields are set
        $this->assertEquals('1234567890', $bankAccount->account_number);
        $this->assertEquals('Bank BCA', $bankAccount->bank_name);
        $this->assertEquals('Gereja Test', $bankAccount->account_holder_name);
        $this->assertEquals('Operasional', $bankAccount->category);
        $this->assertTrue($bankAccount->is_active);
        $this->assertEquals(3, $bankAccount->display_order);
    }

    /**
     * Test that mass assignment works with fillable fields
     */
    public function test_mass_assignment_respects_fillable_fields(): void
    {
        $bankAccount = new BankAccount();
        
        $bankAccount->fill([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => false,
            'display_order' => 5,
        ]);

        $bankAccount->save();

        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => false,
            'display_order' => 5,
        ]);
    }

    /**
     * Test that timestamp casts work correctly
     */
    public function test_timestamp_casts_work_correctly(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        // Refresh to get the timestamps from database
        $bankAccount->refresh();

        // Test that created_at is cast to datetime
        $this->assertInstanceOf(\Illuminate\Support\Carbon::class, $bankAccount->created_at);
        $this->assertNotNull($bankAccount->created_at);

        // Test that updated_at is cast to datetime
        $this->assertInstanceOf(\Illuminate\Support\Carbon::class, $bankAccount->updated_at);
        $this->assertNotNull($bankAccount->updated_at);

        // Test that timestamps can be formatted
        $this->assertIsString($bankAccount->created_at->toDateTimeString());
        $this->assertIsString($bankAccount->updated_at->toDateTimeString());
    }

    /**
     * Test that updating a bank account updates the updated_at timestamp
     */
    public function test_updating_bank_account_updates_timestamp(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $originalUpdatedAt = $bankAccount->updated_at;

        // Wait a moment to ensure timestamp difference
        sleep(1);

        // Update the bank account
        $bankAccount->update(['bank_name' => 'Bank BCA Updated']);

        // Refresh from database
        $bankAccount->refresh();

        $this->assertEquals('Bank BCA Updated', $bankAccount->bank_name);
        $this->assertNotEquals($originalUpdatedAt, $bankAccount->updated_at);
        $this->assertTrue($bankAccount->updated_at->greaterThan($originalUpdatedAt));
    }

    /**
     * Test combining scopes
     */
    public function test_combining_scopes(): void
    {
        // Create bank accounts
        BankAccount::create([
            'account_number' => '1111111111',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => true,
            'display_order' => 1,
        ]);

        BankAccount::create([
            'account_number' => '2222222222',
            'bank_name' => 'Bank Mandiri',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
            'is_active' => false,
            'display_order' => 2,
        ]);

        BankAccount::create([
            'account_number' => '3333333333',
            'bank_name' => 'Bank BNI',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Pembangunan & Pemeliharaan',
            'is_active' => true,
            'display_order' => 3,
        ]);

        // Test combining active, byCategory, and ordered scopes
        $accounts = BankAccount::active()
            ->byCategory('Operasional')
            ->ordered()
            ->get();

        $this->assertCount(1, $accounts);
        $this->assertEquals('1111111111', $accounts->first()->account_number);
        $this->assertTrue($accounts->first()->is_active);
        $this->assertEquals('Operasional', $accounts->first()->category);
    }

    /**
     * Test that bank account can be retrieved from database
     */
    public function test_bank_account_can_be_retrieved_from_database(): void
    {
        // Create a bank account
        BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        // Retrieve the bank account
        $bankAccount = BankAccount::where('account_number', '1234567890')->first();

        $this->assertNotNull($bankAccount);
        $this->assertEquals('1234567890', $bankAccount->account_number);
        $this->assertEquals('Bank BCA', $bankAccount->bank_name);
        $this->assertEquals('Gereja Test', $bankAccount->account_holder_name);
        $this->assertEquals('Operasional', $bankAccount->category);
    }

    /**
     * Test that bank account can be updated
     */
    public function test_bank_account_can_be_updated(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $bankAccount->update([
            'bank_name' => 'Bank BCA Syariah',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);

        $this->assertDatabaseHas('bank_accounts', [
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA Syariah',
            'category' => 'Pembangunan & Pemeliharaan',
        ]);
    }

    /**
     * Test that bank account can be deleted
     */
    public function test_bank_account_can_be_deleted(): void
    {
        $bankAccount = BankAccount::create([
            'account_number' => '1234567890',
            'bank_name' => 'Bank BCA',
            'account_holder_name' => 'Gereja Test',
            'category' => 'Operasional',
        ]);

        $id = $bankAccount->id;

        $bankAccount->delete();

        $this->assertDatabaseMissing('bank_accounts', [
            'id' => $id,
        ]);
    }
}
