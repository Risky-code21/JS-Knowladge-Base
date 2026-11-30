import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        todoList: "todo-list/index.html",
        counter: "counter/counter.html",
        note: "note-app/note.html",
        profile: "profile/profile.html",
        timer: "timer/timer.html",
        guestForm: "guestForm/guestForm.html/",
        produk: "product/product.html",
      },
    },
  },
});
