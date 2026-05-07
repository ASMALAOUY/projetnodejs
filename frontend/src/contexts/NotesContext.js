import React, { createContext, useState, useEffect, useContext } from 'react';
import { noteService } from '../services/api';
import { AuthContext } from './AuthContext';

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      if (!user) { setNotes([]); setLoading(false); return; }
      try {
        setLoading(true);
        const response = await noteService.getNotes();
        setNotes(response.data.data);
      } catch (err) {
        setError('Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [user]);

  const createNote = async (data) => {
    const response = await noteService.createNote(data);
    setNotes([response.data.data, ...notes]);
    return response.data.data;
  };

const updateNote = async (id, data) => {
  const response = await noteService.updateNote(id, data);
  setNotes(prev => prev.map(n => 
    n._id === id ? response.data.data : n  
  ));
  return response.data.data;
};

  const deleteNote = async (id) => {
    await noteService.deleteNote(id);
    setNotes(notes.filter(n => n._id !== id));
  };

  const shareNote = async (id, data) => {
    const response = await noteService.shareNote(id, data);
    setNotes(notes.map(n => n._id === id ? response.data.data : n));
    return response.data.data;
  };

  const searchNotes = async (query) => {
    const response = await noteService.searchNotes(query);
    return response.data.data;
  };

  return (
    <NotesContext.Provider value={{ notes, loading, error, createNote, updateNote, deleteNote, shareNote, searchNotes }}>
      {children}
    </NotesContext.Provider>
  );
};