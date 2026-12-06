import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNote, updateNote } from "./noteSlice";
import { Link, useNavigate, useParams } from "react-router";

export default function NoteForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const existingNote = useSelector((state) =>
    state.notes.find((note) => note.id === id),
  );

  const [title, setTitle] = useState(existingNote?.title || "");
  const [content, setContent] = useState(existingNote?.content || "");
  const editMode = Boolean(existingNote);

  function handleSubmit(event) {
    event.preventDefault();
    if (editMode) {
      dispatch(
        updateNote({
          title,
          content,
          id: existingNote.id,
        }),
      );
    } else {
      dispatch(
        addNote({
          title,
          content,
          id: crypto.randomUUID(),
        }),
      );
    }
    setTitle("");
    setContent("");

    navigate("/note");
  }

  return (
    <div>
      <h1>Form notes app ✏️</h1>
      <Link to="/note" style={{ marginBottom: "10px", display: "block" }}>
        Notes dashboard
      </Link>
      <form
        style={{
          fontFamily: "inherit",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {/* Title */}
        <input
          style={{
            padding: "6px 10px",
          }}
          type="text"
          placeholder="Enter note title.."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Content */}
        <textarea
          style={{
            padding: "6px 10px",
          }}
          placeholder="Enter note content.."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button
          style={{
            padding: "6px 10px",
          }}
          onClick={(e) => handleSubmit(e)}
          type="submit"
        >
          {id ? "Update note" : "Add note"}
        </button>
      </form>
    </div>
  );
}
