import type { Product } from "../types/product";

export const initialProducts: Product[] = [
  {
    id: "prod-1",
    slug: "mechanical-keyboard-75",
    name: "Mechanical Keyboard 75% Wireless",
    price: 500000,
    stock: 8,
    category: "Periferal",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Keyboard mekanikal 75% gasket-mount dengan switch linear dan koneksi tri-mode.",
    description:
      "Dirancang untuk meja kerja ringkas tanpa mengorbankan tombol fungsi F1–F12. Menggunakan struktur gasket-mount dengan peredam silikon dua lapis sehingga menghasilkan suara ketikan yang dalam, empuk, dan stabil di setiap sudut tombol.",
    specifications: {
      Layout: "75% (82 Tombol)",
      Switch: "Linear Pre-lubed (Hot-swappable 5-pin)",
      Konektivitas: "Bluetooth 5.1, 2.4GHz Wireless, USB-C",
      Baterai: "4000 mAh (hingga 120 jam tanpa RGB)",
    },
  },
  {
    id: "prod-2",
    slug: "desk-mat-minimalist",
    name: "Desk Mat Minimalist Dark Grey",
    price: 120000,
    stock: 15,
    category: "Aksesoris Meja",
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Alas meja felt 80x30 cm anti-slip untuk melindungi permukaan meja kerja.",
    description:
      "Memberikan zona kerja yang rapi dan hangat untuk keyboard serta mouse sekaligus meredam getaran saat mengetik. Bagian bawah dilengkapi titik-titik karet silikon agar tidak bergeser saat digunakan untuk pergerakan mouse cepat.",
    specifications: {
      Dimensi: "80 cm x 30 cm x 0.3 cm",
      Material: "High-Density Wool Felt & Anti-Slip Rubber",
      Warna: "Dark Charcoal Grey",
      Perawatan: "Tahan percikan air ringan, mudah dibersihkan",
    },
  },
  {
    id: "prod-3",
    slug: "usb-c-hub-7in1",
    name: "USB-C Hub 7-in-1 Aluminum",
    price: 340000,
    stock: 5,
    category: "Konektivitas",
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Ekspansi 7 port lengkap dengan HDMI 4K 60Hz dan Power Delivery 100W.",
    description:
      "Solusi ekspansi port serbaguna untuk laptop modern ber-port terbatas. Bodi aluminium CNC membantu melepas panas lebih cepat saat mentransfer file besar maupun menghubungkan monitor eksternal resolusi 4K secara bersamaan.",
    specifications: {
      Port: "1x HDMI 4K@60Hz, 2x USB-A 3.0, 1x USB-C Data, 1x PD 100W, SD/MicroSD",
      Material: "Anodized Aluminum Alloy",
      PanjangKabel: "15 cm Braided Nylon",
      Kompatibilitas: "Windows, macOS, Linux, iPadOS",
    },
  },
  {
    id: "prod-4",
    slug: "mechanical-keyboard-wireless-65",
    name: "Mechanical Keyboard Wireless 65%",
    price: 650000,
    stock: 8,
    category: "Periferal",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Keyboard ultra-compact 68 tombol dengan switch tactile dan PBT keycaps.",
    description:
      "Ukuran sangat ringkas yang mudah dimasukkan ke dalam tas kerja tanpa menghilangkan tombol panah khusus. Dilengkapi keycaps PBT double-shot yang tidak mudah mengilap meski digunakan mengetik intensif setiap hari.",
    specifications: {
      Layout: "65% (68 Tombol)",
      Switch: "Tactile Bump 55g (Hot-swappable)",
      Keycaps: "Cherry Profile PBT Double-Shot",
      Konektivitas: "Bluetooth 5.1 (3 Perangkat) & Kabel USB-C",
    },
  },
  {
    id: "prod-5",
    slug: "ergonomic-vertical-mouse",
    name: "Ergonomic Vertical Mouse Silent",
    price: 215000,
    stock: 12,
    category: "Periferal",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Mouse vertikal sudut 57 derajat dengan klik senyap untuk kerja berjam-jam.",
    description:
      "Posisi genggaman jabat tangan alami membantu mengurangi puntiran tulang lengan bawah dan kelelahan pergelangan tangan. Switch klik senyap membuat mouse ini nyaman dipakai di ruang kerja bersama maupun malam hari.",
    specifications: {
      SudutErgonomis: "57 Derajat Vertikal",
      Sensor: "Optical 800 / 1200 / 1600 / 2400 DPI",
      Konektivitas: "2.4GHz USB Nano Receiver & Bluetooth",
      Daya: "Baterai Isi Ulang USB-C (500 mAh)",
    },
  },
  {
    id: "prod-6",
    slug: "aluminum-laptop-stand-foldable",
    name: "Aluminum Laptop Stand Foldable",
    price: 175000,
    stock: 20,
    category: "Aksesoris Meja",
    image:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Penyangga laptop aluminium lipat dengan 6 level ketinggian ergonomis.",
    description:
      "Meninggikan layar laptop agar sejajar dengan pandangan mata sehingga postur leher tetap tegak saat bekerja. Desain rangka terbuka memperlancar sirkulasi udara di bawah bodi laptop dan dapat dilipat rata ke dalam pouch.",
    specifications: {
      Material: "Aluminium 4mm + Bantalan Silikon Anti-Gores",
      PengaturanSudut: "6 Tingkat Ketinggian (15°–45°)",
      KompatibilitasUkuran: "Laptop 11 hingga 16 Inci",
      BebanMaksimal: "Hingga 15 kg",
    },
  },
  {
    id: "prod-7",
    slug: "monitor-light-bar-led",
    name: "Monitor Light Bar LED Asymmetric",
    price: 390000,
    stock: 7,
    category: "Pencahayaan",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Lampu gantung monitor optik asimetris bebas pantulan layar (anti-glare).",
    description:
      "Lensa optik asimetris mengarahkan cahaya hanya ke area meja dan keyboard tanpa mengenai permukaan layar monitor. Dilengkapi kontrol sentuh untuk menyesuaikan kecerahan dan temperatur warna dari putih sejuk hingga kuning hangat.",
    specifications: {
      SuhuWarna: "2700K (Warm) – 6500K (Cool Daylight)",
      IndeksWarna: "CRI Ra > 95 (Akurasi warna tinggi)",
      SumberDaya: "USB-C 5V/1A (Bisa colok ke port USB monitor)",
      PanjangLampu: "45 cm (Cocok untuk monitor datar & lengkung)",
    },
  },
  {
    id: "prod-8",
    slug: "cable-management-tray-underdesk",
    name: "Cable Management Tray Underdesk",
    price: 95000,
    stock: 25,
    category: "Aksesoris Meja",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Rak kabel baja karbon bawah meja sistem jepit tanpa perlu mengebor.",
    description:
      "Menyembunyikan stopkontak, adaptor laptop, dan gulungan kabel agar kolong meja terlihat bersih. Sistem penjepit sekrup dilengkapi bantalan karet sehingga aman dipasang di meja kayu maupun kaca tanpa merusak permukaan.",
    specifications: {
      Dimensi: "40 cm x 16 cm x 18 cm",
      Material: "Powder-Coated Carbon Steel",
      SistemPasang: "Clamp-on (Ketebalan meja 1–5 cm)",
      KapasitasBeban: "Hingga 8 kg",
    },
  },
  {
    id: "prod-9",
    slug: "studio-anc-wireless-headphones",
    name: "Studio ANC Wireless Headphones",
    price: 1150000,
    stock: 6,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Headphone over-ear dengan Hybrid ANC dan baterai tahan hingga 40 jam.",
    description:
      "Meredam kebisingan sekitar hingga -38dB agar kamu tetap fokus bekerja atau menikmati detail musik. Bantalan telinga protein leather dengan busa memory foam memberikan kenyamanan ekstra tanpa menekan daun telinga.",
    specifications: {
      Driver: "40mm Dynamic Bio-Cellulose",
      PeredamBising: "Hybrid Active Noise Cancellation (-38dB)",
      Baterai: "40 Jam (ANC Off) / 28 Jam (ANC On)",
      Konektivitas: "Bluetooth 5.3 Multipoint & Kabel Audio 3.5mm",
    },
  },
  {
    id: "prod-10",
    slug: "usb-condenser-microphone-cardioid",
    name: "USB Condenser Microphone Cardioid",
    price: 480000,
    stock: 9,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Mikrofon kondensor USB plug-and-play dengan tombol tap-to-mute cepat.",
    description:
      "Menangkap suara vokal yang jernih dan hangat untuk kebutuhan meeting daring, podcast, maupun voice-over. Pola tangkap cardioid memfokuskan audio dari arah depan mikrofon sekaligus meminimalkan suara ketikan keyboard di belakangnya.",
    specifications: {
      PolaTangkap: "Cardioid (Uni-directional)",
      SampleRate: "24-bit / 96kHz",
      FiturKontrol: "Gain Knob, Zero-Latency Headphone Jack, Tap-to-Mute",
      Kelengkapan: "Mikrofon, Desk Stand Metal, Kabel USB-C ke USB-A",
    },
  },
  {
    id: "prod-11",
    slug: "compact-desktop-stereo-speakers",
    name: "Compact Desktop Stereo Speakers",
    price: 425000,
    stock: 11,
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Speaker meja stereo 2.0 minimalis dengan kenop volume putar dan Bluetooth.",
    description:
      "Didesain dengan sudut kemiringan 15 derajat ke atas untuk mengarahkan suara langsung ke posisi telinga pengguna di meja kerja. Mendukung peralihan instan antara koneksi kabel USB/AUX dan Bluetooth dari ponsel.",
    specifications: {
      OutputDaya: "2 x 10W RMS Stereo",
      Driver: "2.75-inch Full-Range + Passive Bass Radiator",
      Input: "Bluetooth 5.0, USB Audio, AUX 3.5mm",
      DimensiPerUnit: "10 cm x 13 cm x 17 cm",
    },
  },
  {
    id: "prod-12",
    slug: "webcam-4k-autofocus-privacy",
    name: "Webcam 4K Autofocus + Privacy Cover",
    price: 790000,
    stock: 0,
    category: "Periferal",
    image:
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Kamera web 4K UHD dengan koreksi cahaya rendah dan penutup lensa fisik.",
    description:
      "Menghadirkan gambar tajam dengan sensor Sony CMOS dan fitur Auto Light Correction untuk ruangan minim cahaya. Dilengkapi penutup lensa geser terintegrasi untuk menjaga privasi penuh saat kamera tidak sedang digunakan.",
    specifications: {
      Resolusi: "4K UHD (3840x2160) @ 30fps / 1080p @ 60fps",
      SudutPandang: "80 Derajat Wide-Angle",
      Mikrofon: "Dual Noise-Reducing Stereo Mics",
      Mounting: "Universal Monitor Clip + Ulir Tripod 1/4 Inci",
    },
  },
  {
    id: "prod-13",
    slug: "gan-fast-charger-100w-4port",
    name: "GaN Fast Charger 100W 4-Port",
    price: 365000,
    stock: 14,
    category: "Konektivitas",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Kepala charger GaN III ringkas 100W untuk mengisi 4 perangkat sekaligus.",
    description:
      "Menggunakan semikonduktor Gallium Nitride (GaN) generasi ketiga yang jauh lebih kecil dan dingin dibandingkan charger konvensional. Mampu mengisi daya laptop kerja bersamaan dengan ponsel, tablet, dan TWS dari satu stopkontak.",
    specifications: {
      TotalOutput: "100W Maksimal (Smart Power Distribution)",
      Port: "3x USB-C (PD 3.0 / PPS) + 1x USB-A (QC 3.0)",
      Proteksi: "Over-voltage, Over-current, Short-circuit, Thermal Guard",
      Colokan: "EU Plug (Standar Indonesia) Lipat/Compact",
    },
  },
  {
    id: "prod-14",
    slug: "single-vesa-monitor-arm-gas-spring",
    name: "Single VESA Monitor Arm Gas Spring",
    price: 460000,
    stock: 4,
    category: "Aksesoris Meja",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
    ],
    shortDescription:
      "Braket lengan monitor pegas gas 17–32 inci dengan jalur kabel tersembunyi.",
    description:
      "Membebaskan ruang meja dari kaki penyangga bawaan monitor sekaligus memungkinkan pengaturan posisi layar 360 derajat secara mulus. Dilengkapi penutup jalur kabel di sepanjang lengan agar tampilan meja tetap rapi.",
    specifications: {
      UkuranMonitor: "17 hingga 32 Inci (Kapasitas 2–9 kg)",
      StandarVESA: "75x75 mm dan 100x100 mm",
      Gerakan: "Tilt -45°/+90°, Swivel 180°, Rotasi 360° (Portrait/Landscape)",
      OpsiPasang: "C-Clamp (Jepit tepi meja) & Grommet (Lubang meja)",
    },
  },
];
