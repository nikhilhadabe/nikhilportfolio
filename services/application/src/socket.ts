import { Server } from 'socket.io';
import http from 'http';

export const initSocket = (server: http.Server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('Client connected to system telemetry:', socket.id);

    socket.on('visitor_query', (data) => {
      // Broadcast to admin dashboard
      io.emit('admin_notification', {
        type: 'VISITOR_INTERACTION',
        message: `New interaction from ${data.visitorId}`,
        timestamp: new Date()
      });
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });

  return io;
};
