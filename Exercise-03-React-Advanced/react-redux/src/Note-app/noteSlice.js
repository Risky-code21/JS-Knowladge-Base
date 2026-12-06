import { createSlice } from "@reduxjs/toolkit";

const noteSlice = createSlice({
  name: "note",
  initialState: [],
  reducers: {
    addNote: (state, action) => {
      state.push(action.payload);
    },
    updateNote: (state, action) => {
      const noteIndex = state.findIndex(
        (note) => note.id === action.payload.id,
      );
      if (noteIndex !== -1) {
        state[noteIndex] = action.payload;
      }
    },
    removeNote: (state, action) => {
      console.log("State:", JSON.parse(JSON.stringify(state)));
      console.log("Payload:", action.payload);
      const noteIndex = state.findIndex(
        (note) => note.id === action.payload.id,
      );

      if (noteIndex !== -1) {
        state.splice(noteIndex, 1);
      }
    },
  },
});

export const { addNote, updateNote, removeNote } = noteSlice.actions;
export default noteSlice.reducer;
