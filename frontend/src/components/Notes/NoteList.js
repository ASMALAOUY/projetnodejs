import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../../hooks/useNotes';
import NoteItem from './NoteItem';

const NoteList = () => {
  const { notes, loading, error, createNote, searchNotes } = useNotes();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  const handleCreateNote = async () => {
    try {
      const newNote = await createNote({ title: 'Nouvelle note', content: 'Commencez à écrire...' });
      navigate(`/notes/${newNote._id}`);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) { setIsSearching(false); setSearchResults([]); return; }
    try {
      setIsSearching(true);
      const results = await searchNotes(searchTerm);
      setSearchResults(results);
    } catch (error) {
      console.error(error);
    }
  };

  const displayedNotes = isSearching ? searchResults : notes;

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="notes-container">
      <div className="notes-header">
        <h2>Mes Notes</h2>
        <button className="btn-create" onClick={handleCreateNote}>+ Nouvelle Note</button>
      </div>
      <div className="search-bar">
        <input
          type="text" placeholder="Rechercher..."
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Rechercher</button>
        {isSearching && <button onClick={() => { setIsSearching(false); setSearchTerm(''); }}>✕</button>}
      </div>
      {error && <div className="error">{error}</div>}
      {displayedNotes.length === 0 ? (
        <div className="empty-notes">
          <p>Aucune note trouvée</p>
          <button onClick={handleCreateNote}>Créer votre première note</button>
        </div>
      ) : (
        <div className="notes-list">
          {displayedNotes.map(note => <NoteItem key={note._id} note={note} />)}
        </div>
      )}
    </div>
  );
};

export default NoteList;