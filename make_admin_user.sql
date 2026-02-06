-- 1. DAFTAR DULU: Silahkan daftar akun baru di website (localhost:3000/register)
--    Gunakan email: admin.baru@sekolah.id
--    Password: terserah_anda

-- 2. JALANKAN SCRIPT INI DI SUPABASE SQL EDITOR:
--    Ganti 'admin.baru@sekolah.id' di bawah ini dengan email yang Anda daftarkan tadi jika berbeda.

UPDATE public.profiles
SET role = 'admin'
FROM auth.users
WHERE profiles.id = auth.users.id
AND auth.users.email = 'admin.baru@sekolah.id';

-- 3. VERIFIKASI:
--    Jalankan ini untuk melihat apakah role sudah berubah:
SELECT email, role 
FROM auth.users 
JOIN public.profiles ON auth.users.id = profiles.id
WHERE email = 'admin.baru@sekolah.id';
