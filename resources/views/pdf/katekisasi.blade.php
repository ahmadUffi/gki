<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Surat Katekisasi - {{ $katekisasi->katekisasi_number }}</title>
    <style>
        body {
            font-family: 'Times New Roman', Times, serif;
            font-size: 12pt;
            line-height: 1.6;
            margin: 40px;
            color: #000;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #000;
            padding-bottom: 15px;
        }
        .header h1 {
            margin: 0;
            font-size: 18pt;
            font-weight: bold;
        }
        .header p {
            margin: 5px 0;
            font-size: 11pt;
        }
        .title {
            text-align: center;
            margin: 30px 0;
        }
        .title h2 {
            margin: 0;
            font-size: 16pt;
            font-weight: bold;
            text-decoration: underline;
        }
        .document-info {
            margin-bottom: 20px;
        }
        .info-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        .info-table td {
            padding: 8px 10px;
            vertical-align: top;
        }
        .info-table td:first-child {
            width: 200px;
            font-weight: bold;
        }
        .info-table td:nth-child(2) {
            width: 20px;
        }
        .section-title {
            font-weight: bold;
            margin-top: 20px;
            margin-bottom: 10px;
            font-size: 13pt;
        }
        .signature {
            margin-top: 50px;
        }
        .signature-box {
            float: right;
            width: 250px;
            text-align: center;
        }
        .signature-line {
            margin-top: 80px;
            border-top: 1px solid #000;
            padding-top: 5px;
        }
        .clearfix::after {
            content: "";
            display: table;
            clear: both;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>GEREJA KRISTEN JAWA PURWOKERTO</h1>
        <p>Jl. Gereja No. 123, Purwokerto, Jawa Tengah</p>
        <p>Telp: (0281) 123456 | Email: info@gkjpurwokerto.org</p>
    </div>

    <div class="title">
        <h2>FORMULIR PENDAFTARAN KATEKISASI (SIDI)</h2>
        <p>Nomor: {{ $katekisasi->katekisasi_number ?? '-' }}</p>
    </div>

    @php
        $formData = $katekisasi->form_data ?? [];
    @endphp

    <div class="section-title">DATA PRIBADI</div>
    <table class="info-table">
        <tr>
            <td>Nama Lengkap</td>
            <td>:</td>
            <td>{{ $formData['namaLengkap'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Tempat, Tanggal Lahir</td>
            <td>:</td>
            <td>
                @if(isset($formData['tempatLahir']) && isset($formData['tanggalLahir']))
                    {{ $formData['tempatLahir'] }}, {{ \Carbon\Carbon::parse($formData['tanggalLahir'])->format('d F Y') }}
                @else
                    -
                @endif
            </td>
        </tr>
        <tr>
            <td>Alamat</td>
            <td>:</td>
            <td>{{ $formData['alamat'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Nomor Telepon</td>
            <td>:</td>
            <td>{{ $formData['telepon'] ?? '-' }}</td>
        </tr>
    </table>

    <div class="section-title">DATA BAPTIS</div>
    <table class="info-table">
        <tr>
            <td>Tempat Baptis</td>
            <td>:</td>
            <td>{{ $formData['tempatBaptis'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Tanggal Baptis</td>
            <td>:</td>
            <td>
                @if(isset($formData['tanggalBaptis']))
                    {{ \Carbon\Carbon::parse($formData['tanggalBaptis'])->format('d F Y') }}
                @else
                    -
                @endif
            </td>
        </tr>
    </table>

    <div class="section-title">DATA ORANG TUA</div>
    <table class="info-table">
        <tr>
            <td>Nama Ayah</td>
            <td>:</td>
            <td>{{ $formData['ayahNama'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Ayah Anggota Gereja</td>
            <td>:</td>
            <td>{{ $formData['ayahAnggotaGereja'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Nama Ibu</td>
            <td>:</td>
            <td>{{ $formData['ibuNama'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Ibu Anggota Gereja</td>
            <td>:</td>
            <td>{{ $formData['ibuAnggotaGereja'] ?? '-' }}</td>
        </tr>
        <tr>
            <td>Alamat Orang Tua</td>
            <td>:</td>
            <td>{{ $formData['alamatOrangtua'] ?? '-' }}</td>
        </tr>
    </table>

    <div class="section-title">INFORMASI PERMOHONAN</div>
    <table class="info-table">
        <tr>
            <td>Tempat Permohonan</td>
            <td>:</td>
            <td>{{ $formData['tempatPermohonan'] ?? 'Purwokerto' }}</td>
        </tr>
        <tr>
            <td>Tanggal Permohonan</td>
            <td>:</td>
            <td>
                @if(isset($formData['tanggalPermohonan']))
                    {{ \Carbon\Carbon::parse($formData['tanggalPermohonan'])->format('d F Y') }}
                @else
                    {{ \Carbon\Carbon::parse($katekisasi->created_at)->format('d F Y') }}
                @endif
            </td>
        </tr>
        <tr>
            <td>Nama Pemohon</td>
            <td>:</td>
            <td>{{ $formData['pemohonNama'] ?? $formData['namaLengkap'] ?? '-' }}</td>
        </tr>
    </table>

    <div class="signature clearfix">
        <div class="signature-box">
            <p>{{ $formData['tempatPermohonan'] ?? 'Purwokerto' }}, {{ \Carbon\Carbon::parse($katekisasi->created_at)->format('d F Y') }}</p>
            <p>Pemohon,</p>
            <div class="signature-line">
                <strong>{{ $formData['pemohonNama'] ?? $formData['namaLengkap'] ?? '-' }}</strong>
            </div>
        </div>
    </div>
</body>
</html>
