import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../../hooks/useNotes';

const NoteItem = ({ note }) => {
  const { deleteNote } = useNotes();
  const navigate = useNavigate();
  const date = new Date(note.updatedAt).toLocaleDateString();

  return (
    <div className="note-item" onClick={() => navigate(`/notes/${note._id}`)}>
      <div className="note-info">
        <h3>{note.title}</h3>
        <p>{note.content.replace(/<[^>]*>/g, '').substring(0, 100)}...</p>
        <span className="note-date">Modifiée le {date}</span>
      </div>
      <button className="btn-delete" onClick={(e) => { e.stopPropagation(); deleteNote(note._id); }}>
        supprimer
      </button>
    </div>
  );
};

export default NoteItem;