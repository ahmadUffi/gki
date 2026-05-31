<?php

namespace App\Imports;

use App\Models\VIPGuest;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithCustomValueBinder;
use PhpOffice\PhpSpreadsheet\Cell\Cell;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Cell\DefaultValueBinder;

class VIPGuestImport extends DefaultValueBinder implements ToCollection, WithCustomValueBinder
{
    public function bindValue(Cell $cell, $value)
    {
        if (is_numeric($value)) {
            $cell->setValueExplicit($value, DataType::TYPE_STRING);
            return true;
        }

        // else return default behavior
        return parent::bindValue($cell, $value);
    }

    protected $eventId;
    protected $totalRows = 0;
    protected $successCount = 0;
    protected $skippedCount = 0;
    protected $errors = [];
    protected $headers = [];

    public function __construct(string $eventId)
    {
        $this->eventId = $eventId;
    }

    public function collection(Collection $rows)
    {
        if ($rows->isEmpty()) {
            return;
        }

        // Auto-detect header row by finding row that contains "nama_tamu"
        $headerRowIndex = null;
        foreach ($rows as $index => $row) {
            $rowValues = $row->map(function ($cell) {
                return strtolower(trim((string) $cell));
            })->toArray();
            
            // Check if this row contains "nama_tamu" or similar header indicators
            if (in_array('nama_tamu', $rowValues) || 
                in_array('namatamu', $rowValues) || 
                in_array('nama tamu', $rowValues)) {
                $headerRowIndex = $index;
                break;
            }
        }

        // If no header found, assume first row is header
        if ($headerRowIndex === null) {
            $headerRowIndex = 0;
            \Log::warning('Header row not found, using first row as header');
        }

        // Extract headers
        $headerRow = $rows->get($headerRowIndex);
        $this->headers = $headerRow->map(function ($header) {
            return strtolower(trim((string) $header));
        })->toArray();

        \Log::info('Excel headers detected', [
            'header_row_index' => $headerRowIndex + 1,
            'headers' => $this->headers
        ]);

        // Process data rows (skip all rows before and including header)
        foreach ($rows->skip($headerRowIndex + 1) as $index => $row) {
            $actualRowNumber = $index + 1; // Excel row number (1-based)
            
            // Skip completely empty rows
            $hasData = false;
            foreach ($row as $cell) {
                if (!empty(trim((string) $cell))) {
                    $hasData = true;
                    break;
                }
            }
            
            if (!$hasData) {
                \Log::debug("Skipping empty row", ['row' => $actualRowNumber]);
                continue;
            }
            
            $this->totalRows++;
            
            try {
                // Map row values to headers
                $rowData = [];
                foreach ($this->headers as $colIndex => $header) {
                    $cellValue = $row[$colIndex] ?? null;
                    // Convert to string and trim, but keep empty string as empty
                    $rowData[$header] = $cellValue !== null ? trim((string) $cellValue) : null;
                }
                
                // Debug: Log first 3 data rows
                if ($this->successCount < 3) {
                    \Log::info("Data row {$actualRowNumber}:", $rowData);
                }
                
                // Try different possible column names for nama_tamu
                $namaTamu = $this->getValue($rowData, ['nama_tamu', 'namatamu', 'nama tamu', 'nama', 'name']);
                
                // Validasi required field - nama_tamu MUST have value
                if (empty($namaTamu)) {
                    $this->addError($actualRowNumber, 'Nama tamu tidak boleh kosong');
                    continue;
                }

                // Prepare data with flexible column mapping
                // IMPORTANT: Don't skip if optional fields are empty!
                $data = [
                    'event_id' => $this->eventId,
                    'nama_tamu' => $namaTamu,
                    'no_kursi' => $this->getValue($rowData, ['no_kursi', 'no kursi', 'nokursi', 'no_kursi', 'kursi']),
                    'asal' => $this->getValue($rowData, ['asal', 'origin']),
                    'isinap' => $this->parseBoolean(
                        $this->getValue($rowData, ['isinap', 'inap', 'menginap'])
                    ),
                    'warna_kursi' => $this->parseColor(
                        $this->getValue($rowData, ['warna_kursi', 'warna kursi', 'warnakursi', 'warna'])
                    ),
                    'rfid' => $this->getValue($rowData, ['rfid', 'rfid_new', 'rfid new', 'rfidnew', 'nfc_id', 'nfcid']),
                ];
                
                // Convert empty strings to null for optional fields (except warna_kursi and isinap which have defaults)
                foreach ($data as $key => $value) {
                    if ($key !== 'nama_tamu' && $key !== 'event_id' && $key !== 'warna_kursi' && $key !== 'isinap') {
                        if ($value === '' || $value === null) {
                            $data[$key] = null;
                        }
                    }
                }
                
                // Ensure defaults are applied (parseColor and parseBoolean already handle this, but double-check)
                if (empty($data['isinap'])) {
                    $data['isinap'] = false;
                }
                if (empty($data['warna_kursi']) || $data['warna_kursi'] === null) {
                    $data['warna_kursi'] = '#5c5c5c';
                }

                // Validasi hex color (only if provided)
                if ($data['warna_kursi'] && !$this->isValidHexColor($data['warna_kursi'])) {
                    // Try to fix common issues
                    $color = $data['warna_kursi'];
                    if (!str_starts_with($color, '#')) {
                        $color = '#' . $color;
                    }
                    if ($this->isValidHexColor($color)) {
                        $data['warna_kursi'] = $color;
                    } else {
                        $this->addError($actualRowNumber, "Format warna kursi tidak valid: {$data['warna_kursi']} (menggunakan default)");
                        $data['warna_kursi'] = '#5c5c5c';
                    }
                }

                // Check duplikasi RFID (only if RFID is provided)
                if (!empty($data['rfid'])) {
                    $existingRfid = VIPGuest::where('event_id', $this->eventId)
                        ->where('rfid', $data['rfid'])
                        ->where('nama_tamu', '!=', $data['nama_tamu'])
                        ->exists();
                    
                    if ($existingRfid) {
                        $this->addError($actualRowNumber, "RFID {$data['rfid']} sudah digunakan oleh tamu lain (data di-skip)");
                        continue;
                    }
                }

                // Note: No kursi boleh duplikat, jadi tidak perlu validasi
                // Multiple guests can have the same seat number (area seating)

                // Merge Mode: Update if exists, Insert if new
                $existing = VIPGuest::where('event_id', $this->eventId)
                    ->where('nama_tamu', $data['nama_tamu'])
                    ->first();

                if ($existing) {
                    // Update existing
                    $existing->update($data);
                } else {
                    // Insert new with UUID
                    $data['id'] = (string) Str::uuid();
                    VIPGuest::create($data);
                }

                $this->successCount++;
                
            } catch (\Exception $e) {
                \Log::error("Error processing row {$actualRowNumber}", [
                    'error' => $e->getMessage(),
                    'trace' => $e->getTraceAsString()
                ]);
                $this->addError($actualRowNumber, 'Error: ' . $e->getMessage());
            }
        }
        
        \Log::info('Import completed', [
            'total_rows' => $this->totalRows,
            'success' => $this->successCount,
            'skipped' => $this->skippedCount,
            'error_count' => count($this->errors)
        ]);
    }

    protected function getValue(array $row, array $possibleKeys)
    {
        foreach ($possibleKeys as $key) {
            if (isset($row[$key])) {
                $value = trim((string) $row[$key]);
                if ($value !== '') {
                    return $value;
                }
            }
        }
        return null;
    }

    protected function parseBoolean($value): bool
    {
        // If null or empty, return false (default)
        if ($value === null || $value === '') {
            return false;
        }
        
        if (is_bool($value)) {
            return $value;
        }
        
        if (is_numeric($value)) {
            return (bool) $value;
        }
        
        $value = strtolower(trim((string) $value));
        return in_array($value, ['1', 'true', 'ya', 'yes', 'y', 't']);
    }

    protected function parseColor($value): string
    {
        // If null or empty, return default
        if ($value === null || $value === '' || trim((string) $value) === '') {
            return '#5c5c5c';
        }
        
        $value = trim((string) $value);
        
        // Add # if missing
        if (!str_starts_with($value, '#')) {
            $value = '#' . $value;
        }
        
        return strtoupper($value);
    }

    protected function isValidHexColor($color): bool
    {
        return preg_match('/^#[0-9A-F]{6}$/i', $color);
    }

    protected function addError(int $row, string $message): void
    {
        $this->skippedCount++;
        
        // Store all errors for logging, but only return first 20 to frontend
        $this->errors[] = [
            'row' => $row,
            'error' => $message,
        ];
        
        // Log error for debugging
        \Log::warning("Import error at row {$row}: {$message}");
    }

    public function getTotalRows(): int { return $this->totalRows; }
    public function getSuccessCount(): int { return $this->successCount; }
    public function getSkippedCount(): int { return $this->skippedCount; }
    public function getErrors(): array { 
        // Return only first 20 errors to avoid overwhelming the frontend
        return array_slice($this->errors, 0, 20);
    }
    public function getAllErrors(): array { 
        return $this->errors; 
    }
}
