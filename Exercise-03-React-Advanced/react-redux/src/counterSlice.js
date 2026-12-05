import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
  // Setters function (Jika kita kaitkan dengan konsep OOP)
  reducers: {
    // Menggunakan pendekatan pre increment, supaya nilai state ditambahkan dulu, baru kemudian dikembalikan. Jika menggunakan post increment, maka nilai state akan dikembalikan dulu, baru ditambahkan.
    increment: (state, action) => {
      // Kita bisa mengcustom payload yang masuk, dengan mengecek param action yang tersedia.
      if (action.payload) {
        return state + action.payload;
      } else {
        return ++state;
      }
    },
    decrement: (state, action) => {
      if (action.payload) {
        return state - action.payload;
      } else {
        return --state;
      }
    },
  },
  // Getters function (Jika kita kaitkan dengan konsep OOP)
  selectors: {
    getDoubleCounter: (state) => state * 2,
    getCounter: (state, value) => state * value,
  },
});

// Setiap action yang kita buat di reducers, akan otomatis dibuatkan action creator function dengan nama yang sama. Jadi kita bisa langsung mengekspor action creator function tersebut, tanpa perlu membuatnya secara manual.
// Setiap action dan selector wajib di ekspor juga bersamaan dengan slice yang sudah dibuat, supaya bisa digunakan di komponen lain.
export const { increment, decrement } = counterSlice.actions;
export const { getDoubleCounter, getCounter } = counterSlice.selectors;
export default counterSlice.reducer;
