# Website Kedai Galaria (v18, terang ala Foodily)

Website statis (HTML, CSS, JS) untuk Kedai Galaria, Kawedanan, Magetan.
Pesanan dari keranjang dikirim ke WhatsApp 0857-3369-6564.

## Cara online-kan
- **InfinityFree:** unggah seluruh isi folder ini (bukan foldernya) ke `htdocs/`.
- **GitHub Pages:** push ke repo, lalu Settings → Pages → Branch `main` / root.

## Mengubah menu atau harga
Edit `js/menu-data.js`. Foto menu (tanpa latar) ada di `img/menu/` (nama file = kolom ketiga di data).
Warna kartu per menu ada di `js/tints.js`.

## Struktur
- `index.html`: halaman utama
- `css/style.css`: semua gaya & token warna (lihat `DESIGN.md`)
- `js/app.js`: menu, keranjang, WhatsApp
- `js/motion.js`: animasi. Library dimuat dari jsDelivr: GSAP 3.15.0 + ScrollTrigger, Lenis 1.3.27
