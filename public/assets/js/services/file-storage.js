/**
 * External storage adapter contract.
 *
 * The provider has intentionally NOT been selected or enabled yet.
 * Do not replace this with a public-upload URL for identity/payment documents.
 * The eventual implementation must authenticate the requester and issue short-lived,
 * scoped upload/download permissions through a trusted provider integration.
 */

export async function uploadPrivateRegistrationFile() {
  throw new Error(
    'Penyimpanan berkas eksternal belum dikonfigurasi. Upload dinonaktifkan sampai provider privat dipilih dan diuji.'
  );
}

export async function getPrivateFileAccess() {
  throw new Error(
    'Akses file privat belum tersedia. Jangan gunakan URL publik untuk dokumen peserta.'
  );
}
