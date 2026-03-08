import chatSocket from "./chat.socket.js";
import presenceSocket from "./presence.socket.js";

export default function initSockets(io) {

  io.on("connection", (socket) => {

    const userId = socket.user.id;

    /*
    USER PERSONAL ROOM
    */
    socket.join(`user:${userId}`);

    console.log("Socket connected:", socket.id);

    chatSocket(io, socket);
    presenceSocket(io, socket);

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });

  });

}