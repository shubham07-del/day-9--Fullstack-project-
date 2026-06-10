import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {

  const [note, setNote] = useState([]);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editDescription, setEditDescription] = useState("");

  const fetchNotes = ()=>{
    axios.get("/api/notes").then((res) => {
      setNote(res.data.allNotes);
    });
  }

  useEffect(() => {
    fetchNotes()
  }, []);


  const submitHandler = (e)=>{
    e.preventDefault()
    const {title, description} = e.target.elements
    axios.post("/api/notes",{
      title: title.value,
      description: description.value
    })
    .then((res)=>{
      fetchNotes()
    })
  }


  const editHandler = (elem) => {
    setEditingNoteId(elem._id);
    setEditDescription(elem.description);
  };

  const makeChangesHandler = () => {
    if (!editingNoteId) return;
    axios.patch(`/api/notes/${editingNoteId}`, {
      description: editDescription
    }).then(() => {
      setEditingNoteId(null);
      setEditDescription("");
      fetchNotes();
    });
  };

  const deleteHandler = (noteId)=>{
    axios.delete("/api/notes/"+noteId)
    .then((res)=>{
      fetchNotes()
    })
    
  }


  return (
    <div className="notes p-4 bg-black relative">
      <form 
      onSubmit={(e)=>{
        submitHandler(e)
      }}
      className="text-white w-full mb-5 flex gap-3 flex-col md:flex-row">
        <input name="title" className="border w-full  outline-none rounded px-3 py-2" type="text" placeholder="Enter title"/>
        <input name="description" className="border w-full  outline-none rounded px-3 py-2" type="text" placeholder="Enter description"/>
        <button className="px-3  w-full py-2 rounded-lg bg-emerald-600 font-medium cursor-pointer active:scale-[0.96]">Create note</button>
      </form>

      {/* Fetched data */}
      <div className="note w-full flex flex-wrap items-start justify-start gap-2">
        {note.map((elem, idx) => {
          return (
            <div
              key={idx}
              className="note p-3 rounded-xl w-full md:w-[16rem] bg-zinc-700 text-white"
            >
              <h1 className="text-xl text-red-400">{elem.title}</h1>
              <p className="text-zinc-400">{elem.description}</p>
              <div className="w-full flex justify-between items-center">
                <button onClick={()=>{
                deleteHandler(elem._id)
              }} className="px-1 rounded-md bg-red-600 font-mono cursor-pointer active:scale-[0.96]">Delete</button>
              <button onClick={() => editHandler(elem)} className="ml-2 bg-zinc-500 px-2 rounded-md font-mono cursor-pointer active:scale-[0.96]">Edit</button>
              </div>
            </div>
          );
        })}
      </div>
      {editingNoteId && (
        <div 
          className='overlay flex items-center justify-center w-full h-screen absolute top-0 left-0'
          onClick={(e) => {
            if (e.target.classList.contains('overlay')) {
              setEditingNoteId(null);
            }
          }}
        >
          <div className='w-80 border flex-col flex items-center justify-center border-white rounded-xl h-45 bg-zinc-900 py-6'>
              <input 
                className='input border outline-none px-2 py-2 rounded-full text-white bg-transparent w-3/4' 
                type="text" 
                placeholder='Enter description'
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
              <button 
                onClick={makeChangesHandler}
                className='bg-zinc-400 px-3 py-1 rounded-lg font-medium cursor-pointer active:scale-[0.96] mt-4'
              >
                Make changes
              </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
