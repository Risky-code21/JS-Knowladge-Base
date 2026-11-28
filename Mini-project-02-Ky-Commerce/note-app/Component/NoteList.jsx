import { useImmer } from "use-immer";
import NoteForm from "./NoteForm";
import Note from "./Note";

export default function NoteList({ notes, handleChange, handleDelete }) {
  return (
    <ul>
      {notes.map((item, countNumber) => (
        <Note
          key={countNumber}
          index={countNumber}
          handleChange={handleChange}
          handleDelete={handleDelete}
          note={item}
        />
      ))}
    </ul>
  );
}
