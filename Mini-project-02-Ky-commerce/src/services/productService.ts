import { initialProducts } from "../data/product";
import type { Product } from "../types/product";

const PRODUCT_KEY = "ky_products_v1";

// Untuk mengatur delay, agar seakan akan, kita membuat evenet seperti sedang melakukan fetch data dari database
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Merupakan outer helper dari service
// Untuk melakukan seeder kedalam local storgae untuk pertama kalinya atau pada proses berikutnya
const seedProducts = (): Product[] => {
  // Selalu melakukan pengecekan untuk pertama kali pada local storage
  const existing = localStorage.getItem(PRODUCT_KEY);

  // Jika data belum tersedia di local storage, maka kita set terlebih dahulu datanya
  if (!existing) {
    localStorage.setItem(PRODUCT_KEY, JSON.stringify(initialProducts));
    return initialProducts;
  }

  // Baris ini akan tereksekusi ketika kode tidak pernah menyentuh block scope dari if
  return JSON.parse(existing) as Product[];
};

// Merupakan inner main function dari service product
export const productService = {
  // Menggunakan async await untuk merepresentasikan cara mengambil data dari database
  async getProducts(): Promise<Product[]> {
    await delay();
    // Return tidak akan dijalankan sampai await timer selesai dijalankan
    return seedProducts();
  },

  async getProductBySlug(slug: string): Promise<Product> {
    await delay(200);
    const product = seedProducts().find((item) => item.slug === slug);
    // Otomatis membatalkan return product yang ada dibawah if statement
    if (!product) throw new Error("Produk tidak ditemukan");
    return product;
  },
};
