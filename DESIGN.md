# DESIGN.md: Kedai Galaria v6 (gelap mewah)

Referensi: template "Foodies" (wowtheme7). Hero banner gelap bertekstur, judul kapital rapat, bahan makanan beterbangan, slider, kartu promo, menu berfilter, banner hitung mundur.

## Warna
| Token | Nilai | Peran |
|---|---|---|
| `--bg` / `--bg2` | #0F0906 / #170E09 | Latar gula aren pekat, latar section selang-seling |
| `--card` | #21150E | Kartu, sidebar kategori, input |
| `--gold` / `--gold2` | #E8B04B / #F7D58A | Tombol utama, harga, judul baris kedua, sorot cahaya |
| `--cream` / `--text` / `--muted` | #F6EBDC / #D9C8B6 / #A08D7B | Judul, isi, teks redup |
| `--red` | #E40001 | Kartu promo merah, banner hitung mundur, badge keranjang |
Tekstur butiran (SVG noise) dipakai di latar.

## Huruf
- Oswald 600–700 kapital: judul (hero 46–104px, section 38–68px).
- Kaushan Script emas: tulisan pemanis. Poppins: isi.

## Bagian
Bar atas emas, navigasi + nomor WhatsApp, slider hero (3 slide), 3 kartu promo, "Pilih Rasamu" (panggung menempel, 6 rasa), menu lengkap, hitung mundur jam buka, Tentang, Lokasi (foto + penanda), footer 4 kolom.

## Animasi (GSAP + ScrollTrigger + Lenis; mati di mode "kurangi gerakan")
- Intro: bingkai hero terbuka, sorot cahaya turun, slide pertama masuk.
- Slider: semua 44 menu bergantian (diselang-seling antar kategori, ~4 detik per menu), judul naik per baris, gelas jatuh kenyal, bahan beterbangan sesuai rasa, lingkaran stiker harga tergambar. Ada tombol sebelumnya/berikutnya, penghitung 01/44, jeda, garis progres, dan deretan gambar kecil semua menu yang bisa diklik.
- Kursor: hero miring 3D, bahan bergerak berlapis; tombol emas "magnetik".
- Pilih Rasamu: section menempel, 3 kolom (info, gelas di atas alas emas, daftar 6 rasa yang bisa diklik). Tiap scroll gelas berputar keluar-masuk, seluruh latar berganti warna sesuai rasa (raspberry, hijau, ungu, merah, cokelat, oranye), berhenti pas di tiap rasa (snap).
- Menu: kartu terbalik 3D saat muncul, miring + kilau ikut kursor, kartu berputar & blur saat ganti kategori.
- Hitung mundur: banner terbuka dari tengah, angka bergulir. Tentang: foto terbuka dari bawah, angka menghitung. Lokasi: foto zoom ke booth, penanda jatuh.

## Latar per bagian (v10)
Latar seluruh halaman berganti mulus (1 detik) saat sebuah bagian melewati tengah layar. Warnanya ada di atribut `data-bg` tiap section, dan kartu memakai gelap transparan supaya ikut warna latar.
- Beranda: espresso #160C07
- Pilih Rasamu: ikut warna rasa (raspberry, hijau, ungu, merah, cokelat, oranye)
- Menu: biru malam #0B1824
- Hitung mundur: anggur #1F0A16
- Tentang: hijau pandan #122012
- Lokasi: kuning booth pekat #2A1F08
- Footer: hitam kopi #0A0604

## Hero (v11)
Pembuka bergaya situs makanan: judul besar "Jajan hangat, es segar, setiap hari.", kalimat singkat, tombol Lihat menu dan Pesan via WhatsApp, status buka/tutup langsung (WIB), dan patokan lokasi. Visual kanan: es cendol di atas piring emas, daun pandan, teh dan mint melayang, stempel logo berputar. Tidak ada harga atau daftar menu di layar pertama. Slider 44 menu dihapus; 3 kartu promo dipindah ke bagian "Coba yang ini dulu" setelah Pilih Rasamu.

## Gambar makanan di latar (v12)
Setiap bagian punya 2 sampai 4 foto menu (potongan tanpa latar) yang diletakkan di tepi, sebagian terpotong di luar layar, dengan opasitas 0.17 sampai 0.26. Saat discroll gambarnya bergeser pelan (parallax) dan sedikit berputar. Posisi, ukuran, kemiringan dan opasitas diatur per gambar lewat variabel --x, --y, --w, --r, --o di atribut style.

## Roda menu berputar (v13)
Visual kanan pembuka berupa roda bulat: es cendol diam di tengah, 8 foto menu (dimsum mentai, thai tea, risol, mojito strawberry, dimsum original, kopi susu gula aren, mojito leci, taro) dalam bingkai bulat emas mengelilinginya dan berputar satu putaran tiap 36 detik. Foto tetap tegak saat berputar, roda berhenti saat kursor di atasnya, dan diam total bila pengguna memilih kurangi gerakan.

## Tema terang ala Foodily (v14)
Tema gelap dan emas diganti gaya terang, mengikuti referensi Foodily.
- Warna: putih #FFFFFF, krem #FBF7F1, sage #C9C4A9 (pembuka, kartu promo, kotak hitung mundur), aksen merah muda kalem #D9807F, dengan versi pekat #B9524F untuk tombol, harga, dan teks aksen. Teks judul #27272F, isi #5E5E66, redup #8C8C93. Footer gelap #1F1F24.
- Huruf: judul Poppins 600 dengan huruf biasa (tidak kapital semua), sub-judul tulisan sambung Kaushan Script warna merah muda.
- Pembuka: latar sage penuh dengan tepi bawah sobekan kuas, judul gelap, piring putih dan roda menu berputar dengan bingkai putih bergaris merah muda.
- Kartu: putih dengan bayangan lembut, tanpa garis.
- Latar per bagian berganti warna pastel: Pilih Rasamu ikut warna rasa (pink leci, hijau melon, ungu taro, merah strawberry, cokelat hazelnut, oranye thai tea), Coba yang ini dulu krem, Hitung mundur sage pucat, Tentang pink pucat.
- Hiasan: kata besar tulisan sambung samar di latar ("Segar", "Galaria", "Kedai") dan foto makanan transparan.

## Pilih Rasa: lingkaran bahan (v15)
Mengikuti bagian "Detox Smoothie Recipe" di Foodily. Deretan tombol pil (foto kecil + nama rasa) di atas; gelas besar di tengah dengan lingkaran tipis bertingkat dan lingkaran warna rasa; 3 sampai 4 bahan dalam bulatan berwarna rasa di kiri dan kanan; nama, deskripsi, harga dan tombol keranjang di bawah. Rasa berganti tiap 5 detik saat bagian terlihat, berhenti saat kursor di atasnya, dan berhenti total setelah pengunjung memilih sendiri. Tombol bisa dipilih dengan panah kiri/kanan. Bahan hanya diambil dari deskripsi yang sudah ada; jeruk nipis memakai foto jeruk yang diwarnai hijau. Panggung scroll 6 layar dihapus.

## Menu tambahan (v16)
10 menu baru dari foto kedai (16 Des 2026), dipotong tanpa latar, judul dan label harga di foto tidak ikut:
- Kentang Curly, Rp10.000: Saus Tomat, Saus Lava, Saus Blackpepper, Saus Sambal, Saus Mayo (cup saus ikut di foto).
- Snack Tray, Rp25.000: Thai Tea, Coklat Milk, Es Teh Ori, Taro, Matcha (minuman dengan wadah kentang curly di atasnya).
Dua kategori baru setelah Andalan, dengan ikon sendiri. Total menu jadi 54.

## Koreksi mojito (v17)
Menurut pemilik kedai, mojito di Galaria adalah sirup dicampur Sprite, tanpa daun mint dan jeruk nipis. Di Pilih Rasa, Mojito Leci dan Mojito Strawberry sekarang berisi: sirup (leci/stroberi), Sprite, es batu.

## Logo WhatsApp & TikTok (v18)
Logo resmi dari Simple Icons. Tombol pesan WhatsApp berwarna hijau #1A9E50 dengan logo WA (pembuka, hitung mundur, keranjang); tombol TikTok hitam #111114 dengan logo dan @galaria98 (pembuka). Ikon TikTok bulat hitam di navigasi (disembunyikan di layar < 480px), logo di bar atas, info Lokasi (WhatsApp + TikTok), dan footer. Tombol WhatsApp melayang hijau #25D366 di kanan bawah dengan denyut halus; naik ke atas saat bar keranjang muncul.
