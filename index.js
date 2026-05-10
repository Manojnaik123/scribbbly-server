const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors');
const { generateRoomId } = require('./utils/helper-functions');

const app = express()

app.use(cors())

app.use(express.json())

const server = http.createServer(app)

const rooms = {}

app.post("/room", (req, res) => {

    // remove this 
    console.log(req.body);

    const roomId = generateRoomId()

    rooms[roomId] = {
        players: [],
        drawing: []
    }
    res.json({ roomId })

    // remove this 
    console.log(rooms);
})

app.get("/room/:roomId", (req, res) => {
    const { roomId } = req.params

    const roomExists = rooms[roomId]

    if (!roomExists) {
        return res.status(404).json({
            success: false,
            message: 'Room not found'
        })
    }

    res.json({
        success: true
    })
})

server.listen(3001, () => {
    console.log('Server running on port 3001')
})
