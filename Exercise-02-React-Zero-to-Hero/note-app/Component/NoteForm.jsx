import { useContext, useState } from "react";
import { NotesDispatchContext } from "./NoteContext";

export default function NoteForm({ handleAdd }) {
  const [text, setText] = useState("");
  const dispatch = useContext(NotesDispatchContext);

  function handleChange(event) {
    return setText(event.target.value);
  }

  function handleClick(event) {
    event.preventDefault();
    dispatch({
      type: "ADD_NOTE",
      text: text,
    });
    setText("");
  }

  return (
    <div>
      <form>
        <input
          placeholder="Enter your note.."
          value={text}
          onChange={handleChange}
        ></input>
        <button onClick={(event) => handleClick(event)}>Create note</button>
      </form>
    </div>
  );
}
