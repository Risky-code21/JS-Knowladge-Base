import { useDispatch } from "react-redux";
import { removeNote } from "./noteSlice";
import { Link } from "react-router";

export default function Note({ note }) {
  const dispatch = useDispatch();

  return (
    <div>
      <div>
        <h2>{note.title}</h2>
        <p>{note.content}</p>
      </div>

      <div style={{ display: "flex", gap: "6px" }}>
        <Link to={`update/${note.id}`}>Update</Link>

        <button
          onClick={() => dispatch(removeNote({ id: note.id }))}
          type="button"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
