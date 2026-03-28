import { io } from "socket.io-client";

let socket: any;

export const initSocket = () => {
  if (!socket) {
    socket = io("http://localhost:4000");

    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);
    });
  }

  return socket;
};

export const getSocket = () => socket;