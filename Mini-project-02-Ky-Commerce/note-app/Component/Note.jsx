import { useContext, useState } from "react";
import { NotesDispatchContext } from "./NoteContext";

export default function Note({ note, index }) {
  const [isEditing, setEditing] = useState(false);
  const [updatedText, setupdatedText] = useState(note.text);
  const dispatch = useContext(NotesDispatchContext);

  function inputHandle(event) {
    isEditing ? setupdatedText(event.target.value) : setupdatedText(note.text);
  }

  function handleUpdate() {
    setEditing(!isEditing);
    dispatch({ type: "CHANGE_NOTE", ...note, text: updatedText });
  }

  return (
    <li>
      <div
        style={{
          display: "flex",
          listStyle: "pointer",
          gap: "8px",
          marginTop: 10,
        }}
      >
        {/* Update action */}
        {isEditing ? (
          <>
            <input value={updatedText} onChange={inputHandle}></input>
            <button
              onClick={() =>
                window.confirm("Are you sure want to edit this note?") &&
                handleUpdate()
              }
            >
              Edit note
            </button>
            <button onClick={() => setEditing(!isEditing)}>Cancel</button>
          </>
        ) : (
          <div style={{ display: "flex", gap: "8px" }}>
            <p
              style={{
                lineHeight: 0,
                textDecoration: note.done ? "line-through" : "none",
              }}
            >
              {note.text}
            </p>
            <button onClick={() => setEditing(!isEditing)}>Edit</button>
          </div>
        )}

        {/* Button delete */}
        <button
          onClick={() =>
            window.confirm("Are you sure want delete this note?") &&
            dispatch({ type: "DELETE_NOTE", id: note.id })
          }
        >
          Delete
        </button>

        {/* Button done */}
        <label
          htmlFor={`checked-${index}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            maxHeight: 30,
            lineHeight: 0,
          }}
        >
          <input
            id={`checked-${index}`}
            type="checkbox"
            checked={note.done}
            onChange={(event) =>
              dispatch({
                type: "CHANGE_NOTE",
                ...note,
                done: event.target.checked,
              })
            }
          />
        </label>
      </div>
    </li>
  );
}
