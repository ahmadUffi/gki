<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\VIPGuest;
use App\Imports\VIPGuestImport;
use App\Exports\VIPGuestExport;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Str;

class VIPGuestBulkController extends Controller
{
    /**
     * Import VIP guests from Excel
     */
    public function importExcel(Request $request, $eventId)
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls|max:5120', // 5MB
        ]);

        $event = Event::findOrFail($eventId);
        
        try {
            $import = new VIPGuestImport($eventId);
            Excel::import($import, $request->file('file'));
            
            $totalErrors = count($import->getAllErrors());
            
            \Log::info('Import summary', [
                'total_rows' => $import->getTotalRows(),
                'success' => $import->getSuccessCount(),
                'skipped' => $import->getSkippedCount(),
                'total_errors' => $totalErrors
            ]);
            
            return response()->json([
                'success' => true,
                'message' => 'Import berhasil',
                'data' => [
                    'total_rows' => $import->getTotalRows(),
                    'success_count' => $import->getSuccessCount(),
                    'skipped_count' => $import->getSkippedCount(),
                    'errors' => $import->getErrors(), // Only first 20
                    'total_errors' => $totalErrors,
                ],
            ]);
        } catch (\Exception $e) {
            \Log::error('Import failed', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Import gagal: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Delete all VIP guests in an event
     */
    public function deleteAll(Request $request, $eventId)
    {
        \Log::info('=== DELETE ALL START ===', [
            'eventId' => $eventId,
            'request_path' => $request->path(),
            'request_method' => $request->method(),
            'all_params' => $request->all()
        ]);
        
        try {
            // Check if event exists
            $event = Event::find($eventId);
            if (!$event) {
                \Log::error('Event not found', ['eventId' => $eventId]);
                return response()->json([
                    'success' => false,
                    'message' => 'Event tidak ditemukan',
                ], 404);
            }
            
            \Log::info('Event found', ['event_name' => $event->nama_event]);
            
            // Count guests
            $count = VIPGuest::where('event_id', $eventId)->count();
            $countRegular = \App\Models\RegularGuest::where('event_id', $eventId)->count();
            \Log::info('Guest count', ['vip_count' => $count, 'regular_count' => $countRegular]);
            
            // Delete guests
            $deleted = VIPGuest::where('event_id', $eventId)->delete();
            $deletedRegular = \App\Models\RegularGuest::where('event_id', $eventId)->delete();
            \Log::info('Guests deleted', ['vip_deleted' => $deleted, 'regular_deleted' => $deletedRegular]);
            
            return response()->json([
                'success' => true,
                'message' => "Berhasil menghapus {$count} tamu VIP dan {$countRegular} tamu Reguler",
                'data' => [
                    'deleted_count' => $count,
                    'deleted_regular_count' => $countRegular,
                ],
            ]);
        } catch (\Throwable $e) {
            \Log::error('=== DELETE ALL ERROR ===', [
                'eventId' => $eventId ?? 'null',
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Gagal menghapus data: ' . $e->getMessage(),
                'debug' => [
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ], 500);
        }
    }

    /**
     * Export VIP guests to Excel
     */
    public function exportExcel(Request $request, $eventId)
    {
        try {
            $event = Event::findOrFail($eventId);
            $filename = 'Tamu_VIP_' . Str::slug($event->nama_event) . '_' . date('Y-m-d') . '.xlsx';
            
            return Excel::download(new VIPGuestExport($eventId), $filename);
        } catch (\Exception $e) {
            \Log::error('Export VIP guests failed', [
                'eventId' => $eventId,
                'error' => $e->getMessage()
            ]);
            
            return response()->json([
                'success' => false,
                'message' => 'Gagal export data: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Download Excel template
     */
    public function downloadTemplate()
    {
        return Excel::download(new \App\Exports\VIPGuestTemplateExport(), 'Template_Tamu_VIP.xlsx');
    }
}
