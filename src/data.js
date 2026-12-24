// Semua isi situs ada di berkas ini. Pekerjaan klien ditulis dengan kalimat samaran, tanpa nama klien atau lokasi.
export const SITE = { name: 'Dewa Bagus Odie Ocxivian', short: 'Odie', email: 'dewabagusodie@gmail.com', github: 'https://github.com/demonfirx', linkedin: 'https://www.linkedin.com/in/dewabagusodieocxivian/', domain: 'natyournatsu.xyz' }

const k = n => `karya/${n}.jpg`
// gambar: berkas asli, atau { i: jenis } untuk ilustrasi yang digambar oleh kode
export const BOOKS = [
  { id: 'it', title: 'IT & SISTEM', color: '#1f6468', ink: '#e6e2cb', spreads: [
    { title: 'Website LUWES', sub: 'Katalog teknologi, portofolio pemasangan, dan halaman produk dalam satu situs.', meta: '2026', steps: ['Menyusun katalog supaya alat mudah ditemukan.', 'Membuat halaman produk dengan model 3D.', 'Mengecek tampilan di komputer dan HP.'], quote: 'Orang datang untuk mencari alat, bukan mencari menu.', box: 'Dikerjakan bersama tim LUWES. Alamat: luwesinovasimandiri.com', img: [k('web-1'), k('web-2'), k('web-3')] },
    { title: 'Aplikasi kantor', sub: 'Aplikasi internal untuk penjualan, stok barang, dan tes gaya kerja.', meta: '2025–2026', steps: ['Mencatat customer, agenda, dan riwayat di satu tempat.', 'Mencatat barang masuk, keluar, dan dipinjam.', 'Menyiapkan server, pengiriman data alat, dan router.'], quote: 'Kalau harus bertanya dulu, tombolnya belum jelas.', box: 'Gambar di halaman ini adalah ilustrasi dengan data contoh.', img: [{ i: 'crm' }, { i: 'stok' }, { i: 'server' }] } ] },
  { id: 'proyek', title: 'PROYEK', color: '#1e4a35', ink: '#e4dcc0', spreads: [
    { title: 'Memantau bangunan dan jembatan', sub: 'Laporan, notulen, dan perawatan server untuk sistem pemantauan.', meta: '2024–2026', steps: ['Menulis laporan mingguan tentang kondisi sistem.', 'Memeriksa server, jaringan, dan data alat.', 'Membuat buku panduan sensor dalam dua bahasa.'], quote: 'Laporan yang baik bisa dibaca orang yang tidak ikut ke lapangan.', box: 'Dikerjakan bersama tim. Nama klien disamarkan. Gambar adalah ilustrasi.', img: [{ i: 'jembatan' }, { i: 'grafik' }, { i: 'cek' }] },
    { title: 'Memantau air dan cuaca', sub: 'Pengecekan alat pantau tinggi air, data hujan, dan prakiraan cuaca.', meta: '2024–2026', steps: ['Mengecek ratusan titik alat pantau tinggi air.', 'Menyusun daftar perbaikan.', 'Membandingkan prakiraan cuaca dengan catatan lapangan.'], quote: 'Angka yang salah lebih berbahaya daripada angka yang kosong.', box: 'Dikerjakan bersama tim. Nama klien disamarkan. Gambar adalah ilustrasi.', img: [{ i: 'air' }, { i: 'hujan' }, { i: 'peta' }] } ] },
  { id: 'desain', title: 'DESAIN', color: '#6f8f78', ink: '#1d241c', spreads: [
    { title: 'Brosur dan booklet GoAgri', sub: 'Empat versi untuk petani, kebun sawit, pertanian umum, dan dinas.', meta: '2026', steps: ['Memilih satu pertanyaan yang benar-benar ditanyakan pembaca.', 'Menaruh jawabannya di halaman depan.', 'Menyiapkan berkas untuk dicetak.'], quote: 'Hari ini boleh mupuk?', box: 'Brosur, booklet, leaflet, dan buku panduan memakai gaya yang sama.', img: [k('goagri-4'), k('goagri-1'), k('goagri-2')] },
    { title: 'Bahan kantor yang dipegang orang', sub: 'Company profile, kalender, kartu ucapan, maskot, dan barang hadiah.', meta: '2024–2026', steps: ['Menyusun isi company profile bersama tim.', 'Merancang kalender dan kartu ucapan 2027.', 'Menyiapkan lanyard, notebook, dan tumbler.'], quote: 'Desain yang baik tetap dipakai setelah acaranya selesai.', box: 'Company profile dan ID card dikerjakan bersama tim. Gambar atas dan kiri bawah adalah ilustrasi.', img: [{ i: 'kalender' }, { i: 'merch' }, k('goagri-3')] } ] },
  { id: 'hr', title: 'HR & KANTOR', color: '#7a3632', ink: '#ecd9bd', spreads: [
    { title: 'Mencari orang yang tepat', sub: 'Lowongan, wawancara, dan rancangan tes untuk lebih dari sepuluh posisi.', meta: '2024–2026', steps: ['Menulis lowongan dengan tugas yang jelas.', 'Menyiapkan pertanyaan wawancara dan tes kerja.', 'Merapikan catatan rekrutmen.'], quote: 'Lowongan yang jelas menghemat waktu dua pihak.', box: 'Data pelamar dan hasil tes tidak pernah ditampilkan. Gambar adalah ilustrasi.', img: [{ i: 'lowongan' }, { i: 'wawancara' }, { i: 'cek' }] },
    { title: 'Kantor yang berjalan lancar', sub: 'Inventaris, jaringan, printer, dan notulen rapat.', meta: '2024–2026', steps: ['Mendata barang kantor.', 'Menata jaringan dan printer.', 'Menulis notulen supaya keputusan tidak hilang.'], quote: 'Pekerjaan yang tidak terlihat biasanya sedang berjalan baik.', box: 'Gambar adalah ilustrasi, bukan denah atau daftar barang yang asli.', img: [{ i: 'stok' }, { i: 'server' }, { i: 'notulen' }] } ] },
  { id: 'video', title: 'VIDEO & KONTEN', color: '#b08a34', ink: '#241a0c', spreads: [
    { title: 'Video perusahaan', sub: 'Introducing Luwes, video profil, dan reels tutorial.', meta: '2026', steps: ['Menulis urutan cerita.', 'Membuat gerak dengan kode memakai Remotion.', 'Mengekspor untuk web, layar besar, dan HP.'], quote: 'Tiga detik pertama menentukan sisanya.', box: 'Tonton videonya di osiloskop di atas meja.', img: [k('video-1'), k('video-2'), k('video-3')] },
    { title: 'Dokumentasi acara', sub: 'Pameran, festival inovasi, dan kegiatan kantor.', meta: '2025–2026', steps: ['Mencatat apa yang perlu diingat, bukan semuanya.', 'Memilih foto yang bercerita.', 'Menyiapkan bahan untuk media sosial.'], quote: 'Satu foto yang tepat lebih berguna daripada seratus yang mirip.', box: 'Foto orang lain tidak ditampilkan di sini.', img: [k('acara-3'), k('acara-2'), k('video-4')] } ] },
]

export const CARTS = [
  { slot: 'emas', art: 'star', title: 'Odie', text: 'Dewa Bagus Odie Ocxivian. Lulusan Informatika yang mengerjakan IT, proyek, desain, HR, dan video. Satu hari bisa berisi laporan server, brosur untuk petani, dan lowongan kerja. Kaset ini tentang rasa penasaran yang tidak pernah selesai.' },
  { slot: 'abu', art: 'pixel', title: 'Retro Museum', text: 'Situs penghormatan untuk konsol lama. Ada garis layar tabung, suara 8-bit, dan kode rahasia.', url: 'https://nintendo-retro-odie.vercel.app' },
  { slot: 'kotak', art: 'hole', title: 'Interstellar', text: 'Galeri 3D dan pelayaran menuju lubang hitam, dibuat dengan Three.js.' },
  { slot: 'k1', art: 'sakura', title: 'Sakura Drift', text: 'Kumpulan efek gambar dan teks bergaya Jepang.', url: 'https://sakura-drift.vercel.app' },
  { slot: 'k2', art: 'quest', title: 'QuestLife', text: 'Aplikasi yang mengubah tugas harian menjadi misi, lengkap dengan level dan hadiah.', url: 'https://questlife-odie.vercel.app' },
  { slot: 'k3', art: 'sketch', title: 'RoughSketch', text: 'Alat menggambar rancangan halaman dengan garis seperti tulisan tangan.', url: 'https://roughsketch-ui.vercel.app' },
  { slot: 'k4', art: 'arena', title: 'Battle Arena', text: 'Permainan bertarung bergiliran dengan lawan komputer, efek serangan, dan suara.', url: 'https://pokemon-battle-beta.vercel.app' },
]

export const PROJECTS = [
  { id: 'pemantauan', title: 'PEMANTAUAN', sub: 'Sistem pemantauan bangunan', body: 'Laporan, notulen, dashboard, dan perawatan server. Bersama tim. Nama klien disamarkan.', art: 'wave' },
  { id: 'goagri', title: 'GOAGRI', sub: 'Brosur, booklet, dan buku panduan', body: 'Empat versi untuk petani, kebun sawit, pertanian umum, dan dinas.', art: 'leaf' },
  { id: 'luwes', title: 'WEB LUWES', sub: 'Katalog dan portofolio', body: 'Katalog teknologi, halaman produk, dan model 3D. Bersama tim.', art: 'globe', url: 'https://luwesinovasimandiri.com' },
  { id: 'kantor', title: 'APLIKASI KANTOR', sub: 'Penjualan dan stok barang', body: 'Aplikasi internal. Yang ditampilkan di sini hanya data contoh.', art: 'grid' },
  { id: 'compro', title: 'COMPANY PROFILE', sub: 'Buku profil LUWES 2026', body: 'Isi, susunan, dan versi cetak. Dikerjakan bersama tim.', art: 'book' },
  { id: 'jembatan', title: 'JEMBATAN', sub: 'Pemantauan jembatan', body: 'Panduan sensor dua bahasa, uji pengiriman data, dan serah terima alat. Nama klien disamarkan.', art: 'bridge' },
]

export const VIDEOS = [
  { id: 'introducing-luwes', title: 'INTRODUCING LUWES', len: '00:30' }, { id: 'profil-luwes', title: 'VIDEO PROFIL', len: '01:00' }, { id: 'reels-goagri', title: 'REELS GOAGRI', len: '00:46' },
  { id: 'expo-ice', title: 'EXPO ICE BSD', len: '00:15' }, { id: 'ui-innovation', title: 'UI INNOVATION', len: '00:05' }, { id: 'interstellar', title: 'INTERSTELLAR', len: '00:12' },
]

export const CV = { intro: 'Saya Odie. Di PT Luwes Inovasi Mandiri saya menangani IT, proyek pemantauan, desain, HR, dan konten.', job: ['PT Luwes Inovasi Mandiri', 'Desember 2023 – sekarang'], certs: [['Advanced React Patterns', 'Frontend Masters', '2024'], ['UI/UX Design Specialization', 'Coursera', '2023'], ['Fullstack Web Development', 'Dicoding Indonesia', '2023']] }

// pasangan huruf untuk kata sandi, urut
export const CLUES = [['OC', 'Jendela, di balik tirai'], ['XI', 'Lemari atas'], ['VI', 'Laci kedua'], ['AN', 'Pintu kulkas'], ['07', 'Lemari atas']]
