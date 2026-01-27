"use client"

import { getSocket } from "./socket"

interface Answer {
  text: string
  points: number
  revealed: boolean
}

interface Question {
  category: string
  question: string
  answers: Answer[]
}

export interface GameSession {
  id: string
  teamAName: string
  teamBName: string
  teamAScore: number
  teamBScore: number
  strikes: number
  language: "en" | "ar"
  currentQuestion: Question | null
  questionIndex: number
  usedQuestions: number[]
  multiplier: number
}

// Create a new game session (TV screen calls this)
export function createSession(callback: (sessionId: string) => void) {
  const socket = getSocket()
  socket.emit("create-session", (response: { sessionId: string }) => {
    callback(response.sessionId)
  })
}

// Join an existing session (Host calls this)
export function joinSession(
  sessionId: string,
  callback: (success: boolean, session?: GameSession) => void
) {
  const socket = getSocket()
  socket.emit("join-session", sessionId, (response: { success: boolean; session?: GameSession }) => {
    callback(response.success, response.session)
  })
}

// Subscribe to session updates
export function onSessionUpdate(callback: (session: GameSession) => void): () => void {
  const socket = getSocket()
  socket.on("session-update", callback)
  return () => {
    socket.off("session-update", callback)
  }
}

// Update team config
export function setConfig(
  sessionId: string,
  teamAName: string,
  teamBName: string,
  language: "en" | "ar"
) {
  const socket = getSocket()
  socket.emit("set-config", { sessionId, teamAName, teamBName, language })
}

// Load a question
export function loadQuestion(
  sessionId: string,
  question: Question,
  questionIndex: number
) {
  const socket = getSocket()
  socket.emit("load-question", { sessionId, question, questionIndex })
}

// Reveal an answer
export function revealAnswer(sessionId: string, answerIndex: number) {
  const socket = getSocket()
  socket.emit("reveal-answer", { sessionId, answerIndex })
}

// Add a strike
export function addStrike(sessionId: string) {
  const socket = getSocket()
  socket.emit("add-strike", { sessionId })
}

// Update score
export function updateScore(sessionId: string, team: "A" | "B", points: number) {
  const socket = getSocket()
  socket.emit("update-score", { sessionId, team, points })
}

// Set multiplier
export function setMultiplier(sessionId: string, multiplier: number) {
  const socket = getSocket()
  socket.emit("set-multiplier", { sessionId, multiplier })
}

// Reset round
export function resetRound(sessionId: string) {
  const socket = getSocket()
  socket.emit("reset-round", { sessionId })
}
