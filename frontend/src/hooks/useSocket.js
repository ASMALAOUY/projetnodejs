import { useState, useEffect } from 'react';
import { getSocket, joinNote, leaveNote, sendContentUpdate } from '../services/socket';

export const useSocket = (noteId) => {
  const [isConnected, setIsConnected] = useState(false);
  const [remoteContent, setRemoteContent] = useState(null);

  useEffect(() => {
    if (!noteId) return;
    try {
      const socket = getSocket();
      joinNote(noteId);
      setIsConnected(true);
      socket.on('contentUpdate', (data) => setRemoteContent(data.content));
      return () => {
        leaveNote(noteId);
        socket.off('contentUpdate');
        setIsConnected(false);
      };
    } catch (error) {
      setIsConnected(false);
    }
  }, [noteId]);

  const updateContent = (content, cursorPosition) => {
    if (!noteId || !isConnected) return;
    sendContentUpdate(noteId, content, cursorPosition);
  };

  return { isConnected, remoteContent, updateContent };
};