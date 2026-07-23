import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { Server } from "socket.io";


// Create Express app and HTTP server
const app = express();
const server = http.createServer(app)

// Initialize socket.io server
export const io = new Server(server, {
    cors: {origin: "*"}
})

// Store online users
export const userSocketMap = {}; 
// { userId: [socketIds] }

// Socket.io connection handler
io.on("connection", (socket)=>{
    const userId = socket.handshake.query.userId;
    console.log("User Connected", userId);

    if(userId){
        if(!userSocketMap[userId]){
            userSocketMap[userId] = [];
        }
        userSocketMap[userId].push(socket.id);
    }

    // Emit online users to all connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", ()=>{
        console.log("User Disconnected", userId);

    if(userId && userSocketMap[userId]){
        userSocketMap[userId] = 
    userSocketMap[userId].filter(
        (id)=> id !== socket.id
      );
      if(userSocketMap[userId].length === 0)    
    {    
        delete userSocketMap[userId];
    };
}   
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
    
})


// Middleware setup
/*app.use(express.json({limit: "4mb"}));

app.use(cors({
    origin: "*",
    credentials: false
}));

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    next();
});*/

// Middleware setup

app.use(cors());

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if(req.method === "OPTIONS"){
        return res.status(200).json({});
    }
    next();
});

app.use(express.json({limit: "4mb"}));


// Routes setup
app.use("/api/status", (req, res)=> res.send("Server is live"));
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);

//Connect to MongoDB

await connectDB();


//if(process.env.NODE_ENV !== "production"){
//    const PORT = process.env.PORT || 5000;
//    server.listen(PORT, ()=> console.log("Server is running on PORT: " + PORT));
//}

const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log("Server is running on PORT: " + PORT));




// Export server for Vercel
export default server;









/*import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { Server } from "socket.io";


// Create Express app and HTTP server
const app = express();
const server = http.createServer(app)

// Initialize socket.io server
export const io = new Server(server, {
    cors: {
        origin: ["https://mern-chat-app-puce-beta.vercel.app", "http://localhost:5173", "http://localhost:3000"],
        credentials: true
    }
})

// Store online users
export const userSocketMap = {}; 
// { userId: [socketIds] }

// Socket.io connection handler
io.on("connection", (socket)=>{
    const userId = socket.handshake.query.userId;
    console.log("User Connected", userId);

    if(userId){
        if(!userSocketMap[userId]){
            userSocketMap[userId] = [];
        }
        userSocketMap[userId].push(socket.id);
    }

    // Emit online users to all connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", ()=>{
        console.log("User Disconnected", userId);

    if(userId && userSocketMap[userId]){
        userSocketMap[userId] = 
    userSocketMap[userId].filter(
        (id)=> id !== socket.id
      );
      if(userSocketMap[userId].length === 0)    
    {    
        delete userSocketMap[userId];
    };
}   
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
    
})


// Middleware setup
app.use(express.json({limit: "4mb"}));

app.use(cors({
    origin: "*",
    credentials: false
}));

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    next();
});

// Middleware setup

app.use(cors({
    origin: ["https://mern-chat-app-puce-beta.vercel.app", "http://localhost:5173", "http://localhost:3000"],
    credentials: true
}));

app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if(req.method === "OPTIONS"){
        return res.status(200).json({});
    }
    next();
});

app.use(express.json({limit: "4mb"}));


// Routes setup
app.use("/api/status", (req, res)=> res.send("Server is live"));
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);

//Connect to MongoDB

await connectDB();


//if(process.env.NODE_ENV !== "production"){
//    const PORT = process.env.PORT || 5000;
//    server.listen(PORT, ()=> console.log("Server is running on PORT: " + PORT));
//}

const PORT = process.env.PORT || 5000;
server.listen(PORT, "0.0.0.0", ()=> console.log("Server is running on PORT: " + PORT));




// Export server for Vercel
export default server;*/
