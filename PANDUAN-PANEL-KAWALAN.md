# Panduan Panel Kawalan Hub DELIMa SKPI

Semua isi portal (nama, slogan, gambar, slaid, butang, kedudukan Juara dan e-File) datang dari satu Google Sheet:
**Panel Kawalan Hub DELIMa SKPI** (dalam Google Drive akaun DELIMa penyelaras).

Ubah sel dalam Sheet → muat semula portal → perubahan muncul dalam masa ±1 minit. **Tiada kod yang perlu diubah.**

> ⚠️ **Jangan masukkan data murid** (nama, MyKid, ID DELIMa) dalam Sheet ini. Sheet ini boleh dibaca oleh awam.
> ⚠️ **Jangan tukar nama tab** atau **baris tajuk (baris 1)** dalam setiap tab.

---

## Tab-tab dalam Sheet

### 1. Tetapan
Ubah lajur **Nilai** sahaja.

| Kunci | Kegunaan |
|---|---|
| `nama_portal` | Nama besar di bahagian atas |
| `nama_sekolah`, `kod_sekolah` | Muncul di bawah nama portal dan pada papan tanda ilustrasi sekolah |
| `slogan` | Ayat pendek di sebelah nama sekolah |
| `logo` | Link gambar logo. Kosongkan untuk guna logo asal |
| `tahun` | Tahun sesi (dipapar di kaki halaman dan e-File) |
| `pengumuman` | Jalur pengumuman kuning di atas. **Kosongkan untuk sorok** |
| `pautan_pengumuman` | Link bila jalur pengumuman ditekan |
| `teks_kaki` | Teks di bahagian paling bawah |
| `tajuk_efile` | Tajuk halaman e-File |

### 2. Slaid
Satu baris = satu slaid carousel.

| Lajur | Cara isi |
|---|---|
| **ID** | Nama pendek tanpa ruang, contoh `belajar`. Dipakai oleh tab Butang. `utama` dan `juara` ada paparan khas |
| **Susunan** | 1, 2, 3… (urutan slaid) |
| **Papar** | `Ya` atau `Tidak` (sorok tanpa padam) |
| **Label Tab** | Perkataan pendek pada butang tab |
| **Tajuk / Subtajuk / Penerangan** | Teks slaid |
| **Warna** | Kod warna, contoh `#10b981`. Cari "color picker" di Google untuk dapatkan kod |
| **Ikon** | Satu emoji (contoh 🎓) atau link gambar |
| **Gambar** | (Pilihan) link gambar besar di tengah slaid. Slaid `utama` tanpa gambar memaparkan ilustrasi sekolah |
| **Sticker 1–4** | Emoji atau link gambar. Dipaparkan sebagai sticker di empat penjuru |

### 3. Butang
Satu baris = satu butang di bawah slaid.

- **Slaid** mesti sama dengan **ID** slaid (contoh `belajar`).
- **Pautan** ialah link penuh (`https://...`).
- Tambah butang = tambah baris. Buang = padam baris atau tukar **Papar** kepada `Tidak`.

### 4. Juara
Kedudukan kelas paling aktif (dipapar di slaid Juara). **Isi nama KELAS sahaja, bukan nama murid.**
Jika tab ini kosong, slaid memaparkan "Kedudukan akan diumumkan".

### 5. eFile
Satu baris = satu dokumen audit.

- **Bahagian** contoh `1.0 PENGURUSAN` (nombor di depan jadi lencana).
- **Item** contoh `MESYUARAT/ MINIT MESYUARAT`.
- **Dokumen** = nama yang dipaparkan. **Pautan** = link fail atau folder Drive.
- Item yang belum ada dokumen: isi Bahagian dan Item sahaja, kosongkan Dokumen dan Pautan. Ia dipaparkan sebagai "Akan dikemas kini".
- Pastikan fail Drive dikongsi supaya pegawai PPD boleh membukanya (contoh: "Kementerian Pendidikan Malaysia" atau "Sesiapa yang ada pautan").

---

## Guna gambar dari Google Drive
1. Upload gambar ke Drive.
2. Kongsi → **Sesiapa sahaja yang mempunyai pautan** → Viewer.
3. Salin link → tampal dalam sel Logo / Gambar / Ikon / Sticker.

Portal menukar link Drive kepada link gambar secara automatik.

## Masalah biasa
| Masalah | Penyelesaian |
|---|---|
| Perubahan tidak muncul | Tunggu 1 minit dan muat semula. Portal guna salinan terakhir dahulu, kemudian kemas kini |
| Semua isi kembali ke asal | Sheet tidak dapat dibaca: semak Sheet masih dikongsi "Sesiapa yang ada pautan — Viewer" dan nama tab tidak berubah |
| Satu tab tidak berubah | Tajuk lajur dalam baris 1 tab itu telah diubah atau dipadam. Pulihkan tajuk asal |
| Gambar tidak keluar | Fail Drive belum dikongsi "Sesiapa yang ada pautan" |

## Untuk pembangun (sekali sahaja)
Link Sheet ditetapkan dalam `assets/config.js` (`sheetId`). Hanya ubah jika Sheet baharu dicipta.
Fail `Panel-Kawalan-Hub-DELIMa.xlsx` ialah salinan asal Sheet: boleh di-import semula jika Sheet rosak (Fail → Import → Upload → Gantikan hamparan).
