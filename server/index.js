const { Server } = require("socket.io");

const io = new Server(4000, {
  cors: { origin: "*" },
});

console.log("✅ Socket server running on http://localhost:4000");

let users = {}; // socketId → user

io.on("connection", (socket) => {
  console.log("🔥 User connected:", socket.id);

  // assign user
  users[socket.id] = {
    id: socket.id,
    name: `User-${socket.id.slice(0, 4)}`,
  };

  // broadcast updated users
  io.emit("presence-update", Object.values(users));

  socket.on("update-dashboard", (data) => {
    socket.broadcast.emit("dashboard-updated", data);
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
    delete users[socket.id];

    io.emit("presence-update", Object.values(users));
  });
});