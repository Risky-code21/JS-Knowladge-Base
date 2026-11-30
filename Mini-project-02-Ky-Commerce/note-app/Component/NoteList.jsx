import { useContext, useMemo, useRef, useState } from "react";
import Note from "./Note";
import { NotesContext } from "./NoteContext";

export default function NoteList() {
  const notes = useContext(NotesContext);
  const [search, setSearch] = useState("");

  // Digunakan agar nilai search tidak ikut terreset saat re render dan value dari input tetap bisa bertahan
  const searchInput = useRef(null);

  const filteredNotes = useMemo(() => {
    // Menggunakan use memo, agar ketika kita melakukan search menggunakan keyword yang sama dengan keyword sebelumnya, operasi tidak dilakukan berulang kali
    console.log("new data by input value");
    return notes.filter((note) => note.text.includes(search));
  }, [notes, search]);

  function handleSearch() {
    console.log("searching");
    setSearch(searchInput.current.value);
  }

  return (
    <div>
      <div>
        <input ref={searchInput} placeholder="Search your note..."></input>
        <button onClick={handleSearch}>search</button>
      </div>

      <ul>
        {filteredNotes.map((item, countNumber) => (
          <Note key={countNumber} index={countNumber} note={item} />
        ))}
      </ul>
    </div>
  );
}
