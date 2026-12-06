import { useSelector } from "react-redux";
import Note from "./Note";
import { Link } from "react-router";

export default function NoteList() {
  const notes = useSelector((state) => state.notes) || [];

  return (
    <div style={{ padding: "12px" }}>
      <h1>Note list app 🎓</h1>
      <Link to="/note/form">Add some note</Link>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            <Note note={note} />
          </li>
        ))}
      </ul>
    </div>
  );
}
