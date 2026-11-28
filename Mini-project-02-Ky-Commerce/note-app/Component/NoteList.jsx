import { useContext } from "react";
import Note from "./Note";
import { NotesContext } from "./NoteContext";

export default function NoteList() {
  const notes = useContext(NotesContext);
  return (
    <ul>
      {notes.map((item, countNumber) => (
        <Note key={countNumber} index={countNumber} note={item} />
      ))}
    </ul>
  );
}
