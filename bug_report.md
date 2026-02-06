# Laporan Audit Bug & Keamanan Sistem PPDB

Berikut adalah hasil pengecekan sistem (Code Audit) yang saya lakukan. Ditemukan beberapa **celah keamanan** dan **bug logika** yang perlu diperbaiki untuk production.

## 🔴 Critical Severity (Wajib Diperbaiki)

### 1. Celah Keamanan: Siswa Bisa Memverifikasi Diri Sendiri (RLS Loopholes)
**Lokasi**: `supabase_setup.sql`
**Masalah**: Policy RLS saat ini adalah:
```sql
create policy "Students can update their own data." on students
  for update using (auth.uid() = id);
```
**Dampak**: Policy ini mengizinkan siswa mengupdate **SEMUA** kolom di baris data mereka, termasuk kolom `registration_status`. Seorang siswa yang mengerti teknis (hacker) bisa mengirim request API manual untuk mengubah statusnya menjadi `'verified'` tanpa persetujuan admin.
**Solusi**: Harus membatasi kolom apa saja yang boleh diupdate, atau memindahkan logika update status ke fungsi Database (Trigger/Function) yang hanya bisa diakses admin.

### 2. Validasi File Upload (Server-Side)
**Lokasi**: `app/dashboard/actions.ts`
**Masalah**: Kita hanya mengecek file di frontend (`accept=".pdf"`). Di server (`actions.ts`), tidak ada pengecekan **MIME Type** (isi file asli) maupun **Ukuran File**.
**Dampak**: Pengguna bisa mengupload file `.exe` berbahaya yang direname jadi `.pdf`, atau mengupload file 100MB yang menghabiskan bandwidth server.
**Solusi**: Tambahkan pengecekan `file.size` dan `file.type` di server action sebelum upload ke Supabase.

## 🟡 Medium Severity (Perlu Perhatian)

### 3. Redirect Halaman Login (Middleware)
**Lokasi**: `utils/supabase/middleware.ts` & `middleware.ts`
**Masalah**: Middleware saat ini mungkin tidak mendeteksi rute `/login` atau `/register` secara eksplisit untuk redirect user yang *sudah login*.
**Dampak**: User yang sudah login, jika mengetik manual `localhost:3000/login`, masih bisa melihat form login. Seharusnya otomatis dilempar ke dashboard.

### 4. Penumpukan Sampah File (Storage Bloat)
**Lokasi**: `app/dashboard/actions.ts`
**Masalah**: Setiap kali siswa mengupload ulang dokumen (misal salah upload), file baru dibuat dengan nama baru (`Date.now()`). File lama **TIDAK DIHAPUS**.
**Dampak**: Storage Supabase akan penuh dengan file sampah yang tidak terpakai.
**Solusi**: Hapus file lama sebelum upload file baru.

## 🟢 Low Severity (Saran Perbaikan)

### 5. Error Handling UI
**Lokasi**: Form Pendaftaran
**Masalah**: Jika upload gagal (misal koneksi putus), user tidak mendapat pesan error yang jelas di UI.
**Solusi**: Tambahkan `try-catch` yang proper dan tampilkan pesan error ("gagal upload") ke user.

---

**Rekomendasi Tindakan Selanjutnya:**
Apakah Anda ingin saya memperbaiki **Critical Severity (Poin 1 & 2)** terlebih dahulu?
