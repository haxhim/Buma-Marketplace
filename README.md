# Buma Marketplace

[Buma Business](./modules/buma-business/) ialah satu-satunya modul rasmi untuk [Buma AI Studio](https://github.com/haxhim/BuatanMalaysia-AI). Direktori ini merangkumi 27 alat kepimpinan, jualan dan pemasaran, pengurusan kakitangan serta kewangan.

## Pasang Buma Business

1. Buka **Sumber → Integrasi → Marketplace** dan pilih **Buma Business**.
2. Pilih **Tambah modul**, semak manifes dan tekan **Pasang modul**.
3. Buka **Buma Business** melalui bar sisi. Pada **Ringkasan**, tambah produk atau pilih alat daripada direktori.
4. Pilih **Templat → Templat modul** dalam Studio untuk mencuba sepuluh laman web perniagaan dalam bahasa Melayu dan Inggeris.

Projek dan salinan templat yang sudah disimpan kekal pada hos masing-masing. Perubahan katalog tidak memadam pemasangan atau rekod terdahulu. Untuk mengekalkan data papan pemuka, pilih **Nyahaktifkan** apabila anda mahu berhenti menggunakan modul buat sementara waktu.

## Business tools in Studio

Open **Resources → Integrations → Marketplace**. Review and install **Buma Business**, then open its dashboard from the sidebar. Browse all 27 tools in **Overview**. Website starters are in **Templates → Module templates**. The repository also provides ten bilingual AI projects and ten activities for compatible clients and independent exports.

## Cara katalog dan kemas kini berfungsi

Studio menyenaraikan folder `modules/` di [haxhim/Buma-Marketplace](https://github.com/haxhim/Buma-Marketplace) lalu membaca `modules/<id>/buma.json` daripada cabang lalai. Nama folder mesti sama dengan `id` di dalam fail. Modul yang sah muncul dalam katalog apabila Studio memuatkan semula katalog terkini. Pengguna memilih sendiri modul dan kemas kini untuk dipasang.

Semasa pemasangan daripada GitHub, Studio membaca semula manifes dan membandingkan nilai SHA-256 kandungan yang disahkan dengan versi yang baru disemak. Jika kandungan berubah, semak versi baharu sebelum meneruskan.

Studio hanya mengimport data dalam `buma.json`. Ia tidak menjalankan JavaScript daripada repositori modul. Kod projek interaktif, aktiviti dan papan pemuka dibina bersama Studio. Nilai `kind` memilih projek yang sudah tersedia dalam binaan itu. Penambahan jenis projek baharu atau perubahan kod papan pemuka memerlukan binaan Studio yang baharu.

## Kandungan setiap modul rasmi

| Laluan | Kegunaan |
| --- | --- |
| `buma.json` | Manifes deklaratif dengan senarai projek AI, cadangan arahan dan data aktiviti. |
| `README.md` | Panduan ringkas dan senarai aktiviti dalam kedua-dua bahasa. |
| `KAJIAN.md` | Dapatan kajian, sumber dan cadangan reka bentuk. |
| `websites.json` | Sepuluh ID laman web, nama dan matlamat dalam dua bahasa. |
| `makers/` | Salinan sumber projek interaktif untuk semakan pembangun. |
| `dashboard/` | Salinan kod papan pemuka untuk semakan bersama sumber Studio. |
| `labels.json` | Pemetaan kunci bahasa Inggeris kepada teks bahasa Melayu bagi papan pemuka. |

## Tulis templat

Gunakan [manifes Buma Business](./modules/buma-business/buma.json) sebagai contoh untuk keenam-enam jenis aktiviti. Simpan fail dalam UTF-8 dengan saiz maksimum **64 KiB** termasuk ruang dan baris baharu. Gunakan teks biasa tanpa penanda HTML. Medan tambahan yang tidak dikenali akan ditolak.

- Pada peringkat modul, tetapkan `schema` kepada `1`. Isi `id`, `version` seperti `1.1.0`, `name`, `summary`, `workspace`, `theme`, `builders` dan `templates`.
- Gunakan 2 hingga 50 aksara untuk ID modul dan templat. Mulakan dengan huruf kecil, kemudian gunakan huruf kecil, angka atau tanda sempang. Setiap templat dalam modul yang sama perlu mempunyai ID tersendiri.
- Gunakan `workspace` bernilai `business` untuk modul rasmi. Pilihan `theme` ialah `sun`, `violet`, `ocean`, `jade`, `rose` dan `amber`.
- Dalam modul rasmi, `builders` menyenaraikan 10 projek AI. Setiap entri mempunyai lima medan sahaja. Gunakan `kind` yang unik, `name` sepanjang 2 hingga 55 aksara, `goal` sepanjang 3 hingga 160 aksara, `prompt` sepanjang 30 hingga 500 aksara dan `ideas` yang mengandungi dua cadangan sepanjang 5 hingga 200 aksara setiap satu. Semua medan kecuali `kind` menggunakan teks dwibahasa. Lihat jadual dalam panduan setiap modul untuk senarai `kind` yang disokong.
- Modul pihak ketiga boleh menyertakan 1 hingga 12 projek dalam `builders` atau meninggalkan medan itu jika hanya menawarkan aktiviti.
- Sediakan 10 hingga 20 templat bagi setiap modul rasmi. Format Studio turut menyokong modul lain dengan 1 hingga 20 templat. Setiap templat mempunyai `id`, `name`, `goal`, `activity` dan 2 hingga 12 entri dalam `items`. Semua templat rasmi juga menyertakan `prompt` dwibahasa sepanjang 30 hingga 420 aksara bagi setiap bahasa.
- Setiap entri mengandungi `text` dan `detail`. Gunakan pasangan seperti `{"ms":"Pilih motif","en":"Choose a motif"}` untuk kedua-dua medan ini, ringkasan modul, nama dan matlamat templat serta setiap pilihan kuiz. Nama modul menggunakan satu rentetan teks.

| Nilai `activity` | Cara menyediakan entri |
| --- | --- |
| `quiz` | Tambah `choices` dengan 2 hingga 4 pilihan. Tetapkan `answer` kepada indeks jawapan betul, bermula pada 0. |
| `cards` | Letakkan petunjuk pada `text` dan jawapan pada `detail`. |
| `checklist` | Nyatakan perkara yang boleh ditandakan selesai dan cara menyemaknya. |
| `board` | Tulis satu tugasan bagi setiap kad dan terangkan hasil yang dikehendaki. |
| `budget` | Tambah `amount` sebagai integer dalam ringgit daripada 0 hingga 1,000,000. |
| `sequence` | Tulis langkah mengikut urutan betul. Studio menyusun langkah secara rawak apabila aktiviti bermula. |

## Edarkan modul anda

Untuk berkongsi satu modul, edarkan fail `buma.json` atau letakkannya di direktori utama repositori GitHub awam. Untuk koleksi, letakkan setiap manifes di `modules/<id>/buma.json` dan kongsi URL repositori dengan pengguna. Studio mendahulukan manifes di direktori utama bagi repositori pihak ketiga.

Apabila menerbitkan kemas kini, kekalkan ID modul dan templat sedia ada serta naikkan nombor versi. Pengguna boleh menyemak perubahan melalui sumber asal sebelum mengemas kini modul.

## Cuba satu projek secara tempatan

Dalam Studio 0.2.0 atau lebih baharu, pilih **Sambungan AI** untuk menggunakan kunci Buma atau penyedia AI anda. Lihat cadangan di sebelah pratonton dan pilih **Terapkan perubahan** selepas menyemaknya. Hanya arahan yang anda hantar akan memanggil penyedia AI. Anda juga boleh menukar kod secara manual dan menerbitkan projek pada hos Studio.

Untuk pembangun dengan Node.js 24, arahan ini menghasilkan tiga fail boleh sunting tanpa memasang pakej tambahan. Gunakan salinan sumber yang sudah disemak. Pilih direktori baharu. Arahan ini tidak menulis ganti direktori sedia ada.

```sh
git clone https://github.com/haxhim/Buma-Marketplace.git
cd Buma-Marketplace
node tools/export.mjs business business-batu-kopi en ./kopi
node tools/export.mjs business stock ms ./stok
```

Buka `index.html` dalam folder yang baru dicipta. Pilih nama modul dan nilai `kind` atau ID laman web daripada jadual modul masing-masing. Setiap folder `makers/` mengandungi semua sumber yang diperlukan oleh modul tersebut. Gunakan Studio untuk menyambungkan pembantu AI, menyimpan perubahan fail dan membuat deployment.

## Semak sebelum mengedar

Jalankan arahan berikut dari direktori utama Buma-Marketplace menggunakan Node.js 24. Pemeriksa berfungsi di luar talian tanpa pakej tambahan.

```sh
node tools/check.mjs
```

Pemeriksa menyemak folder modul rasmi, padanan ID, had saiz, jenis projek AI, cadangan arahan, bilangan templat, kedua-dua bahasa dan data setiap aktiviti. Untuk membandingkan kod papan pemuka serta terjemahan, tetapkan `STUDIO_PATH` kepada direktori repositori Studio yang mengandungi `studio/client/`.

```sh
STUDIO_PATH="../BuatanMalaysia-AI" node tools/check.mjs
```

Semakan kedua membandingkan nama dan kandungan fail dalam `dashboard/` dengan `studio/client/modules/<workspace>/`. Kunci dan terjemahan dalam `labels.json` mesti sepadan dengan `studio/client/locales/en.json` dan `ms.json`. Pemeriksa berhenti dengan kod keluar 1 jika menemui perbezaan.
