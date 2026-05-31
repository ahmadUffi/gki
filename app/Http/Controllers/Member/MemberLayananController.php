<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Atestasi;
use App\Models\Katekisasi;
use Illuminate\Http\Request;

class MemberLayananController extends Controller
{
    /**
     * Submit pengajuan katekisasi dari landing page (member login)
     */
    public function storeKatekisasi(Request $request)
    {
        $validated = $request->validate([
            'form_data' => 'required|array',
        ]);

        $katekisasi = Katekisasi::create([
            'katekisasi_number' => Katekisasi::generateNumber(),
            'user_id'           => auth()->id(),
            'form_data'         => $validated['form_data'],
            'status'            => 'pending',
        ]);

        return response()->json([
            'success'           => true,
            'katekisasi_number' => $katekisasi->katekisasi_number,
            'form_data'         => $katekisasi->form_data,
        ]);
    }

    /**
     * Submit pengajuan atestasi dari landing page (member login)
     */
    public function storeAtestasi(Request $request)
    {
        $validated = $request->validate([
            'destination_church'       => 'required|string|max:255',
            'destination_city'         => 'required|string|max:255',
            'reason'                   => 'nullable|string',
            'members'                  => 'required|array|min:1',
            'members.*.name'           => 'required|string',
            'members.*.birthPlace'     => 'nullable|string',
            'members.*.birthDate'      => 'nullable|date',
            'members.*.gender'         => 'required|in:L,P',
            'members.*.relation'       => 'nullable|string',
            'members.*.user_id'        => 'nullable|exists:users,id',
            'form_data'                => 'nullable|array',
        ]);

        $atestasi = Atestasi::create([
            'atestasi_number'  => Atestasi::generateNumber(),
            'user_id'          => auth()->id(),
            'destination_church' => $validated['destination_church'],
            'destination_city'   => $validated['destination_city'],
            'reason'             => $validated['reason'] ?? null,
            'members_data'       => $validated['members'],
            'form_data'          => $validated['form_data'] ?? null,
            'status'             => 'pending',
        ]);

        return response()->json([
            'success'         => true,
            'atestasi_number' => $atestasi->atestasi_number,
            'form_data'       => $atestasi->form_data,
        ]);
    }
}
