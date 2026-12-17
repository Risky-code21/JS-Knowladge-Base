export interface SessionUser {
  email: string;
  name: string;
}

const KEY = "user-example";

export const authService = {
  getSession(): SessionUser | null {
    try {
      const rawData = localStorage.getItem(KEY);
      if (!rawData) return null;
      console.log("hai");
      const parsedData: unknown = JSON.parse(rawData);
      return typeof parsedData === "object" &&
        parsedData !== null &&
        "email" in parsedData
        ? (parsedData as SessionUser)
        : null;
    } catch (error) {
      console.error(`Ada masalah saat proses merangkai data: ${error}`);
      return null;
    }
  },

  saveSession(userData: SessionUser): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(userData));
    } catch (error) {
      console.error(`Gagal login: ${error}`);
    }
  },

  clearSession(): void {
    try {
      localStorage.removeItem(KEY);
    } catch (error) {
      console.error(`Gagal logout: ${error}`);
    }
  },
};
