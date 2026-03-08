import { Server } from "socket.io";
import { supabase } from "./supabase.js";

import registerChatSocket from "../sockets/chat.socket.js";
import registerPresenceSocket from "../sockets/presence.socket.js";

let io;

export const initSocket = (server) => {

  io = new Server(server, {
    cors: {
      origin: "*"
    }
  });

  io.use(async (socket, next) => {

    try {

      const token = socket.handshake.auth?.token;

      if (!token) {
        return next(new Error("Authentication failed"));
      }

      const { data, error } = await supabase.auth.getUser(token);

      if (error || !data.user) {
        return next(new Error("Invalid token"));
      }

      socket.user = data.user;

      next();

    } catch (err) {

      next(err);

    }

  });

  io.on("connection", (socket) => {

    registerChatSocket(io, socket);
    registerPresenceSocket(io, socket);

  });

};

export const getIO = () => io;