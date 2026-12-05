import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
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
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
