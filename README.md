# Buma-Marketplace

Katalog rasmi modul untuk [Buma AI Studio](https://github.com/haxhim/BuatanMalaysia-AI). Versi 1.2.0 menghimpunkan **40 projek AI, 40 aktiviti dan 40 templat laman web** dalam bahasa Melayu dan Inggeris. Setiap modul menyediakan sepuluh pilihan bagi setiap kategori.

| Modul | Contoh dalam Bina dengan AI | Contoh dalam Aktiviti |
| --- | --- | --- |
| [Buma Kids](./modules/buma-kids/) | Permainan wau, komik Tapir dan animasi perahu | Posmen Tapir, Gema kompang, Jambatan kertas |
| [Buma Teens](./modules/buma-teens/) | Penyunting poster, sembang kelab dan galeri karya | Filem 30 saat, Pepijat tangki pintar, Detektif AI |
| [Buma Uni](./modules/buma-uni/) | Matriks bukti, carta Gantt dan simulasi viva | Log projek tahun akhir, Latihan viva, Temu duga latihan industri |
| [Buma Business](./modules/buma-business/) | Ringkasan jualan, kalkulator margin dan jadual tempahan | Stok dua saluran, Kalendar kandungan, Semakan tunai akhir hari |

## Pasang dan cuba modul

1. Dalam Studio, buka **Sumber → Integrasi → Marketplace**. Studio memuatkan katalog rasmi daripada GitHub secara automatik.
2. Pilih **Tambah modul**. Semak sumber, versi dan senarai templat, kemudian pilih **Pasang modul**.
3. Jika versi lama sudah dipasang melalui sumber yang sama, pilih **Semak kemas kini** dan periksa senarai projek sebelum mengemas kini modul.
4. Buka modul melalui bar sisi. Dalam Studio 0.5.0, semua modul dibuka pada **Papan pemuka**. Susunan menu ialah **Papan pemuka → Bina dengan AI → Aktiviti → Templat laman web**.

Untuk menggunakan fail tempatan, muat turun `buma.json` daripada folder modul yang dikehendaki. Dalam **Integrasi**, pilih **Tambah daripada GitHub atau fail**. Buka fail tersebut dan semak kandungannya sebelum memasang. Anda juga boleh memasukkan URL repositori GitHub awam. Bagi repositori satu modul, letakkan `buma.json` di direktori utama.

Jika anda mahu mengekalkan data papan pemuka, nyahaktifkan modul buat sementara waktu. Membuang modul turut memadamkan data papan pemuka tersebut. Projek yang sudah dicipta kekal dalam pustaka anda.

## Templat laman web

Dalam Studio 0.4.0 atau lebih baharu, buka **Templat laman web** dalam modul aktif atau pilih **Templat → Templat modul**. Cuba Si Gebu Kesayangan Amir, kejohanan badminton sekolah, peta bas kampus atau laman tempahan baju kurung. Klik gambar untuk mencuba interaksi pada saiz komputer dan telefon.

- **Gunakan templat** membuka borang projek dengan nama dan matlamat yang boleh diubah. Anda juga boleh memilih templat modul terus dalam **Cipta projek**.
- **Simpan ke Templat saya** menyimpan salinan untuk digunakan kemudian atau dieksport sebagai ZIP. Projek dan salinan kekal selepas modul dibuang. Pratonton menggunakan data contoh dan tidak menghantar permintaan AI.

Katalog `websites.json` dan fail dalam `makers/extra/websites/` disediakan untuk semakan dan eksport tempatan. Studio hanya membaca `buma.json` semasa pemasangan. Padanan ID dan ruang kerja modul memilih templat dalam binaan Studio. Pemasangan terdahulu menerima tab baharu selepas Studio dikemas kini.

## Bina dengan AI

1. Buka tab **Bina dengan AI** (*Build with AI*). Pilih projek seperti **Wau Kejar Bintang**. Cuba kawalan dalam pratonton interaktif. Perubahan dalam pratonton bersifat sementara.
2. Pilih **Bina fungsi** untuk meminta perubahan kod atau **Tanya Buma** untuk berbincang tanpa menyunting fail.
3. Isi **Nama projek** dan sunting **Mesej pertama anda**. Dalam mod Bina fungsi, buka **Cuba idea lain** untuk memilih cadangan. Setiap projek mempunyai satu draf permulaan dan dua idea tambahan.
4. Pilih **Buka ruang AI** untuk mencipta projek baharu bersama draf mesej. Gunakan sambungan AI yang dikonfigurasi dalam Studio atau sambungkan kunci AI dalam editor.
5. Semak draf dan tekan **Hantar arahan** apabila anda bersedia untuk menghubungi penyedia AI. Semak perubahan yang dicadangkan dan luluskan suntingan yang anda mahu gunakan.

Anda juga boleh membuka tab **Aktiviti**, mencuba templat dan memilih **Bina dengan AI** pada kad aktiviti. Sunting draf yang disediakan sebelum menghantar mesej. Gunakan nama rekaan dan elakkan butiran peribadi.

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

Gunakan [manifes Buma Kids](./modules/buma-kids/buma.json) sebagai contoh untuk keenam-enam jenis aktiviti. Simpan fail dalam UTF-8 dengan saiz maksimum **64 KiB** termasuk ruang dan baris baharu. Gunakan teks biasa tanpa penanda HTML. Medan tambahan yang tidak dikenali akan ditolak.

- Pada peringkat modul, tetapkan `schema` kepada `1`. Isi `id`, `version` seperti `1.1.0`, `name`, `summary`, `workspace`, `theme`, `builders` dan `templates`.
- Gunakan 2 hingga 50 aksara untuk ID modul dan templat. Mulakan dengan huruf kecil, kemudian gunakan huruf kecil, angka atau tanda sempang. Setiap templat dalam modul yang sama perlu mempunyai ID tersendiri.
- Pilih `workspace` daripada `kids`, `teens`, `uni`, `business`, `learn`, `accounting` atau `marketing`. Pilihan `theme` ialah `sun`, `violet`, `ocean`, `jade`, `rose` dan `amber`.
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
node tools/export.mjs kids game ms ./wau
node tools/export.mjs kids kids-amir-cloud-pet ms ./si-gebu
node tools/export.mjs uni uni-shuttle-map en ./shuttle
node tools/export.mjs teens poster en ./poster
node tools/export.mjs uni research ms ./kajian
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
