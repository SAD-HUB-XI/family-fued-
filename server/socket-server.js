// Socket.IO Server for Family Showdown
// Deploy this on your Node.js server

const { Server } = require("socket.io")
const http = require("http")
const { nanoid } = require("nanoid")

const PORT = process.env.PORT || 3001

const server = http.createServer()
const io = new Server(server, {
  cors: {
    origin: "*", // Update this to your frontend URL in production
    methods: ["GET", "POST"],
  },
})

// Store active game sessions
const sessions = new Map()

// Generate a 6-character session ID
function generateSessionId() {
  return nanoid(6).toUpperCase()
}

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`)

  // Create new session (TV screen)
  socket.on("create-session", (callback) => {
    const sessionId = generateSessionId()
    const session = {
      id: sessionId,
      tvSocketId: socket.id,
      hostSocketId: null,
      teamAName: "Team A",
      teamBName: "Team B",
      teamAScore: 0,
      teamBScore: 0,
      currentQuestion: null,
      questionIndex: -1,
      usedQuestions: [],
      strikes: 0,
      multiplier: 1,
      language: "en",
      createdAt: Date.now(),
    }
    sessions.set(sessionId, session)
    socket.join(sessionId)
    console.log(`Session created: ${sessionId}`)
    callback({ sessionId, session })
  })

  // Join existing session (Host panel)
  socket.on("join-session", (sessionId, callback) => {
    const session = sessions.get(sessionId.toUpperCase())
    if (session) {
      session.hostSocketId = socket.id
      socket.join(sessionId)
      console.log(`Host joined session: ${sessionId}`)
      callback({ success: true, session })
    } else {
      callback({ success: false, error: "Session not found" })
    }
  })

  // Get session data
  socket.on("get-session", (sessionId, callback) => {
    const session = sessions.get(sessionId.toUpperCase())
    callback(session || null)
  })

  // Update game config (team names, language)
  socket.on("update-config", ({ sessionId, teamAName, teamBName, language }) => {
    const session = sessions.get(sessionId)
    if (session) {
      session.teamAName = teamAName
      session.teamBName = teamBName
      session.language = language
      io.to(sessionId).emit("session-updated", session)
    }
  })

  // Load a question
  socket.on("load-question", ({ sessionId, question, questionIndex }) => {
    const session = sessions.get(sessionId)
    if (session) {
      session.currentQuestion = {
        ...question,
        answers: question.answers.map((a) => ({ ...a, revealed: false })),
      }
      session.questionIndex = questionIndex
      if (!session.usedQuestions.includes(questionIndex)) {
        session.usedQuestions.push(questionIndex)
      }
      session.strikes = 0
      io.to(sessionId).emit("session-updated", session)
    }
  })

  // Reveal an answer
  socket.on("reveal-answer", ({ sessionId, answerIndex }) => {
    const session = sessions.get(sessionId)
    if (session && session.currentQuestion) {
      session.currentQuestion.answers[answerIndex].revealed = true
      io.to(sessionId).emit("session-updated", session)
    }
  })

  // Add strike
  socket.on("add-strike", ({ sessionId }) => {
    const session = sessions.get(sessionId)
    if (session && session.strikes < 3) {
      session.strikes++
      io.to(sessionId).emit("session-updated", session)
      io.to(sessionId).emit("strike-added", session.strikes)
    }
  })

  // Update score
  socket.on("update-score", ({ sessionId, team, points }) => {
    const session = sessions.get(sessionId)
    if (session) {
      const actualPoints = points * session.multiplier
      if (team === "A") {
        session.teamAScore += actualPoints
      } else {
        session.teamBScore += actualPoints
      }
      io.to(sessionId).emit("session-updated", session)
    }
  })

  // Set multiplier
  socket.on("set-multiplier", ({ sessionId, multiplier }) => {
    const session = sessions.get(sessionId)
    if (session) {
      session.multiplier = multiplier
      io.to(sessionId).emit("session-updated", session)
    }
  })

  // Reset round
  socket.on("reset-round", ({ sessionId }) => {
    const session = sessions.get(sessionId)
    if (session) {
      session.currentQuestion = null
      session.strikes = 0
      session.multiplier = 1
      io.to(sessionId).emit("session-updated", session)
    }
  })

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`)
    // Clean up old sessions (older than 24 hours)
    const now = Date.now()
    for (const [id, session] of sessions) {
      if (now - session.createdAt > 24 * 60 * 60 * 1000) {
        sessions.delete(id)
      }
    }
  })
})

server.listen(PORT, () => {
  console.log(`Socket.IO server running on port ${PORT}`)
})
