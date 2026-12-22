# Software Requirements Specification (SRS)

## HIMASI Digital Platform — Competition Management

**Versi:** 1.0 (finalisasi kebutuhan awal)  
**Tanggal:** 22 Desember 2026  
**Organisasi:** Himpunan Mahasiswa Sistem Informasi (HIMASI), Fakultas Sains dan Teknologi, UNIPDU Jombang  
**Modul pertama:** HIMASI IT Competition (HITC)

> Dokumen ini menggabungkan keputusan bisnis yang dikonfirmasi Ketua Umum/Koordinator Pendaftaran dengan Juklak dan Juknis HITC 2026 yang diberikan panitia. Jika ada perbedaan, keputusan operasional terbaru dari panitia dicatat secara eksplisit pada bagian 3.3.

## 1. Tujuan dan ruang lingkup

HIMASI Digital Platform adalah aplikasi web untuk mengelola kegiatan kompetisi HIMASI. Pada rilis awal, sistem difokuskan pada publikasi kompetisi, pendaftaran peserta, pencatatan pembayaran, pemeriksaan administrasi, serta pengelolaan data oleh admin yang ditugaskan untuk suatu event.

Platform dibangun sebagai situs statis menggunakan Firebase Hosting, dengan Firebase Authentication dan Cloud Firestore. Berkas pendaftaran disimpan melalui penyedia penyimpanan eksternal yang bersifat privat. Platform tidak menggunakan Laravel, VPS, atau server aplikasi yang dikelola sendiri.

### 1.1 Tujuan bisnis

1. Menyatukan informasi dan administrasi kompetisi HIMASI.
2. Mengurangi input ulang dan rekap manual data pendaftar.
3. Memungkinkan peserta memantau status pendaftaran dan pembayaran.
4. Memberi panitia dashboard untuk memeriksa data, dokumen, dan pembayaran.
5. Menyediakan fondasi yang dapat digunakan kembali untuk kompetisi HIMASI berikutnya.

### 1.2 Dalam ruang lingkup rilis awal

- Website publik HIMASI dan halaman detail kompetisi.
- Katalog event kompetisi dan kategori/cabang lomba.
- Autentikasi email/password dan Google.
- Pendaftaran individu dan tim sesuai aturan tiap kategori.
- Pencatatan biaya dan bukti pembayaran.
- Pengumpulan bukti follow Instagram dan dokumen identitas UI/UX sesuai juknis.
- Status pendaftaran dan status pembayaran yang terpisah.
- Dashboard peserta.
- Dashboard Super Admin dan Event Admin dengan pembatasan per event.
- Pencarian, filter, verifikasi, audit log, dan ekspor data.
- Tautan menuju kanal pengumpulan karya resmi yang ditetapkan panitia.

### 1.3 Di luar ruang lingkup rilis awal

- Manajemen seminar, workshop, atau kegiatan non-kompetisi.
- Penjurian, input nilai, dan pemeringkatan karya.
- Pengumpulan karya di dalam platform. Juklak HITC 2026 mengarahkan pengumpulan karya melalui Linktree HITC; platform akan menampilkan tautan tersebut sampai panitia memutuskan perubahan.
- Payment gateway atau pembayaran otomatis. Rilis awal mencatat transfer dan verifikasi manual oleh panitia.
- Email/SMS/WhatsApp otomatis.
- Penyimpanan file di Firebase Cloud Storage.

## 2. Pengguna dan hak akses

| Role | Lingkup kewenangan |
|---|---|
| Guest | Melihat halaman dan informasi kompetisi yang dipublikasikan. |
| Participant | Mengelola profil sendiri, membuat pendaftaran, melihat pendaftaran dan status miliknya. |
| Event Admin | Mengelola kompetisi dan pendaftaran hanya untuk event yang ditugaskan kepadanya. |
| Super Admin | Mengelola seluruh event, menetapkan Event Admin, konfigurasi platform, dan akses global. |

Pembuatan akun mandiri selalu menghasilkan role `participant`. Peserta tidak dapat mengubah role atau menambahkan dirinya sebagai admin. Super Admin pertama harus ditetapkan melalui prosedur provisioning yang dilakukan pemilik proyek melalui Firebase Console; akun tidak boleh menjadi Super Admin hanya karena email tertentu atau nilai JavaScript di browser.

## 3. Ketentuan bisnis HITC dari Juklak/Juknis

### 3.1 Informasi umum

- Nama kegiatan: HIMASI IT Competition (HITC) 2026 Se-Jawa Timur.
- Tema: *Build Creativity, Preserve Integrity — Telling stories through visual with truth and responsibility*.
- Subtema UI/UX: *Creative design solution with ethical values for open donation*.
- Subtema Desain Infografis: *Digital Trends and Their Impact on Teenagers*.
- Peserta hanya boleh mendaftar satu kategori lomba.
- Peserta wajib mengikuti akun Instagram `@himasiunipdu`.
- Karya harus orisinal, belum pernah diikutsertakan dalam kompetisi sejenis, dan belum pernah dipublikasikan.
- Karya harus mendukung salah satu poin SDGs dan tidak mengandung unsur yang dilarang dalam juknis.
- Keputusan dewan juri bersifat mutlak dan mengikat.

### 3.2 Ketentuan kategori

| Atribut | Desain UI/UX | Desain Infografis |
|---|---|---|
| Sasaran peserta | Mahasiswa se-Jawa Timur | Siswa/siswi SLTA/sederajat se-Jawa Timur |
| Bentuk peserta | Individu atau tim | Individu |
| Batas anggota | Maksimal 2 orang dalam satu tim | 1 orang |
| Biaya pendaftaran | Rp100.000 | Rp50.000 |
| Bukti identitas khusus | Scan kartu identitas satu tim dalam satu PDF, sesuai prosedur juknis | Tidak disebutkan sebagai syarat khusus kategori |
| Ketentuan karya | Rancangan UI/UX aplikasi mobile Android/iOS; proposal PDF maksimal 10 MB dan maksimal 30 halaman; video demo 2–5 menit | Satu desain; A4, 2480 × 3508 pixel, 300 dpi; Bahasa Indonesia sesuai KBBI; AI generatif dilarang |
| Ketentuan tambahan | Proposal mengikuti format dan tata tulis juknis | Finalis bersedia mempresentasikan karya |

### 3.3 Pembaruan operasional dari Ketua Panitia

Juklak halaman 9 mencantumkan upload pas foto 3 × 4. Ketua Panitia mengonfirmasi bahwa **pas foto tidak diperlukan**. Karena itu:

- Pas foto tidak menjadi field, upload, atau syarat validasi di sistem.
- Keputusan ini merupakan pembaruan operasional terhadap dokumen juknis yang diberikan. Panitia sebaiknya memperbarui atau mengumumkan revisi ketentuan agar informasi publik tetap konsisten.

### 3.4 Biaya dan program cashback

- Biaya UI/UX: Rp100.000.
- Biaya Infografis: Rp50.000.
- Juknis mencantumkan 5 pendaftaran awal UI/UX mendapatkan cashback 50% dan akan diumumkan di akhir. Sistem mencatat urutan pendaftaran dan menandai kandidat cashback untuk diperiksa panitia; sistem **tidak otomatis mengurangi biaya awal**.
- Rekening/QRIS, nama pemilik rekening, batas waktu pembayaran, dan prosedur pengembalian cashback belum ditentukan dalam sumber. Nilainya harus diisi melalui pengaturan event setelah dikonfirmasi panitia.

### 3.5 Berkas dan bukti

| Dokumen/bukti | Aturan sistem |
|---|---|
| Bukti transfer | Wajib diunggah dan diverifikasi panitia. |
| Screenshot follow Instagram | Wajib diserahkan sesuai prosedur pendaftaran. |
| Scan kartu identitas tim UI/UX | Satu file PDF untuk satu tim, sesuai juknis. |
| Pas foto 3 × 4 | Tidak diperlukan berdasarkan konfirmasi operasional Ketua Panitia. |
| Surat Pernyataan Komitmen | Wajib menurut persyaratan umum; juknis mencantumkan pengumpulan bersama karya. Sistem menampilkan instruksi dan tautan resmi, tetapi tahap unggahnya tidak dipindahkan ke formulir pendaftaran tanpa keputusan panitia. |
| Karya lomba | Pengumpulan melalui kanal yang ditetapkan panitia; juknis HITC 2026 mencantumkan `https://linktr.ee/HITC2026`. |

File bukti pembayaran, screenshot follow, dan scan identitas mengandung data pribadi. File harus disimpan di penyedia eksternal dengan akses privat; jangan menyimpan file tersebut sebagai URL publik atau menaruh isi file di Firestore.

### 3.6 Pengumpulan karya

Juklak/Juknis mencantumkan Linktree `https://linktr.ee/HITC2026` sebagai tautan pengumpulan karya. Daftar berkas yang diserahkan:

- UI/UX: Surat Pernyataan Komitmen hasil cetak dan tanda tangan, proposal, video demo 2–5 menit, dan file karya.
- Infografis: Surat Pernyataan Komitmen dan file karya; peserta juga mengunggah karya ke Instagram masing-masing dan menandai `@himasiunipdu`.

Sistem pendaftaran menampilkan tombol menuju tautan pengumpulan karya, bukan membangun mekanisme submit karya baru pada rilis awal. Panitia dapat mengganti URL ketika ada tautan resmi baru.

### 3.7 Jadwal

Juknis mencantumkan pendaftaran 5 Januari–3 Februari 2026, pengumpulan karya 25 Januari–9 Februari 2026, Technical Meeting 7 Februari 2026, penilaian/pembukaan 10 Februari 2026, dan penilaian infografis/pembagian hadiah 11 Februari 2026.

Tanggal-tanggal tersebut telah berlalu pada saat SRS ini disusun (22 Desember 2026). Data event HITC 2026 harus diperlakukan sebagai data historis/arsip sampai panitia menetapkan jadwal baru. Jangan mengaktifkan pendaftaran dengan tanggal lama.

## 4. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-001 | Guest dapat melihat daftar kompetisi yang dipublikasikan. | Must |
| FR-002 | Guest dapat melihat detail, tema, subtema, biaya, syarat, jadwal, dan tautan panduan. | Must |
| FR-003 | Peserta dapat mendaftar menggunakan email/password. | Must |
| FR-004 | Peserta dapat masuk menggunakan Google. | Must |
| FR-005 | Peserta dapat mengakses satu profil yang sama setelah akun email dan Google ditautkan/ditangani. | Should |
| FR-006 | Peserta dapat memilih kategori dan tipe pendaftaran individu/tim yang diizinkan kategori. | Must |
| FR-007 | Sistem memvalidasi kelayakan peserta berdasarkan kategori dan wilayah Jawa Timur. | Must |
| FR-008 | Sistem menerapkan biaya sesuai kategori: UI/UX Rp100.000 dan Infografis Rp50.000 untuk konfigurasi HITC 2026. | Must |
| FR-009 | Peserta dapat menyerahkan bukti pembayaran melalui penyimpanan eksternal privat. | Must |
| FR-010 | Peserta dapat menyerahkan screenshot bukti follow Instagram. | Must |
| FR-011 | Pendaftar UI/UX tim dapat menyerahkan satu PDF scan kartu identitas tim. | Must |
| FR-012 | Sistem tidak meminta pas foto. | Must |
| FR-013 | Peserta menyetujui syarat dan pernyataan keaslian karya sebelum mengirim pendaftaran. | Must |
| FR-014 | Sistem menghasilkan kode pendaftaran unik dan menyimpan data pendaftaran ke Firestore. | Must |
| FR-015 | Peserta dapat melihat riwayat dan status pendaftaran serta pembayaran miliknya. | Must |
| FR-016 | Event Admin hanya dapat melihat dan mengelola event yang ditugaskan kepadanya. | Must |
| FR-017 | Event Admin dapat memeriksa berkas, menyetujui/menolak bukti pembayaran, dan mengubah status administrasi dengan catatan. | Must |
| FR-018 | Super Admin dapat membuat event, mengatur kategori/biaya, dan menetapkan Event Admin. | Must |
| FR-019 | Sistem mencatat tindakan penting admin pada audit log. | Should |
| FR-020 | Admin dapat mencari, memfilter, dan mengekspor data peserta. | Should |
| FR-021 | Halaman event menyediakan tautan eksternal untuk pengumpulan karya. | Must |
| FR-022 | Sistem menandai potensi peserta ganda berdasarkan email peserta/anggota untuk pemeriksaan panitia. | Should |
| FR-023 | Sistem dapat mengarsipkan event tanpa menghapus histori pendaftaran. | Should |

## 5. Alur bisnis pendaftaran

1. Peserta membuka halaman kompetisi dan membaca ketentuan.
2. Peserta membuat akun atau login dengan email/password atau Google.
3. Peserta memilih kategori UI/UX atau Infografis.
4. Form berubah mengikuti aturan kategori:
   - UI/UX: mahasiswa se-Jawa Timur; pilihan individu atau tim maksimal 2 orang.
   - Infografis: siswa/siswi SLTA/sederajat se-Jawa Timur; individu saja.
5. Peserta mengisi nama, email, nomor telepon, domisili, institusi asal, dan data anggota jika mendaftar sebagai tim.
6. Sistem menyimpan draft pendaftaran dengan ID deterministik per event dan akun peserta.
7. Peserta menyetujui syarat, mengunggah bukti follow Instagram dan bukti transfer melalui penyimpanan eksternal privat; UI/UX tim juga mengunggah satu PDF identitas tim.
8. Setelah metadata bukti/dokumen terhubung, peserta mengirim pendaftaran. Sistem mengubah status menjadi `submitted` dan pembayaran menjadi `proof_submitted`.
9. Panitia memeriksa data, dokumen, dan pembayaran.
10. Status administrasi dan status pembayaran diperbarui secara terpisah.
11. Peserta melihat hasil pemeriksaan dan catatan revisi melalui dashboard.
12. Peserta menggunakan tautan resmi untuk pengumpulan karya sesuai juknis.

## 6. Status dan aturan validasi

### 6.1 Status pendaftaran

- `draft`: data awal tersimpan; peserta masih melengkapi bukti/dokumen.
- `submitted`: data dan bukti awal terkirim untuk diperiksa.
- `under_review`: sedang diperiksa panitia.
- `revision`: peserta perlu memperbaiki data/dokumen.
- `accepted`: persyaratan administrasi diterima.
- `rejected`: pendaftaran tidak diterima.

### 6.2 Status pembayaran

- `awaiting_proof`: bukti pembayaran belum tersedia.
- `proof_submitted`: bukti sudah dikirim dan menunggu pemeriksaan.
- `verified`: pembayaran dinyatakan valid.
- `rejected`: bukti pembayaran ditolak dan memerlukan tindakan peserta.

Status pendaftaran tidak otomatis menjadi `accepted` hanya karena pembayaran `verified`; panitia tetap memeriksa syarat administratif lainnya.

### 6.3 Validasi kategori

- Satu peserta hanya boleh mengikuti satu kategori dalam satu event. Satu akun hanya dapat menjadi pemilik satu pendaftaran per event; ID dokumen menggunakan pola `{eventId}__{uid}`.
- UI/UX mengizinkan `individual` atau `team`; jumlah anggota maksimal 2 orang termasuk ketua tim.
- Infografis hanya mengizinkan `individual`.
- Sistem menggunakan satu akun peserta sebagai pemilik pendaftaran. Email setiap anggota tim harus dicatat agar admin dapat memeriksa potensi pendaftaran ganda lintas kategori.
- Pemeriksaan duplikasi antaranggota tim pada rilis awal diberi penanda untuk pemeriksaan admin. Pencegahan duplikasi yang dijamin secara transaksional untuk semua anggota memerlukan verifikasi identitas/akun anggota atau backend tepercaya; jangan mengklaim sistem telah mencegahnya sepenuhnya sebelum desain tersebut disepakati.
- Tidak ada field atau upload pas foto.

## 7. Model data Firestore (konseptual)

### 7.1 `users/{uid}`

```js
{
  uid: "firebase-auth-uid",
  displayName: "Nama Pengguna",
  email: "email@example.com",
  phone: "08xxxxxxxxxx",
  institution: "Nama institusi",
  educationLevel: "university | senior_high_school",
  role: "participant | event_admin | super_admin",
  assignedEventIds: [],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### 7.2 `events/{eventId}`

```js
{
  name: "HIMASI IT Competition 2026",
  slug: "hitc-2026",
  eventType: "competition",
  theme: "Build Creativity, Preserve Integrity",
  status: "draft | published | archived",
  registrationOpen: false,
  registrationStartAt: Timestamp,
  registrationEndAt: Timestamp,
  workSubmissionUrl: "https://linktr.ee/HITC2026",
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### 7.3 `competitions/{competitionId}`

```js
{
  eventId: "hitc-2026",
  name: "Desain UI/UX | Desain Infografis",
  categoryCode: "uiux | infographic",
  eligibility: "university | senior_high_school",
  registrationModes: ["individual", "team"],
  maxParticipants: 2,
  registrationFee: 100000,
  currency: "IDR",
  isActive: true,
  requiredFileTypes: ["payment_proof", "instagram_follow_proof"],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

Konfigurasi Infografis menggunakan `registrationModes: ["individual"]`, `maxParticipants: 1`, dan biaya Rp50.000. Nilai kategori dan biaya merupakan konfigurasi event, bukan angka yang boleh ditentukan peserta.

### 7.4 `registrations/{registrationId}`

```js
{
  registrationCode: "HITC26-XXXXXX",
  eventId: "hitc-2026",
  competitionId: "competition-document-id",
  categoryCode: "uiux | infographic",
  applicantUserId: "firebase-auth-uid",
  participationType: "individual | team",
  teamName: null,
  leader: {
    name: "Nama ketua/individu",
    email: "peserta@example.com",
    phone: "08xxxxxxxxxx",
    domicile: "Kabupaten/Kota, Jawa Timur",
    institution: "Nama sekolah/perguruan tinggi"
  },
  members: [],
  feeSnapshot: { amount: 100000, currency: "IDR" },
  registrationStatus: "submitted",
  paymentStatus: "awaiting_proof",
  fileIds: [],
  revisionNote: null,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### 7.5 `registration_files/{fileId}`

Hanya menyimpan metadata file, bukan konten atau URL publik.

```js
{
  registrationId: "registration-id",
  eventId: "hitc-2026",
  uploadedBy: "firebase-auth-uid",
  documentType: "payment_proof | instagram_follow_proof | team_identity_pdf",
  provider: "external-provider",
  objectKey: "private/object/key",
  originalName: "bukti-transfer.png",
  mimeType: "image/png",
  sizeBytes: 123456,
  createdAt: Timestamp
}
```

### 7.6 Koleksi lain

- `announcements/{announcementId}` — pengumuman event.
- `audit_logs/{logId}` — riwayat tindakan admin dengan `eventId`, pelaku, aksi, target, dan waktu.
- `settings/{documentId}` — konfigurasi global yang hanya dapat diubah Super Admin.

## 8. Penyimpanan file eksternal

Keputusan bisnis: file disimpan di layanan eksternal, bukan Firebase Storage. Penyedia belum dipilih.

Persyaratan minimum penyedia:

1. Private-by-default; file identitas dan bukti pembayaran tidak boleh dapat diakses hanya dengan mengetahui URL.
2. Akses unduh harus diberikan hanya kepada pemilik pendaftaran dan Event Admin yang ditugaskan, atau melalui tautan sementara yang ditandatangani.
3. Mendukung file PDF dan gambar yang dibutuhkan juknis.
4. Memiliki batas ukuran, kuota, dan kebijakan retensi yang diketahui.
5. Tidak memerlukan secret/API key privat di JavaScript browser.
6. Mendukung penghapusan dan pemindahan kepemilikan organisasi ketika pengurus berganti.

Integrasi dibuat melalui adapter `file-storage.js`. Implementasi unggah/unduh tidak diaktifkan sampai penyedia dipilih dan model akses privat diuji. Tautan publik tidak boleh dipakai untuk kartu identitas atau bukti transfer.

## 9. Arsitektur teknis

- Frontend: HTML5, CSS3, Vanilla JavaScript ES Modules.
- Firebase SDK Web modular: versi dipatok pada konfigurasi proyek; starter kit memakai versi 13.5.1 yang tercantum pada Firebase release notes tanggal 14 Desember 2026.
- Hosting: Firebase Hosting untuk static assets dan folder-based URL.
- Authentication: Firebase Authentication dengan Email/Password dan Google.
- Database: Cloud Firestore.
- File: external private storage provider (belum dipilih).
- Source control: Git dan GitHub.
- CLI: Firebase CLI.

Tidak ada API key rahasia di frontend. Firebase web config adalah konfigurasi aplikasi klien, bukan pengganti Security Rules. Otorisasi harus ditegakkan oleh Firestore Rules dan kontrol akses penyimpanan eksternal.

## 10. Non-functional requirements

| Area | Ketentuan |
|---|---|
| Security | Least privilege, Firestore Security Rules, validasi server-side/aturan, dan file privat. |
| Privacy | Hanya data yang diperlukan yang dikumpulkan; tidak meminta pas foto; akses dokumen dibatasi. |
| Responsive | Dapat digunakan di ponsel dan desktop. |
| Performance | Hindari query tanpa batas, listener real-time yang tidak diperlukan, dan aset gambar berukuran besar. |
| Maintainability | JavaScript modular; service, konfigurasi, halaman, dan styling dipisahkan. |
| Availability | Memanfaatkan Firebase Hosting/CDN; kuota gratis tetap memiliki batas dan dapat menyebabkan layanan dibatasi saat kuota tercapai. |
| Portability | File dan konfigurasi dikelola atas nama organisasi, bukan akun pribadi satu developer. |
| Auditability | Perubahan status oleh admin memiliki catatan pelaku dan waktu. |

## 11. Acceptance criteria

- [ ] Website publik dan route folder-based dapat dibuka.
- [ ] Email/password dan Google authentication berfungsi.
- [ ] Akun baru selalu mendapat role `participant`.
- [ ] UI/UX menampilkan opsi individu/tim dengan batas 2 orang.
- [ ] Infografis hanya menampilkan opsi individu.
- [ ] Field pas foto tidak tersedia.
- [ ] Biaya kategori sesuai konfigurasi event.
- [ ] Bukti transfer dan bukti follow dapat disimpan secara privat melalui provider eksternal terpilih.
- [ ] Scan identitas PDF hanya diwajibkan untuk UI/UX tim sesuai juknis.
- [ ] Peserta hanya dapat membaca pendaftarannya sendiri.
- [ ] Event Admin dibatasi ke event yang ditugaskan.
- [ ] Peserta tidak dapat mengubah role, payment status, atau registration status.
- [ ] Panitia dapat memeriksa dokumen dan mengubah status dengan catatan.
- [ ] Tautan pengumpulan karya sesuai URL yang diputuskan panitia.
- [ ] Jadwal event yang sudah lewat tidak membuka pendaftaran otomatis.

## 12. Risiko dan keputusan yang masih terbuka

| Topik | Status | Tindakan sebelum fitur terkait dibangun |
|---|---|---|
| Penyedia file eksternal | Belum dipilih | Bandingkan privasi, kuota, batas file, dan biaya. |
| Rekening/QRIS pembayaran | Belum ditetapkan dalam dokumen sumber | Panitia mengesahkan detail pembayaran. |
| Jadwal HITC berikutnya | Juknis 2026 sudah lampau | Masukkan tanggal baru setelah keputusan panitia. |
| Link pengumpulan karya berikutnya | Juknis memberi Linktree HITC 2026 | Konfirmasi apakah tetap digunakan atau diganti. |
| Tahap unggah Surat Pernyataan Komitmen | Wajib, tetapi tahap pengumpulan perlu konsisten | Tampilkan instruksi; panitia menetapkan apakah perlu diunggah saat registrasi atau bersama karya. |
| Ketentuan PPT presentasi | Juknis menyebut “Membuat PPT Presentasi” tanpa detail kategori/format/tenggat | Panitia mengonfirmasi apakah PPT wajib dan untuk kategori mana. |
| Batas 10 MB berkas UI/UX | Juknis menyebut PDF maksimal 10 MB, tetapi ruang lingkup batas tidak dijelaskan | Panitia memastikan apakah 10 MB per file atau total dokumen PDF. |
| Validasi satu kategori per seluruh anggota tim | Butuh identitas/email anggota yang konsisten | Tentukan apakah setiap anggota wajib membuat akun atau cukup diperiksa admin. |
| Batas ukuran/format bukti transfer dan bukti follow | Tidak disebutkan dalam juknis | Panitia menetapkan ukuran dan format yang diterima. |

## 13. Referensi

1. *Juklak dan Juknis HITC 2026 Se-Jawa Timur*, dokumen panitia, 9 halaman.
2. Keputusan Business Requirements yang dikonfirmasi Ketua Umum/Koordinator Pendaftaran: jenis event `competition`, pendaftaran `mixed`, biaya `paid`, penyimpanan `external`, autentikasi `email/password + Google`, dan role `Super Admin + Event Admin per event`.
3. Konfirmasi operasional Ketua Panitia: pas foto tidak diperlukan.
