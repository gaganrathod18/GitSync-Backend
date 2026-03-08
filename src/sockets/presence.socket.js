export default function registerPresenceSocket(io, socket) {

  socket.on("join_repo", (repoId) => {

    const room = `repo:${repoId}`;

    socket.to(room).emit("user_joined", {
      userId: socket.user.id
    });

  });

  socket.on("disconnect", () => {

    io.emit("user_offline", {
      userId: socket.user.id
    });

  });

}