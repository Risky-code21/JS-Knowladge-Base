import type { CartItem } from "../types/cart";

// Ubah nama key ini ke versi final aplikasi saat sudah siap dipakai penuh
const KEY = "cart-example";

// Fungsi type guard memakai sintaks item is CartItem agar TypeScript yakin data bertipe CartItem saat nilai kembalian true
function isCartItemLike(item: unknown): item is CartItem {
  return (
    typeof item === "object" &&
    item !== null &&
    // Operator in memeriksa apakah properti productId tersedia di dalam objek sebelum nilainya dibaca
    "productId" in item &&
    typeof item.productId === "string"
  );
}

export const cartService = {
  // Mengembalikan array kosong alih-alih null agar pemanggil bisa langsung memakai map, filter, atau length dengan aman
  getAllItems(): CartItem[] {
    try {
      const rawData = localStorage.getItem(KEY);
      if (!rawData) return [];

      const parsedData: unknown = JSON.parse(rawData);

      // Method Array.isArray memastikan data adalah array dan method every memeriksa apakah seluruh elemennya lolos fungsi validasi
      if (Array.isArray(parsedData) && parsedData.every(isCartItemLike)) {
        return parsedData;
      }

      return [];
    } catch (error) {
      // Meneruskan objek error sebagai argumen terpisah menjaga detail error dan stack trace tetap terbaca di console
      console.error("Gagal membaca data keranjang:", error);
      return [];
    }
  },

  saveItems(data: CartItem[]): void {
    try {
      // Memastikan argumen benar-benar array saat runtime bukan sekadar mengecek truthy atau falsy
      if (!Array.isArray(data)) {
        throw new Error("Data keranjang yang disimpan harus berupa array");
      }

      // JSON.stringify mengubah array objek menjadi teks JSON agar bisa disimpan ke localStorage
      const serializedData = JSON.stringify(data);
      localStorage.setItem(KEY, serializedData);
    } catch (error) {
      console.error("Gagal menyimpan data keranjang:", error);
    }
  },

  getItemById(id: string): CartItem | null {
    if (!id) return null;

    // Memanggil cartService.getAllItems secara langsung lebih aman daripada memakai kata kunci this jika method ini didestructuring
    const items = cartService.getAllItems();

    // Method find berhenti tepat saat item pertama yang cocok ditemukan sehingga lebih efisien daripada filter
    // Operator nullish coalescing dua tanda tanya mengubah hasil undefined dari find menjadi null sesuai tipe kembalian
    return items.find((item) => item.productId === id) ?? null;
  },

  deleteItem(id: string): CartItem[] {
    const currentItems = cartService.getAllItems();
    if (!id) return currentItems;

    const updatedItems = currentItems.filter((item) => item.productId !== id);

    // Menyimpan ulang ke localStorage hanya jika jumlah item berubah agar tidak ada penulisan yang mubazir
    if (updatedItems.length !== currentItems.length) {
      cartService.saveItems(updatedItems);
    }

    return updatedItems;
  },

  clearCart(): void {
    try {
      // Method removeItem menghapus key keranjang sepenuhnya dari localStorage saat keranjang dikosongkan
      localStorage.removeItem(KEY);
    } catch (error) {
      console.error("Gagal mengosongkan keranjang:", error);
    }
  },
};
