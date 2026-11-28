import { useImmerReducer } from "use-immer";
import NoteList from "./NoteList";
import NoteForm from "./NoteForm";
import { useReducer } from "react";

let id = 0;
export default function NoteApp() {
  // Menggunakan reducer, agar penerusan function dari parent component ke child component lebih clear secara syntax dan mudah dikelola
  // Menggunakan useReducer bawaan react
  // const [notes, dispatch] = useReducer(notesReducer, []);

  // function notesReducer(notes, action) {
  //   switch (action.type) {
  //     case "ADD_NOTE":
  //       return [
  //         ...notes,
  //         {
  //           id: id++,
  //           text: action.text,
  //           done: false,
  //         },
  //       ];
  //     case "CHANGE_NOTE":
  //       console.log(action);
  //       return notes.map((note) =>
  //         note.id === action.id ? { ...note, ...action } : note,
  //       );
  //     case "DELETE_NOTE":
  //       return notes.filter((note) => note.id !== action.id);
  //     default:
  //       return notes;
  //   }
  // }

  // Menggunakan immerReducer
  const [notes, dispatch] = useImmerReducer(notesReducer, []);

  function notesReducer(notes = [], action) {
    // Menggunakan antarmuka syntax yang mirip dengan manipulasi array secara mutable, namun dalam praktiknya immer tetap menggunakan draft proxy untuk diubah, sebelum kemudian yakin data proxy digunakan untuk menimpa nilai array yang lama!
    if (action.type === "ADD_NOTE") {
      notes.push({
        id: id++,
        text: action.text,
        done: false,
      });
    } else if (action.type === "CHANGE_NOTE") {
      const index = notes.findIndex((note) => note.id === action.id);
      notes[index] = { ...action };
    } else if (action.type === "DELETE_NOTE") {
      const index = notes.findIndex((note) => note.id === action.id);
      notes.splice(index, 1);
    } else {
      notes;
    }
  }

  // Handler untuk menambahkan note
  function handleAdd(text) {
    dispatch({
      type: "ADD_NOTE",
      text: text,
    });
  }

  // Handle untuk memperbarui note
  function handleUpdate(note) {
    dispatch({
      ...note,
      type: "CHANGE_NOTE",
    });
  }

  // Handle untuk menghapus note
  function handleDelete(id) {
    dispatch({
      type: "DELETE_NOTE",
      id: id,
    });
  }

  return (
    <div>
      <h1>Halo dari note app</h1>

      {/* Penggunaan props driliing untuk meneruskan handlem dan immer data proxy agar bisa digunakan di child component */}
      <NoteForm handleAdd={handleAdd} />
      <NoteList
        notes={notes}
        handleChange={handleUpdate}
        handleDelete={handleDelete}
      />
    </div>
  );
}
