import http from "http";
import app from "./app.js";

import { initSocket } from "./config/socket.js";

const server = http.createServer(app);

initSocket(server);

server.listen(process.env.PORT || 5000, () => {

  console.log("Server running");

});