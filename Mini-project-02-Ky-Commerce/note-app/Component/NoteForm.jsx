import { useState } from "react";

export default function NoteForm({ handleAdd }) {
  const [text, setText] = useState("");

  function handleChange(event) {
    return setText(event.target.value);
  }

  function handleClick(event) {
    event.preventDefault();
    setText("");
    handleAdd(text);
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
