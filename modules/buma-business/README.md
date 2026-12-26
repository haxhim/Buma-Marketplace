# Buma Business

Bina kedai, sistem stok dan invois dengan AI. Semak jualan, uji harga baharu dan susun kempen pemasaran untuk perniagaan anda.

Semua transaksi, harga dan kod pesanan ialah rekaan. Mulakan dengan kuiz jualan, kemudian gunakan produk terlaris sebagai fokus kalendar kandungan.

Build a shop, inventory system and invoice tool with AI. Review sales, test new prices and plan a campaign for your business.

All transactions, prices and order codes are fictional. Start with the sales quiz, then feature the best-selling product in the content calendar.

## Papan pemuka / Dashboard

Dalam Studio 0.5.2, tambahkan produk di **Ringkasan** tanpa had bilangan tetap. Ruang simpanan bergantung pada hos. Juruwang di POS yang dipautkan boleh melihat nama dan harga. Masukkan waktu operasi, penghantaran dan polisi pemulangan dalam **Pangkalan pengetahuan**.

Di **Studio pemasaran → Meta Ads**, pilih matlamat dan ikuti 11 langkah secara manual atau tanya AI tentang langkah semasa. **Kalendar kandungan** menyediakan soalan susulan AI, tugasan, kapsyen dan cadangan waktu Malaysia. Semak dan simpan draf sebelum menyiarkan sendiri.

**WhatsApp AI** menerima sambungan QR Baileys pihak ketiga atau Meta Cloud API. Hidupkan balasan automatik hanya jika mesej pelanggan dan maklumat kedai boleh dikongsi dengan AI pilihan anda. AI boleh terus membalas semasa Studio berjalan dengan sesi sah. Pelanggan boleh menghantar ADMIN atau STOP untuk menjeda AI, kemudian START untuk menyambung semula.

In Studio 0.5.2, **Overview** has no fixed product count. Storage depends on the host. Linked cashiers see names and prices. Add customer-facing answers to **Knowledge base**. Use the 11-step manual guide or ask the Meta Ads coach in **Marketing studio**. The **Content calendar** can ask follow-up questions, suggest daily tasks, draft captions and recommend local posting times. Ads and posts require manual publication.

Connect **WhatsApp AI** using unofficial Baileys QR or the optional Meta Cloud API. Opting in to **Auto AI reply** lets your selected provider receive new direct messages and relevant shop details and respond without review while Studio and the authorized session remain active. Customers can pause with ADMIN or STOP and resume with START.

[Setup and data handling](https://github.com/haxhim/BuatanMalaysia-AI#buma-business-tools)

### Direktori 27 alat / 27-tool directory

Buka **Papan pemuka → Ringkasan** atau pilih ikon grid. Cari alat mengikut tugas. Anda boleh menukar alat tanpa meninggalkan papan pemuka. Gunakan binaan Studio yang menyertakan direktori ini. Memasang fail manifest sahaja tidak mengemas kini kod Studio.

| Bahagian | Contoh kerja |
| --- | --- |
| Kepimpinan | Semak ringkasan harian, prestasi saluran, tenaga kerja dan aliran tunai. Tanya AI melalui teks atau suara. |
| Jualan dan pemasaran | Terbitkan borang, urus prospek dan tawaran, sediakan iklan dan kempen mengikut kebenaran penerima. |
| Kakitangan dan HR | Urus calon, pekerja, syif, cuti, slip gaji, tuntutan, penilaian dan nota mesyuarat. |
| Kewangan dan akaun | Sediakan invois daripada tawaran yang berjaya, semak resit, padankan penyata bank dan lihat laporan SST. |

Gunakan amaun berkanun yang telah disemak. Penghantaran MyInvois hanya untuk persekitaran ujian. Tiada pindahan wang atau pemfailan cukai. Sambungan luaran memerlukan tetapan hos.

In an updated Studio build, open **Dashboard → Overview** or the grid button. Search across Leadership, Sales & marketing, People & HR, and Finance & accounts. Turn a won deal into an invoice, review a receipt photo or reconcile a statement. Each installation has separate records. Installing the manifest alone cannot update the Studio runtime.

Follow-ups start in review mode. The signed-in owner can enable automatic handoffs for new opted-in events while local Studio runs. Ad drafts remain paused, payroll uses verified inputs and MyInvois uses the sandbox. No money transfers or tax filing. See the Studio README for provider settings, photo support and microphone requirements.

## Bina dengan AI / Build with AI

Cuba pratonton projek, pilih cadangan atau sunting arahan sendiri dan beri nama projek. Pilih **Buka ruang AI**, semak draf dan tekan **Hantar arahan** untuk menghubungi penyedia AI yang dikonfigurasi dalam Studio.

Try the preview, choose a suggestion or edit the prompt, and name your project. Select **Open AI workspace**, review the draft and press **Send instruction** to contact the AI provider configured in Studio.

| Pratonton | Bahasa Melayu | English | `kind` |
| --- | --- | --- | --- |
| <img width="220" alt="sales" src="./gallery/sales.jpg"> | Ringkasan jualan kedai | Shop sales summary | `sales` |
| <img width="220" alt="pricing" src="./gallery/pricing.jpg"> | Harga seunit dan margin | Unit pricing and margin | `pricing` |
| <img width="220" alt="campaign" src="./gallery/campaign.jpg"> | Kempen jualan tujuh hari | Seven-day sales campaign | `campaign` |
| <img width="220" alt="invoice" src="./gallery/invoice.jpg"> | Sebut harga boleh cetak | Printable quotation | `invoice` |
| <img width="220" alt="stock" src="./gallery/stock.jpg"> | Inventori kedai | Shop inventory | `stock` |
| <img width="220" alt="store" src="./gallery/store.jpg"> | Kedai mini dan troli | Mini shop and cart | `store` |
| <img width="220" alt="crm" src="./gallery/crm.jpg"> | Papan prospek jualan | Sales lead pipeline | `crm` |
| <img width="220" alt="cashflow" src="./gallery/cashflow.jpg"> | Unjuran aliran tunai | Cash flow scenarios | `cashflow` |
| <img width="220" alt="brief" src="./gallery/brief.jpg"> | Ringkasan kempen dan kapsyen | Marketing brief and captions | `brief` |
| <img width="220" alt="booking" src="./gallery/booking.jpg"> | Jadual janji temu | Appointment calendar | `booking` |

## Templat laman web / Website templates

Dalam Studio 0.4.0, buka **Templat laman web** untuk mencuba laman. Pilih **Gunakan templat** untuk mencipta projek atau **Simpan ke Templat saya** untuk menyimpan salinan sendiri. Data contoh dan pilihan dalam pratonton bersifat sementara.

In Studio 0.4.0, open **Website templates** to try a site. Select **Use template** to start a project or **Save to My templates** to keep an independent copy. The previews use sample data and reset on reload.

| Pratonton | Bahasa Melayu | English | ID |
| --- | --- | --- | --- |
| <img width="220" alt="business-batu-kopi" src="./gallery/business-batu-kopi.jpg"> | Batu Kopi · Kopitiam Ipoh | Batu Kopi · Ipoh coffee house | `business-batu-kopi` |
| <img width="220" alt="business-suri-tailor" src="./gallery/business-suri-tailor.jpg"> | Suri · Tempahan baju kurung | Suri · Bespoke baju kurung | `business-suri-tailor` |
| <img width="220" alt="business-embun-cleaning" src="./gallery/business-embun-cleaning.jpg"> | Embun · Khidmat cuci rumah | Embun · Home cleaning services | `business-embun-cleaning` |
| <img width="220" alt="business-lilit-rattan" src="./gallery/business-lilit-rattan.jpg"> | Lilit · Perabot anyaman rotan | Lilit · Handwoven rattan furniture | `business-lilit-rattan` |
| <img width="220" alt="business-teluk-lima" src="./gallery/business-teluk-lima.jpg"> | Teluk Lima · Penginapan pulau | Teluk Lima · Island retreat | `business-teluk-lima` |
| <img width="220" alt="business-teduh-nursery" src="./gallery/business-teduh-nursery.jpg"> | Teduh · Nurseri tanaman | Teduh · Plant nursery | `business-teduh-nursery` |
| <img width="220" alt="business-roda-kecil" src="./gallery/business-roda-kecil.jpg"> | Roda Kecil · Kedai basikal | Roda Kecil · Bicycle shop | `business-roda-kecil` |
| <img width="220" alt="business-ruang-dua" src="./gallery/business-ruang-dua.jpg"> | Ruang Dua · Studio fotografi | Ruang Dua · Photography studio | `business-ruang-dua` |
| <img width="220" alt="business-kuntum-florist" src="./gallery/business-kuntum-florist.jpg"> | Kuntum · Kedai bunga | Kuntum · Flower atelier | `business-kuntum-florist` |
| <img width="220" alt="business-cap-ombak" src="./gallery/business-cap-ombak.jpg"> | Cap Ombak · Studio cetakan risograf | Cap Ombak · Risograph print studio | `business-cap-ombak` |

## Aktiviti / Activities

Setiap aktiviti menyediakan draf arahan yang boleh disunting dalam bahasa pilihan anda.

Each activity includes an editable prompt in your chosen language.

| Bahasa Melayu | English | Aktiviti / Activity |
| --- | --- | --- |
| Kuih mana mendahului minggu ini? | Which kuih leads this week? | Kuiz / Quiz |
| Buku belanja kedai kuih | Kuih shop expense book | Bajet / Budget |
| Kalendar kandungan tujuh hari | Seven-day content calendar | Papan tugas / Task board |
| Semak halaman produk mudah alih | Mobile product page review | Senarai semak / Checklist |
| Perjalanan pesanan K17 | Follow order K17 | Susun langkah / Sequence |
| Latihan mesej pelanggan | Customer reply practice | Kad imbas / Flashcards |
| Stok bersama untuk dua saluran | One stock pool, two channels | Kuiz / Quiz |
| Bajet gerai hujung minggu | Weekend pop-up budget | Bajet / Budget |
| Uji dua kapsyen jualan | Test two sales captions | Papan tugas / Task board |
| Semakan tunai akhir hari | End-of-day cash check | Senarai semak / Checklist |

[buma.json](./buma.json) · v1.2.0
