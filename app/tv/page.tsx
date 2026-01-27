"use client"

import { useEffect, useState } from "react"
import { createSession, onSessionUpdate, type GameSession } from "@/lib/game-store"
import { generateQRCode } from "@/lib/qr-code"
import Image from "next/image"

interface Answer {
  text: string
  points: number
  revealed: boolean
}

export default function TVScreen() {
  const [sessionId, setSessionId] = useState<string>("")
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("")
  const [session, setSession] = useState<GameSession | null>(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    // Check if session exists in localStorage
    const savedSessionId = localStorage.getItem("tv-session-id")
    if (savedSessionId) {
      // Rejoin existing session
      setSessionId(savedSessionId)
      generateQRForSession(savedSessionId)
    } else {
      // Create new session
      createSession((newSessionId) => {
        setSessionId(newSessionId)
        localStorage.setItem("tv-session-id", newSessionId)
        generateQRForSession(newSessionId)
        setConnected(true)
      })
    }
  }, [])

  // Listen for session updates via Socket.IO
  useEffect(() => {
    const unsubscribe = onSessionUpdate((updatedSession) => {
      setSession(updatedSession)
      setConnected(true)
    })

    return () => unsubscribe()
  }, [])

  const generateQRForSession = async (sessionId: string) => {
    const hostUrl = `${window.location.origin}/host?session=${sessionId}`
    const qrDataUrl = await generateQRCode(hostUrl)
    setQrCodeUrl(qrDataUrl)
  }

  const isRTL = session?.language === "ar"
  const currentQuestion = session?.currentQuestion
  const multiplier = session?.multiplier || 1

  return (
    <div className={`min-h-screen w-full bg-[#0a0e1a] flex items-center justify-center p-4 ${isRTL ? "rtl" : "ltr"}`}>
      {/* TV FRAME */}
      <div className="w-full max-w-[120rem] h-[67.5rem] bg-[#0f1421] rounded-2xl overflow-hidden border-4 border-[#1a2332] shadow-2xl flex flex-col">
        {/* TITLE */}
        <div className="py-4 px-6 border-b-4 border-[#10b981] flex items-center justify-between">
          <div className="flex-1 flex items-center justify-center gap-4">
            <span className="text-lg font-mono text-[#10b981]">d1.Dev</span>
            <h1 className="text-5xl font-black text-center text-white uppercase tracking-wider">
              Family Showdown
            </h1>
          </div>
          {multiplier > 1 && (
            <div className="bg-[#f59e0b] text-white px-6 py-2 rounded-lg border-4 border-[#d97706] animate-pulse">
              <span className="text-3xl font-black">{multiplier}x BONUS</span>
            </div>
          )}
        </div>

        {/* SESSION ID DISPLAY WITH QR CODE */}
        {!currentQuestion && sessionId && (
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-4">
                {session?.language === "ar" ? "معرف الجلسة" : "Session ID"}
              </p>
              <p className="text-8xl font-black text-[#10b981] tracking-widest">{sessionId}</p>
            </div>

            {qrCodeUrl && (
              <div className="bg-white p-6 rounded-2xl shadow-xl">
                <Image
                  src={qrCodeUrl || "/placeholder.svg"}
                  alt="QR Code"
                  width={300}
                  height={300}
                  className="rounded-lg"
                />
                <p className="text-center text-sm text-gray-600 mt-3">
                  {session?.language === "ar" ? "امسح للانضمام كمضيف" : "Scan to join as host"}
                </p>
              </div>
            )}

            <div className="text-center">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${connected ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                <div className={`w-3 h-3 rounded-full ${connected ? "bg-green-500" : "bg-yellow-500 animate-pulse"}`} />
                {connected 
                  ? (session?.language === "ar" ? "متصل" : "Connected")
                  : (session?.language === "ar" ? "جاري الاتصال..." : "Connecting...")
                }
              </div>
              <p className="text-2xl text-gray-400 mt-4">
                {session?.language === "ar" ? "في انتظار المضيف للانضمام..." : "Waiting for host to join..."}
              </p>
            </div>
          </div>
        )}

        {/* QUESTION SECTION */}
        {currentQuestion && (
          <>
            <div className="py-4 px-6 border-b border-[#2a3342]">
              <p className="text-3xl font-bold text-center text-white leading-tight">{currentQuestion.question}</p>
            </div>

            {/* BODY */}
            <div className="flex-1 flex gap-6 p-6 overflow-hidden">
              {/* ANSWERS */}
              <div className="flex-1 flex flex-col justify-center gap-3">
                {currentQuestion.answers.map((answer, index) => (
                  <AnswerCard key={index} index={index + 1} answer={answer} isRTL={isRTL} />
                ))}
              </div>

              {/* SIDE PANEL */}
              <div className="w-[17.5rem] flex flex-col gap-4">
                {/* TEAM A */}
                <div className="bg-[#10b981] rounded-xl p-4 text-center border-4 border-[#059669]">
                  <p className="text-xl font-black uppercase text-white truncate">{session?.teamAName}</p>
                  <p className="text-6xl font-black text-white tabular-nums">{session?.teamAScore}</p>
                </div>

                {/* TEAM B */}
                <div className="bg-[#f97316] rounded-xl p-4 text-center border-4 border-[#ea580c]">
                  <p className="text-xl font-black uppercase text-white truncate">{session?.teamBName}</p>
                  <p className="text-6xl font-black text-white tabular-nums">{session?.teamBScore}</p>
                </div>

                {/* STRIKES */}
                <div className="bg-[#1a2332] rounded-xl p-4 border-4 border-[#ef4444]">
                  <p className="text-lg font-black text-center text-[#ef4444] uppercase mb-3">
                    {session?.language === "ar" ? "الأخطاء" : "Strikes"}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-14 rounded-lg border-4 flex items-center justify-center text-3xl font-black ${
                          i <= (session?.strikes || 0)
                            ? "bg-[#ef4444] border-[#dc2626] text-white"
                            : "bg-[#0f1421] border-[#374151] text-[#6b7280]"
                        }`}
                      >
                        X
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function AnswerCard({ index, answer, isRTL }: { index: number; answer: Answer; isRTL: boolean }) {
  if (!answer || typeof answer.text !== "string") return null

  const textLength = answer.text.length
  const heightClass = textLength <= 12 ? "h-16" : textLength <= 24 ? "h-20" : "h-24"

  return (
    <div
      className={`bg-[#1a2332] rounded-xl border-4 px-4 flex items-center gap-4 ${heightClass} ${
        answer.revealed ? "border-[#10b981]" : "border-[#2a3342]"
      }`}
    >
      {/* INDEX */}
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-black border-4 flex-shrink-0 ${
          answer.revealed ? "bg-[#10b981] border-[#059669] text-white" : "bg-[#0f1421] border-[#374151] text-[#6b7280]"
        }`}
      >
        {index}
      </div>

      {/* TEXT */}
      <div className="flex-1 min-w-0">
        {answer.revealed && (
          <p className={`text-2xl font-black text-white ${isRTL ? "text-right" : "text-left"}`}>{answer.text}</p>
        )}
      </div>

      {/* POINTS */}
      <div
        className={`w-20 h-12 rounded-lg flex items-center justify-center border-4 text-3xl font-black flex-shrink-0 ${
          answer.revealed ? "bg-[#f59e0b] border-[#d97706] text-white" : "bg-[#0f1421] border-[#374151] text-[#6b7280]"
        }`}
      >
        {answer.revealed ? answer.points : "?"}
      </div>
    </div>
  )
}
