# Milestone 1 — Project Foundation

## Yang sudah disiapkan

- Struktur direktori awal.
- Halaman landing platform dan halaman informasi HITC.
- Placeholder route pendaftaran (belum menerima pendaftaran).
- Firebase Hosting configuration.
- Firebase Web SDK initialization placeholder.
- Authentication service skeleton untuk Email/Password dan Google.
- File-storage adapter placeholder (belum terhubung ke provider).
- Baseline Firestore Security Rules dengan prinsip deny-by-default.
- Dokumen SRS dan decision log.

## Yang perlu dilakukan pemilik proyek di akun Firebase

1. Buka Firebase Console dan buat project baru. ID yang disarankan: `himasi-digital-platform` (harus tersedia secara global; jika sudah dipakai pilih ID lain).
2. Tambahkan Web App pada project. Salin konfigurasi web app ke `public/assets/js/firebase/config.js`.
3. Buat Cloud Firestore Database. Rekomendasi lokasi: `asia-southeast2` (Jakarta), karena pengguna utama berada di Indonesia. Pilihan lokasi tidak dapat diubah setelah database dibuat.
4. Di Authentication, aktifkan Email/Password dan Google.
5. Pastikan authorized domains mencakup domain `web.app` yang akan digunakan.
6. Pasang Firebase CLI: `npm install -g firebase-tools`.
7. Login: `firebase login`.
8. Dari root repository, jalankan `firebase use --add` lalu pilih project yang baru dibuat.
9. Deploy Hosting: `firebase deploy --only hosting`.
10. Setelah Firestore aktif, uji Rules dengan Firebase Emulator terlebih dahulu. Deploy Rules dan indexes hanya setelah pengujian lulus: `firebase deploy --only firestore:rules,firestore:indexes`.

## Konfigurasi frontend

Edit `public/assets/js/firebase/config.js` dan isi objek `firebaseConfig` sesuai Firebase Console. Nilai web config memang digunakan di browser; jangan pernah menaruh service-account key, private key, atau kredensial admin di file publik.

## Super Admin pertama

Setelah Firestore dibuat, buat dokumen `users/{uid}` untuk akun pengurus yang ditetapkan sebagai Super Admin melalui Firebase Console. Gunakan UID akun dari Authentication, role `super_admin`, dan `assignedEventIds: []`. Jangan menambahkan fungsi promosi role dari halaman publik.

## Batas Milestone 1

Firebase Project, repository GitHub jarak jauh, dan deployment publik belum dibuat dari paket ini karena memerlukan akses dan tindakan pada akun milik organisasi. Project starter sudah disiapkan agar bisa dihubungkan setelah project dibuat. Firestore Rules yang disertakan adalah baseline awal dan belum diuji melalui Emulator; jangan deploy ke data produksi sebelum pengujian.
