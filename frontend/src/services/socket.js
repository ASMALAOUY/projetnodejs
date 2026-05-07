import { io } from 'socket.io-client';

let socket = null;

export const initSocket = (token) => {
  if (socket) socket.disconnect();
  socket = io('http://localhost:5000', { auth: { token } });
  return socket;
};

export const getSocket = () => {
  if (!socket) throw new Error('Socket non initialisé');
  return socket;
};

export const joinNote = (noteId) => socket?.emit('joinNote', noteId);
export const leaveNote = (noteId) => socket?.emit('leaveNote', noteId);
export const sendContentUpdate = (noteId, content, cursorPosition) => {
  socket?.emit('contentUpdate', { noteId, content, cursorPosition });
};

export const disconnectSocket = () => {
  if (socket) { socket.disconnect(); socket = null; }
};