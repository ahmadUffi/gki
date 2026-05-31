<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BankAccount;
use Illuminate\Http\Request;

class BankAccountController extends Controller
{
    /**
     * Store a newly created bank account in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'account_number' => 'required|string|max:50|unique:bank_accounts,account_number',
            'bank_name' => 'required|string|max:100',
            'account_holder_name' => 'required|string|max:100',
            'category' => 'required|in:Operasional,Pembangunan & Pemeliharaan,Bejana Kasih',
        ], [
            'account_number.required' => 'Nomor rekening wajib diisi',
            'account_number.max' => 'Nomor rekening maksimal 50 karakter',
            'account_number.unique' => 'Nomor rekening sudah terdaftar',
            'bank_name.required' => 'Nama bank wajib diisi',
            'bank_name.max' => 'Nama bank maksimal 100 karakter',
            'account_holder_name.required' => 'Nama pemilik rekening wajib diisi',
            'account_holder_name.max' => 'Nama pemilik rekening maksimal 100 karakter',
            'category.required' => 'Kategori wajib dipilih',
            'category.in' => 'Kategori tidak valid',
        ]);

        BankAccount::create($validated);

        return redirect()->back()->with('success', 'Rekening bank berhasil ditambahkan');
    }

    /**
     * Update the specified bank account in storage.
     */
    public function update(Request $request, $id)
    {
        $bankAccount = BankAccount::findOrFail($id);

        $validated = $request->validate([
            'account_number' => 'required|string|max:50|unique:bank_accounts,account_number,' . $id,
            'bank_name' => 'required|string|max:100',
            'account_holder_name' => 'required|string|max:100',
            'category' => 'required|in:Operasional,Pembangunan & Pemeliharaan,Bejana Kasih',
        ], [
            'account_number.required' => 'Nomor rekening wajib diisi',
            'account_number.max' => 'Nomor rekening maksimal 50 karakter',
            'account_number.unique' => 'Nomor rekening sudah terdaftar',
            'bank_name.required' => 'Nama bank wajib diisi',
            'bank_name.max' => 'Nama bank maksimal 100 karakter',
            'account_holder_name.required' => 'Nama pemilik rekening wajib diisi',
            'account_holder_name.max' => 'Nama pemilik rekening maksimal 100 karakter',
            'category.required' => 'Kategori wajib dipilih',
            'category.in' => 'Kategori tidak valid',
        ]);

        $bankAccount->update($validated);

        return redirect()->back()->with('success', 'Rekening bank berhasil diperbarui');
    }

    /**
     * Remove the specified bank account from storage.
     */
    public function destroy($id)
    {
        $bankAccount = BankAccount::findOrFail($id);
        $bankAccount->delete();

        return redirect()->back()->with('success', 'Rekening bank berhasil dihapus');
    }
}
