const express = require("express");
const http = require("http");
const app = express();
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// Set up EJS
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// Static files
app.use(express.static("public"));

// Route
app.get("/", (req, res) => {
    res.render("home");
});

// Socket.IO
io.on("connection", (socket) => {
    console.log("New user connected:", socket.id);

    socket.on("chatMessage", msg => {
        console.log(`Message from ${socket.id}:`, msg);
        // Broadcast message to all clients with sender's id
        io.emit("chatMessage", { msg, id: socket.id });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start server
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
