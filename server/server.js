const express = require('express');
const app = express();
const path = require('path');
const socket = require('socket.io');
const http = require('http');
const server = http.createServer(app)
 const io = socket(server);
 app.use(express.json())
  app.use(express.static(path.join(__dirname, '../public')));
 server.listen(3000,()=>{
     console.log('app is started in port 3000 ');
 });


 io.on('connection',(socket)=>{
 socket.on('chat',(d)=>{
        io.sockets.emit('chat',d)
 });
 //change
  socket.on('change',(d)=>{
      socket.broadcast.emit('change',d)
  });

 
 });

