<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\VIPGuest;
use App\Models\Agenda;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class EventController extends Controller
{
    /**
     * Display a listing of events
     */
    public function index(Request $request)
    {
        $query = Event::query();

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('nama_event', 'like', "%{$search}%")
                  ->orWhere('deskripsi', 'like', "%{$search}%")
                  ->orWhere('lokasi', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        // Pagination
        $perPage = $request->get('per_page', 12);
        $events = $query->latest('created_at')
                        ->with(['vipGuests', 'regularGuests'])
                        ->paginate($perPage);

        // Add statistics to each event
        $events->getCollection()->transform(function ($event) {
            $event->statistics = $event->statistics;
            return $event;
        });

        return Inertia::render('Admin/Events/Index', [
            'events' => $events,
            'filters' => $request->only(['search', 'per_page', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new event
     */
    public function create()
    {
        return Inertia::render('Admin/Events/Create');
    }

    /**
     * Store a newly created event
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_event' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'tanggal' => 'required|date',
            'waktu' => 'required|date_format:H:i',
            'lokasi' => 'required|string|max:255',
            'status' => 'required|in:Aktif,Dijadwalkan,Selesai,Dibatalkan',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        // Handle thumbnail upload
        $thumbnailPath = null;
        if ($request->hasFile('thumbnail')) {
            $file = $request->file('thumbnail');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('events', $filename, 'public');
            $validated['thumbnail'] = $path;
            $thumbnailPath = $path;
        }

        $event = Event::create($validated);

        // Automatically create corresponding Agenda entry
        $this->createAgendaFromEvent($event, $thumbnailPath);

        return redirect()->route('admin.events.index')
            ->with('success', 'Event berhasil ditambahkan dan agenda telah dibuat secara otomatis');
    }

    /**
     * Display the specified event with tabs
     */
    public function show(Request $request, string $id)
    {
        // Load event with vip_guests relationship for statistics
        $event = Event::with('vipGuests')->findOrFail($id);
        
        // Get ALL VIP guests (no pagination) - sorted by ID to maintain upload order
        $vipGuests = VIPGuest::where('event_id', $id)
            ->orderBy('id')
            ->get();
        
        // Load regular guests (not paginated for now)
        $regularGuests = $event->regularGuests()
            ->latest('arrived_at')
            ->get();

        // Add statistics
        $event->statistics = $event->statistics;
        
        // Manually set relationships
        $event->setRelation('regular_guests', $regularGuests);

        return Inertia::render('Admin/Events/Show', [
            'event' => $event,
            'vipGuests' => $vipGuests,
        ]);
    }

    /**
     * Show the form for editing the specified event
     */
    public function edit(string $id)
    {
        $event = Event::findOrFail($id);

        return Inertia::render('Admin/Events/Edit', [
            'event' => $event,
        ]);
    }

    /**
     * Update the specified event
     */
    public function update(Request $request, string $id)
    {
        $event = Event::findOrFail($id);

        $validated = $request->validate([
            'nama_event' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'tanggal' => 'required|date',
            'waktu' => 'required|date_format:H:i',
            'lokasi' => 'required|string|max:255',
            'status' => 'required|in:Aktif,Dijadwalkan,Selesai,Dibatalkan',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        // Handle thumbnail upload if new file provided
        if ($request->hasFile('thumbnail')) {
            // Delete old thumbnail
            if ($event->thumbnail && Storage::disk('public')->exists($event->thumbnail)) {
                Storage::disk('public')->delete($event->thumbnail);
            }

            $file = $request->file('thumbnail');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('events', $filename, 'public');
            $validated['thumbnail'] = $path;
        } else {
            // Remove thumbnail from validated data if no new file uploaded
            unset($validated['thumbnail']);
        }

        $event->update($validated);

        return redirect()->route('admin.events.index')
            ->with('success', 'Event berhasil diperbarui');
    }

    /**
     * Remove the specified event
     */
    public function destroy(string $id)
    {
        $event = Event::findOrFail($id);

        // Delete thumbnail file
        if ($event->thumbnail && Storage::disk('public')->exists($event->thumbnail)) {
            Storage::disk('public')->delete($event->thumbnail);
        }

        // Cascade delete will handle vip_guests and regular_guests
        $event->delete();

        return redirect()->route('admin.events.index')
            ->with('success', 'Event berhasil dihapus');
    }

    /**
     * Create an Agenda entry automatically from Event data
     * 
     * Field mappings:
     * - nama_event → judul
     * - deskripsi → deskripsi & keterangan_singkat
     * - tanggal → tanggal
     * - lokasi → location_url
     * - waktu → start_time
     * - kategori → 'offline' (auto-set)
     */
    private function createAgendaFromEvent(Event $event, ?string $thumbnailPath = null)
    {
        $agendaData = [
            'tanggal' => $event->tanggal,
            'start_time' => $event->waktu,
            'end_time' => null, // No end time from event
            'judul' => $event->nama_event,
            'kategori' => 'offline', // Auto-set to offline
            'location_url' => $event->lokasi,
            'keterangan_singkat' => $event->deskripsi,
            'deskripsi' => $event->deskripsi,
        ];

        // Copy thumbnail if exists
        if ($thumbnailPath) {
            // Copy the thumbnail file to agendas folder
            $originalFile = Storage::disk('public')->path($thumbnailPath);
            $filename = basename($thumbnailPath);
            $newPath = 'agendas/' . $filename;
            
            if (file_exists($originalFile)) {
                Storage::disk('public')->copy($thumbnailPath, $newPath);
                $agendaData['thumbnail'] = $newPath;
            }
        }

        Agenda::create($agendaData);
    }
}
