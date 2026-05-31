# Entity Relationship Diagram (ERD) - GKI Martadireja

Dokumen ini menjelaskan struktur database dan relasi antar tabel dalam aplikasi GKI Martadireja.

## Database Schema

```mermaid
erDiagram
    USERS ||--|| MEMBER_PROFILES : "has one"
    USERS ||--o{ ATESTASI : "submits"
    USERS ||--o{ KATEKISASI : "submits"
    USERS ||--o{ USERS : "approves (self-reference)"
    
    USERS {
        bigint id PK
        string full_name
        string email
        string whatsapp_number
        string rfid
        string password
        string role "admin, member, guest"
        string status "pending, approved, rejected"
        datetime account_approved_at
        bigint account_approved_by FK
    }

    MEMBER_PROFILES {
        bigint id PK
        bigint user_id FK
        string nomor_id "ID Jemaat"
        string nik
        string nama_alias
        date birth_date
        string birth_place
        string gender "L/W"
        string address
        string marital_status "B, M, C, T"
        string father_name
        string mother_name
        string status_baptis
        date baptism_date
        string baptism_place
        date sidi_date
        string sidi_place
        string profile_approved "boolean"
        datetime profile_approved_at
        bigint profile_approved_by FK
    }

    ATESTASI {
        bigint id PK
        string atestasi_number
        bigint user_id FK
        string destination_church
        string reason
        string status "pending, approved, rejected"
        bigint approved_by FK
        datetime approved_at
        string document_path
    }

    KATEKISASI {
        bigint id PK
        string katekisasi_number
        bigint user_id FK
        json form_data
        string status "pending, approved, rejected"
        bigint approved_by FK
        datetime approved_at
        string document_path
    }
```

## Deskripsi Relasi

### 1. User & Member Profile (One-to-One)
Setiap `User` dengan role member memiliki tepat satu `MemberProfile`. Tabel `users` menyimpan informasi autentikasi dan kontak dasar, sedangkan `member_profiles` menyimpan data biodata jemaat yang lebih lengkap (data gerejawi, baptis, sidi, dll).

### 2. User & Atestasi/Katekisasi (One-to-Many)
Seorang `User` dapat mengajukan banyak permohonan `Atestasi` (surat pindah) atau pendaftaran `Katekisasi` (bina iman) sepanjang waktu.

### 3. Approval System (Self-Reference & Cross-Table FK)
- Tabel **Users** memiliki relasi ke dirinya sendiri melalui `account_approved_by` (Admin menyetujui akun Member).
- Tabel **MemberProfiles**, **Atestasi**, dan **Katekisasi** semua memiliki kolom `approved_by` yang merujuk pada `id` di tabel `users` (Admin yang menyetujui data/layanan tersebut).

## Hal yang Perlu Didiskusikan (Open Discussion)

1. **Relasi Keluarga**: Saat ini relasi keluarga belum ada di level database (masih manual input teks di Profil atau Family Hub). Apakah kita perlu membuat tabel `families` atau `family_members` agar antar akun jemaat bisa saling terhubung secara sistem?
2. **Absensi Ibadah**: Belum ada tabel untuk menyimpan histori kehadiran ibadah (menggunakan RFID). Kita perlu merancang tabel `attendances` yang terhubung ke `users` dan `events`/`schedules`.
3. **Data Pasangan**: Di `member_profiles` ada kolom `nomor_id_pasangan`. Apakah ini sebaiknya berupa foreign key langsung ke `member_profiles.id` atau tetap berupa string ID?
