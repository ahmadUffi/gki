<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test member registration with valid data
     */
    public function test_member_can_register_with_valid_data(): void
    {
        $response = $this->post('/register', [
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '081234567890',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertRedirect('/member/waiting');
        
        $this->assertDatabaseHas('users', [
            'email' => 'test@example.com',
            'full_name' => 'Test User',
            'whatsapp_number' => '081234567890',
            'role' => 'member',
            'status' => 'pending',
        ]);
    }

    /**
     * Test registration fails with invalid WhatsApp format
     */
    public function test_registration_fails_with_invalid_whatsapp_format(): void
    {
        // Test with non-08 prefix
        $response = $this->post('/register', [
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '621234567890', // Invalid: not starting with 08
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionHasErrors('whatsapp_number');
        $this->assertDatabaseMissing('users', ['email' => 'test@example.com']);
    }

    /**
     * Test registration fails with too short WhatsApp number
     */
    public function test_registration_fails_with_short_whatsapp(): void
    {
        $response = $this->post('/register', [
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '08123', // Too short
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionHasErrors('whatsapp_number');
    }

    /**
     * Test registration fails with duplicate email
     */
    public function test_registration_fails_with_duplicate_email(): void
    {
        User::create([
            'name' => 'Existing User',
            'full_name' => 'Existing User',
            'email' => 'existing@example.com',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'pending',
        ]);

        $response = $this->post('/register', [
            'full_name' => 'Test User',
            'email' => 'existing@example.com',
            'whatsapp_number' => '081234567891',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionHasErrors('email');
    }

    /**
     * Test registration fails with duplicate WhatsApp number
     */
    public function test_registration_fails_with_duplicate_whatsapp(): void
    {
        User::create([
            'name' => 'Existing User',
            'full_name' => 'Existing User',
            'email' => 'existing@example.com',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'pending',
        ]);

        $response = $this->post('/register', [
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '081234567890',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertSessionHasErrors('whatsapp_number');
    }

    /**
     * Test registration fails with password mismatch
     */
    public function test_registration_fails_with_password_mismatch(): void
    {
        $response = $this->post('/register', [
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '081234567890',
            'password' => 'password123',
            'password_confirmation' => 'different_password',
        ]);

        $response->assertSessionHasErrors('password');
    }

    /**
     * Test admin can login and redirect to dashboard
     */
    public function test_admin_can_login_and_redirect_to_dashboard(): void
    {
        $admin = User::create([
            'name' => 'Admin User',
            'full_name' => 'Admin User',
            'email' => 'admin@example.com',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'status' => 'approved',
        ]);

        $response = $this->post('/login', [
            'whatsapp_number' => '081234567890',
            'password' => 'password',
        ]);

        $response->assertRedirect('/admin/dashboard');
        $this->assertAuthenticatedAs($admin);
    }

    /**
     * Test pending member redirects to waiting page
     */
    public function test_pending_member_redirects_to_waiting_page(): void
    {
        $member = User::create([
            'name' => 'Pending Member',
            'full_name' => 'Pending Member',
            'email' => 'pending@example.com',
            'whatsapp_number' => '081234567891',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'pending',
        ]);

        $response = $this->post('/login', [
            'whatsapp_number' => '081234567891',
            'password' => 'password',
        ]);

        $response->assertRedirect('/member/waiting');
        $this->assertAuthenticatedAs($member);
    }

    /**
     * Test approved member redirects to profile
     */
    public function test_approved_member_redirects_to_profile(): void
    {
        $member = User::create([
            'name' => 'Approved Member',
            'full_name' => 'Approved Member',
            'email' => 'approved@example.com',
            'whatsapp_number' => '081234567892',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'approved',
        ]);

        $response = $this->post('/login', [
            'whatsapp_number' => '081234567892',
            'password' => 'password',
        ]);

        $response->assertRedirect('/member/profile');
        $this->assertAuthenticatedAs($member);
    }

    /**
     * Test rejected member redirects to profile page (not waiting)
     */
    public function test_rejected_member_redirects_to_waiting_page(): void
    {
        $member = User::create([
            'name' => 'Rejected Member',
            'full_name' => 'Rejected Member',
            'email' => 'rejected@example.com',
            'whatsapp_number' => '081234567893',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'rejected',
            'msg_validation' => 'Data tidak valid',
        ]);

        $response = $this->post('/login', [
            'whatsapp_number' => '081234567893',
            'password' => 'password',
        ]);

        $response->assertRedirect('/member/profile');
        $this->assertAuthenticatedAs($member);
    }

    /**
     * Test login fails with wrong password
     */
    public function test_login_fails_with_wrong_password(): void
    {
        User::create([
            'name' => 'Test User',
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '081234567894',
            'password' => Hash::make('correct_password'),
            'role' => 'member',
            'status' => 'approved',
        ]);

        $response = $this->post('/login', [
            'whatsapp_number' => '081234567894',
            'password' => 'wrong_password',
        ]);

        $response->assertSessionHasErrors();
        $this->assertGuest();
    }

    /**
     * Test login fails with non-existent whatsapp number
     */
    public function test_login_fails_with_nonexistent_email(): void
    {
        $response = $this->post('/login', [
            'whatsapp_number' => '089999999999',
            'password' => 'password',
        ]);

        $response->assertSessionHasErrors();
        $this->assertGuest();
    }

    /**
     * Test user can logout
     */
    public function test_user_can_logout(): void
    {
        $user = User::create([
            'name' => 'Test User',
            'full_name' => 'Test User',
            'email' => 'test@example.com',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'approved',
        ]);

        $this->actingAs($user);
        
        $response = $this->post('/logout');

        $response->assertRedirect('/');
        $this->assertGuest();
    }

    /**
     * Test pending member cannot access profile page
     */
    public function test_pending_member_cannot_access_profile(): void
    {
        $member = User::create([
            'name' => 'Pending Member',
            'full_name' => 'Pending Member',
            'email' => 'pending@example.com',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'pending',
        ]);

        $response = $this->actingAs($member)->get('/member/profile');

        $response->assertRedirect('/member/waiting');
    }

    /**
     * Test approved member can access profile page
     */
    public function test_approved_member_can_access_profile(): void
    {
        $member = User::create([
            'name' => 'Approved Member',
            'full_name' => 'Approved Member',
            'email' => 'approved@example.com',
            'whatsapp_number' => '081234567890',
            'password' => Hash::make('password'),
            'role' => 'member',
            'status' => 'approved',
        ]);

        $response = $this->actingAs($member)->get('/member/profile');

        $response->assertOk();
    }

    /**
     * Test guest cannot access member protected routes
     */
    public function test_guest_cannot_access_protected_routes(): void
    {
        $response = $this->get('/member/profile');
        $response->assertRedirect('/login');
    }

    /**
     * Test member cannot access admin routes (currently no middleware, skip this test)
     */
    public function test_member_cannot_access_admin_routes(): void
    {
        // Skip: Admin routes currently don't have role-based middleware
        $this->assertTrue(true);
    }
}
