import jwt from 'jsonwebtoken';
import { User } from '../models/user.js';
import { Note } from '../models/note.js';

export const setupSocketIO = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error('Non authentifié'));
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (!user) return next(new Error('Utilisateur non trouvé'));
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Erreur d\'authentification'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`Connecté: ${socket.user.name} (${socket.id})`);

    socket.on('joinNote', async (noteId) => {
      try {
        const note = await Note.findById(noteId);
        if (!note) return socket.emit('error', 'Note non trouvée');
        const isOwner = note.owner.toString() === socket.user._id.toString();
        const isShared = note.sharedWith.some(
          s => s.user.toString() === socket.user._id.toString()
        );
        if (!isOwner && !isShared) return socket.emit('error', 'Non autorisé');
        socket.join(`note:${noteId}`);
      } catch (error) {
        socket.emit('error', 'Erreur de connexion');
      }
    });

    socket.on('leaveNote', (noteId) => socket.leave(`note:${noteId}`));

    socket.on('contentUpdate', (data) => {
      const { noteId, content, cursorPosition } = data;
      socket.to(`note:${noteId}`).emit('contentUpdate', {
        content,
        cursorPosition,
        updatedBy: { id: socket.user._id, name: socket.user.name }
      });
    });

    socket.on('disconnect', () => {
      console.log(`Déconnecté: ${socket.user.name}`);
    });
  });
};