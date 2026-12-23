# Decision Log

| ID | Keputusan | Status | Catatan |
|---|---|---|---|
| ADR-001 | Platform awal dikhususkan untuk kompetisi HIMASI | Accepted | Event type `competition`; non-kompetisi berada di luar scope rilis pertama. |
| ADR-002 | Hosting menggunakan Firebase Hosting | Accepted | Static hosting; tidak memerlukan VPS. |
| ADR-003 | Database menggunakan Cloud Firestore | Accepted | Security Rules wajib sebelum data peserta sungguhan dimasukkan. |
| ADR-004 | Auth mendukung Email/Password dan Google | Accepted | Gunakan satu Firebase Auth account; tangani linking akun dengan email sama. |
| ADR-005 | Role: `participant`, `event_admin`, `super_admin` | Accepted | Event Admin hanya memiliki akses ke event yang ditugaskan. |
| ADR-006 | File disimpan di penyedia eksternal | Accepted in principle | Provider belum dipilih. Wajib private-by-default dan akses admin per event. |
| ADR-007 | Pas foto tidak diminta | Accepted | Pembaruan operasional dari Ketua Panitia; berbeda dari Juklak halaman 9. |
| ADR-008 | Pendaftaran UI/UX: individu atau tim maksimal 2 orang | Accepted | Mengikuti Juklak halaman 3. |
| ADR-009 | Pendaftaran Infografis: individu | Accepted | Mengikuti Juklak halaman 4. |
| ADR-010 | Biaya UI/UX Rp100.000 dan Infografis Rp50.000 | Accepted for HITC 2026 | Nilai dibuat sebagai konfigurasi kategori/event, tidak hard-coded ke seluruh event. |
| ADR-011 | Pengumpulan karya tetap melalui tautan eksternal pada rilis awal | Accepted for HITC 2026 | Juklak menyebut Linktree https://linktr.ee/HITC2026; tautan event baru harus dikonfirmasi. |
| ADR-012 | Jadwal HITC 2026 diperlakukan historis | Accepted | Jadwal Januari–Februari 2026 sudah berlalu per 22 Desember 2026. |
| ADR-013 | Firebase Storage tidak digunakan pada paket Spark | Accepted | Cloud Storage for Firebase memerlukan Blaze untuk bucket; gunakan provider eksternal. |
| ADR-014 | Firestore connection test memakai koleksi sementara `connection_tests/{uid}` | Accepted for development | Hanya pengguna terautentikasi yang dapat membuat/membaca/menghapus dokumen uji miliknya; dokumen dibersihkan setelah tes. |

## Open decisions

- Nama dan detail rekening/QRIS pembayaran.
- Provider penyimpanan eksternal dan mekanisme akses privat.
- Tanggal pendaftaran dan kegiatan untuk event yang akan datang.
- Apakah Surat Pernyataan Komitmen diunggah saat registrasi atau saat pengumpulan karya.
- Cara final mencegah anggota tim mendaftar lebih dari satu kategori.
- Batas ukuran dan format bukti transfer/bukti follow.
