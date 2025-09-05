import { useState, useEffect, use } from "react"
import api from "../api"
import Note from "../components/Note"
import "../styles/Home.css"

function Home() {
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");

    useEffect(() => {
        getNotes();
    }, []);

    const getNotes = () => {
        api.get("/api/notes/")
            .then((res) => res.data)
            .then((data) => { setNotes(data), console.log(data) })
            .catch((err) => alert(err));
    }

    const deleteNote = (id) => {
        api.delete(`/api/notes/delete/${id}/`)
            .then((res) => {
                if (res.status === 204) alert("Note Deleted Successfully");
                else alert("Error Deleting Note");
                getNotes();
            })
            .catch((err) => alert(err));
    }

    const createNote = (e) => {
        e.preventDefault();
        api.post("/api/notes/", { title, content })
            .then((res) => {
                if (res.status === 201) alert("Note Created Successfully");
                else alert("Error Creating Note");
                getNotes();
            })
            .catch((err) => alert(err));
    }

    return <div>
        <div>
            <h2>Notes</h2>
            <div style={{ 
                marginBottom: "20px", 
                fontStyle: "italic", 
                display: "flex", 
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "20px"
            }}>
                {notes.map((note) => <Note note={note} onDelete={deleteNote} key={note.id} />)}
            </div>
        </div>
        <h2>Create a Note</h2>
        <form onSubmit={createNote}>
            <label htmlFor="title">Title</label>
            <br />
            <input type="text" placeholder="Title" id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <br />
            <label htmlFor="content">Content</label>
            <textarea placeholder="Content" id="content" name="content" value={content} onChange={(e) => setContent(e.target.value)} required></textarea>
            <br />
            <input type="submit" value="Submit"></input>
        </form>
    </div>
}

export default Home