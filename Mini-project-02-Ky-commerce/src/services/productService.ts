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

  async getRelatedProducts(excludeId: string, limit = 3): Promise<Product[]> {
    const products = await this.getProducts();
    const candidates = products.filter((item) => item.id !== excludeId);

    // Acak urutan indeks menggunakan Fisher-Yates Shuffle
    for (let i = candidates.length - 1; i > 0; i--) {
      // Membuat indeks random berdasarkan kombinasi loop dan function random
      const randomIndex = Math.floor(Math.random() * (i + 1));

      // Menukar posisi index secara acal via distucturing. Misal: [1,2,3] -> [3,2.1] -> [2,3,1] -> dst.
      // Pertukaraan posisi hanya dilakukan sebanyak nilai panjang array yang dituju
      [candidates[i], candidates[randomIndex]] = [
        candidates[randomIndex],
        candidates[i],
      ];
    }

    // Membatasi nilai array yang diambil untuk kemudian dijadikan array baru dan dikembalikan
    return candidates.slice(0, limit);
  },
};
