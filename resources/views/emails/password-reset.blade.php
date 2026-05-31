<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f3f4f6;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            padding: 40px 30px;
            text-align: center;
        }
        .header img {
            width: 80px;
            height: 80px;
            margin-bottom: 15px;
        }
        .header h1 {
            color: #ffffff;
            margin: 0;
            font-size: 28px;
            font-weight: 700;
        }
        .content {
            padding: 40px 30px;
        }
        .greeting {
            font-size: 18px;
            color: #1f2937;
            margin-bottom: 20px;
            font-weight: 600;
        }
        .message {
            font-size: 15px;
            color: #4b5563;
            line-height: 1.6;
            margin-bottom: 30px;
        }
        .button-container {
            text-align: center;
            margin: 35px 0;
        }
        .button {
            display: inline-block;
            padding: 16px 40px;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            color: #ffffff;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            font-size: 16px;
            box-shadow: 0 4px 6px rgba(245, 158, 11, 0.3);
            transition: all 0.3s ease;
        }
        .button:hover {
            box-shadow: 0 6px 8px rgba(245, 158, 11, 0.4);
            transform: translateY(-2px);
        }
        .info-box {
            background-color: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 15px 20px;
            margin: 25px 0;
            border-radius: 6px;
        }
        .info-box p {
            margin: 0;
            font-size: 14px;
            color: #92400e;
            line-height: 1.5;
        }
        .link-box {
            background-color: #f9fafb;
            padding: 15px;
            border-radius: 6px;
            margin: 20px 0;
            word-break: break-all;
        }
        .link-box p {
            margin: 0 0 8px 0;
            font-size: 13px;
            color: #6b7280;
            font-weight: 600;
        }
        .link-box a {
            color: #2563eb;
            font-size: 13px;
            text-decoration: none;
        }
        .footer {
            background-color: #f9fafb;
            padding: 30px;
            text-align: center;
            border-top: 1px solid #e5e7eb;
        }
        .footer p {
            margin: 5px 0;
            font-size: 13px;
            color: #6b7280;
        }
        .footer .church-name {
            font-weight: 700;
            color: #d97706;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <h1>Reset Password</h1>
        </div>

        <!-- Content -->
        <div class="content">
            <p class="greeting">Halo, {{ $user->full_name }}</p>
            
            <p class="message">
                Kami menerima permintaan untuk mereset password akun Anda di sistem GKI Martadireja. 
                Klik tombol di bawah ini untuk membuat password baru:
            </p>

            <div class="button-container">
                <a href="{{ $resetLink }}" class="button">Reset Password</a>
            </div>

            <div class="info-box">
                <p>
                    <strong>⏰ Link ini akan kadaluarsa dalam 60 menit.</strong><br>
                    Jika Anda tidak meminta reset password, abaikan email ini dan password Anda tidak akan berubah.
                </p>
            </div>

            <p class="message">
                Jika tombol di atas tidak berfungsi, salin dan tempel URL berikut ke browser Anda:
            </p>

            <div class="link-box">
                <p>Link Reset Password:</p>
                <a href="{{ $resetLink }}">{{ $resetLink }}</a>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p class="church-name">GKI Martadireja</p>
            <p>Sistem Informasi Manajemen Gereja</p>
            <p style="margin-top: 15px; font-size: 12px;">
                Email ini dikirim secara otomatis, mohon tidak membalas email ini.
            </p>
        </div>
    </div>
</body>
</html>
