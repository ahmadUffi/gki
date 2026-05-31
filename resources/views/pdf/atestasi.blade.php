<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Surat Atestasi - {{ $atestasi->atestasi_number }}</title>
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
        .document-info {
            margin-bottom: 20px;
        }
        .document-info table {
            width: 100%;
            border-collapse: collapse;
        }
        .document-info td {
            padding: 5px 0;
            vertical-align: top;
        }
        .document-info td:first-child {
            width: 150px;
        }
        .content {
            text-align: justify;
            margin: 20px 0;
        }
        .members-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        .members-table th,
        .members-table td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
        }
        .members-table th {
            background-color: #f0f0f0;
            font-weight: bold;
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

    <div class="document-info">
        <table>
            <tr>
                <td>Nomor</td>
                <td>: {{ $atestasi->atestasi_number ?? '-' }}</td>
            </tr>
            <tr>
                <td>Lampiran</td>
                <td>: -</td>
            </tr>
            <tr>
                <td>Perihal</td>
                <td>: <strong>Surat Atestasi (Pindah Keanggotaan Gereja)</strong></td>
            </tr>
        </table>
    </div>

    <div class="content">
        <p>Kepada Yth.<br>
        <strong>Ketua MPH Jemaat</strong><br>
        {{ $atestasi->destination_church }}<br>
        {{ $atestasi->destination_city }}</p>

        <p>Dengan hormat,</p>

        <p>Bersama surat ini kami sampaikan bahwa anggota jemaat kami yang tersebut di bawah ini:</p>

        @if($atestasi->members_data && count($atestasi->members_data) > 0)
        <table class="members-table">
            <thead>
                <tr>
                    <th>No</th>
                    <th>Nama Lengkap</th>
                    <th>Tempat, Tanggal Lahir</th>
                    <th>Jenis Kelamin</th>
                    <th>Keterangan</th>
                </tr>
            </thead>
            <tbody>
                @foreach($atestasi->members_data as $index => $member)
                <tr>
                    <td>{{ $index + 1 }}</td>
                    <td>{{ $member['name'] ?? '-' }}</td>
                    <td>
                        @if(isset($member['birthPlace']) && isset($member['birthDate']))
                            {{ $member['birthPlace'] }}, {{ \Carbon\Carbon::parse($member['birthDate'])->format('d-m-Y') }}
                        @else
                            -
                        @endif
                    </td>
                    <td>{{ $member['gender'] === 'L' ? 'Laki-laki' : 'Perempuan' }}</td>
                    <td>{{ $member['relation'] ?? '-' }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
        @endif

        <p>Telah mengajukan permohonan untuk pindah keanggotaan ke gereja Saudara.</p>

        @if($atestasi->reason)
        <p><strong>Keterangan:</strong><br>
        {{ $atestasi->reason }}</p>
        @endif

        <p>Demikian surat atestasi ini kami sampaikan. Atas perhatian dan kerjasamanya, kami ucapkan terima kasih.</p>
    </div>

    <div class="signature clearfix">
        <div class="signature-box">
            <p>Purwokerto, {{ \Carbon\Carbon::parse($atestasi->created_at)->format('d F Y') }}</p>
            <p>Hormat kami,</p>
            <div class="signature-line">
                <strong>Ketua Majelis Jemaat</strong>
            </div>
        </div>
    </div>
</body>
</html>
