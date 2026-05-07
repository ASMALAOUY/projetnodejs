import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { noteService } from '../../services/api';
import { useSocket } from '../../hooks/useSocket';
import { useNotes } from '../../hooks/useNotes';


const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const { isConnected, remoteContent, updateContent } = useSocket(id);
  
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await noteService.getNote(id);
        setNote(response.data.data);
        setTitle(response.data.data.title);
        setContent(response.data.data.content);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchNote();
  }, [id]);

  useEffect(() => {
    if (remoteContent && remoteContent !== content) {
      setContent(remoteContent);
    }
  }, [remoteContent]);

  const handleContentChange = (e) => {
    const value = e.target.value;
    setContent(value);
    updateContent(value, null);
  };

  const saveNote = async () => {
  if (!id || !note) return;
  try {
    setSaving(true);
    await noteService.updateNote(id, { title, content });
    setLastSaved(new Date());
    setNote(prev => ({ ...prev, title, content }));
  } catch (error) {
    console.error(error);
  } finally {
    setSaving(false);
  }
};

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="editor-container">
      <div className="editor-header">
        <input
          type="text"
          className="title-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titre de la note"
        />
        <div className="editor-actions">
          <span className={`status ${isConnected ? 'connected' : 'disconnected'}`}>
            {isConnected ? '🟢 Connecté' : '🔴 Hors ligne'}
          </span>
          <button className="btn-save" onClick={saveNote} disabled={saving}>
            {saving ? 'Sauvegarde...' : '💾 Sauvegarder'}
          </button>
          <button className="btn-back" onClick={() => navigate('/notes')}>
            ← Retour
          </button>
        </div>
      </div>

      {lastSaved && (
        <div className="last-saved">
          ✅ Sauvegardé à {lastSaved.toLocaleTimeString()}
        </div>
      )}

      <textarea
        className="note-textarea"
        value={content}
        onChange={handleContentChange}
        placeholder="Commencez à écrire votre note ici..."
      />
    </div>
  );
};

export default Editor;