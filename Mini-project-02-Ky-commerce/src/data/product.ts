import type { Product } from "../types/product";

// Tata cara menggunakan type interface
export const intialProducts: Product[] = [
  {
    id: "prod-1",
    slug: "mechanical-keyboard",
    name: "Mechanical keyboard",
    price: 500000,
    stock: 8,
    category: "Elektronik",
    image: "https://placehold.co/400x300?text=Keyboard+75",
    description:
      "Keyboard mekanikal kompak 75% dengan switch linear dan konektivitas tri-mode.",
  },
  {
    id: "prod-2",
    slug: "desk-mat-minimalist",
    name: "Desk Mat Minimalist Dark Grey",
    price: 120000,
    stock: 15,
    category: "Aksesoris",
    image: "https://placehold.co/400x300?text=Desk+Mat",
    description:
      "Alas meja anti-slip ukuran 80x30 cm dengan jahitan tepi presisi.",
  },
  {
    id: "prod-3",
    slug: "usb-c-hub-7in1",
    name: "USB-C Hub 7-in-1 Aluminum",
    price: 340000,
    stock: 5,
    category: "Elektronik",
    image: "https://placehold.co/400x300?text=USB-C+Hub",
    description:
      "Ekspansi port HDMI 4K, USB 3.0, SD Card, dan Power Delivery 100W.",
  },
  {
    id: "prod-4",
    slug: "mechanical-keyboard-wireless-65",
    name: "Mechanical Keyboard Wireless 65%",
    price: 650000,
    stock: 8,
    category: "Elektronik",
    image: "https://placehold.co",
    description:
      "Keyboard mekanikal compact 68 tombol dengan switch tactile dan koneksi Bluetooth/2.4GHz.",
  },
  {
    id: "prod-5",
    slug: "ergonomic-vertical-mouse",
    name: "Ergonomic Vertical Mouse Silent",
    price: 215000,
    stock: 12,
    category: "Elektronik",
    image: "https://placehold.co",
    description:
      "Mouse vertikal nirkabel untuk mengurangi ketegangan pergelangan tangan dengan klik senyap.",
  },
  {
    id: "prod-6",
    slug: "aluminum-laptop-stand-foldable",
    name: "Aluminum Laptop Stand Foldable",
    price: 175000,
    stock: 20,
    category: "Aksesoris",
    image: "https://placehold.co",
    description:
      "Penyangga laptop berbahan aluminium kokoh dengan 6 tingkat pengaturan sudut kemiringan.",
  },
  {
    id: "prod-7",
    slug: "monitor-light-bar-led",
    name: "Monitor Light Bar LED Asymmetric",
    price: 390000,
    stock: 7,
    category: "Elektronik",
    image: "https://placehold.co",
    description:
      "Lampu gantung layar monitor anti-silau dengan pengaturan tingkat kecerahan dan suhu warna.",
  },
  {
    id: "prod-8",
    slug: "cable-management-tray-underdesk",
    name: "Cable Management Tray Underdesk",
    price: 95000,
    stock: 25,
    category: "Aksesoris",
    image: "https://placehold.co",
    description:
      "Rak kabel bawah meja berbahan baja karbon untuk merapikan adaptor dan kabel daya.",
  },
];
