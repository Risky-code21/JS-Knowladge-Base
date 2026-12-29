import type { ProfileFormValues, User } from "../schemas/userSchema";

// Key unik agar tidak bertabrakan dengan project lain di localhost
const KEY = "user-ky-commerce-session";

// Type guard runtime untuk memastikan bentuk dan tipe data dari localStorage valid
function isUser(data: unknown): data is User {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "string" &&
    data.id.trim().length > 0 &&
    "name" in data &&
    typeof data.name === "string" &&
    "email" in data &&
    typeof data.email === "string" &&
    data.email.trim().length > 0 &&
    "phone" in data &&
    typeof data.phone === "string" &&
    "address" in data &&
    typeof data.address === "string"
  );
}

// Memastikan hanya 5 field resmi User yang disimpan/dikembalikan (mencegah kebocoran field ekstra seperti password)
function pickUserFields(user: User): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
  };
}

export const authService = {
  // Membaca sesi aktif; mengembalikan null jika belum login atau data di storage korup
  getSession(): User | null {
    try {
      const rawData = localStorage.getItem(KEY);
      if (!rawData) return null;

      const parsedData: unknown = JSON.parse(rawData);
      if (!isUser(parsedData)) return null;

      return pickUserFields(parsedData);
    } catch (error) {
      console.error("Gagal membaca sesi user:", error);
      return null;
    }
  },

  // Menyimpan data sesi lengkap saat login (wajib bertipe User, tanpa password)
  saveSession(userData: User): void {
    try {
      const safeUser = pickUserFields(userData);
      localStorage.setItem(KEY, JSON.stringify(safeUser));
    } catch (error) {
      console.error("Gagal menyimpan sesi user:", error);
    }
  },

  // Memperbarui profil dengan menggabungkannya ke sesi aktif agar id & email tidak tertimpa
  updateProfile(profileData: ProfileFormValues): User | null {
    try {
      const currentSession = authService.getSession();
      if (!currentSession) return null;

      const updatedUser = pickUserFields({
        ...currentSession,
        name: profileData.name,
        phone: profileData.phone,
        address: profileData.address,
      });

      localStorage.setItem(KEY, JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      console.error("Gagal memperbarui profil user:", error);
      return null;
    }
  },

  // Menghapus sesi login aktif dari localStorage (logout)
  clearSession(): void {
    try {
      localStorage.removeItem(KEY);
    } catch (error) {
      console.error("Gagal menghapus sesi user:", error);
    }
  },
};
