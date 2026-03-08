import { getIO } from "../config/socket.js";

export default function registerChatSocket(io, socket) {

  socket.on("join_repo", (repoId) => {

    const room = `repo:${repoId}`;

    socket.join(room);

  });


  socket.on("leave_repo", (repoId) => {

    const room = `repo:${repoId}`;

    socket.leave(room);

  });


  socket.on("send_message", (data) => {

    const { repoId, message } = data;

    const room = `repo:${repoId}`;

    io.to(room).emit("new_message", {
      ...message,
      sender: socket.user.id
    });

  });

}