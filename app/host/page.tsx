"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import {
  joinSession,
  setConfig,
  loadQuestion,
  revealAnswer,
  addStrike,
  updateScore,
  setMultiplier,
  resetRound,
  onSessionUpdate,
  type GameSession,
} from "@/lib/game-store"

interface Answer {
  text: string
  points: number
  revealed?: boolean
}

interface Question {
  category: string
  question: string
  answers: Answer[]
}

const questionsEN: Question[] = [
  {
    category: "Daily Habits",
    question: "What do you do when you wake up?",
    answers: [
      { text: "Brush teeth", points: 35 },
      { text: "Check phone", points: 30 },
      { text: "Stretch", points: 15 },
      { text: "Drink water", points: 12 },
      { text: "Go back to sleep", points: 8 },
    ],
  },
  {
    category: "Food & Dining",
    question: "What is the most popular pizza topping?",
    answers: [
      { text: "Pepperoni", points: 40 },
      { text: "Mushrooms", points: 25 },
      { text: "Extra cheese", points: 18 },
      { text: "Sausage", points: 10 },
      { text: "Onions", points: 7 },
    ],
  },
  {
    category: "Entertainment",
    question: "Name something people do at a movie theater",
    answers: [
      { text: "Watch movie", points: 45 },
      { text: "Eat popcorn", points: 30 },
      { text: "Talk", points: 12 },
      { text: "Use phone", points: 8 },
      { text: "Fall asleep", points: 5 },
    ],
  },
  {
    category: "Transportation",
    question: "How do most people get to work?",
    answers: [
      { text: "Drive car", points: 50 },
      { text: "Public transit", points: 25 },
      { text: "Walk", points: 15 },
      { text: "Bike", points: 7 },
      { text: "Work from home", points: 3 },
    ],
  },
  {
    category: "Household",
    question: "What is the most common household chore?",
    answers: [
      { text: "Washing dishes", points: 38 },
      { text: "Laundry", points: 28 },
      { text: "Vacuuming", points: 18 },
      { text: "Taking out trash", points: 10 },
      { text: "Dusting", points: 6 },
    ],
  },
  {
    category: "Shopping",
    question: "What do people forget to buy at the grocery store?",
    answers: [
      { text: "Milk", points: 35 },
      { text: "Eggs", points: 28 },
      { text: "Bread", points: 20 },
      { text: "Butter", points: 11 },
      { text: "Coffee", points: 6 },
    ],
  },
  {
    category: "Relationships",
    question: "What is a common excuse for being late?",
    answers: [
      { text: "Traffic", points: 42 },
      { text: "Overslept", points: 30 },
      { text: "Lost track of time", points: 15 },
      { text: "Car trouble", points: 8 },
      { text: "Bad weather", points: 5 },
    ],
  },
  {
    category: "Sports & Fitness",
    question: "What exercise do people do most?",
    answers: [
      { text: "Walking", points: 40 },
      { text: "Running", points: 28 },
      { text: "Yoga", points: 17 },
      { text: "Swimming", points: 10 },
      { text: "Cycling", points: 5 },
    ],
  },
]

const questionsAR: Question[] = [
  {
    category: "العادات اليومية",
    question: "ماذا تفعل عندما تستيقظ؟",
    answers: [
      { text: "تفريش الأسنان", points: 35 },
      { text: "تفقد الهاتف", points: 30 },
      { text: "التمدد", points: 15 },
      { text: "شرب الماء", points: 12 },
      { text: "العودة للنوم", points: 8 },
    ],
  },
  {
    category: "الطعام والمأكولات",
    question: "ما هي أكثر إضافة شائعة للبيتزا؟",
    answers: [
      { text: "البيبروني", points: 40 },
      { text: "الفطر", points: 25 },
      { text: "الجبنة الإضافية", points: 18 },
      { text: "السجق", points: 10 },
      { text: "البصل", points: 7 },
    ],
  },
  {
    category: "الترفيه",
    question: "اذكر شيئاً يفعله الناس في السينما",
    answers: [
      { text: "مشاهدة الفيلم", points: 45 },
      { text: "أكل الفشار", points: 30 },
      { text: "التحدث", points: 12 },
      { text: "استخدام الهاتف", points: 8 },
      { text: "النوم", points: 5 },
    ],
  },
  {
    category: "المواصلات",
    question: "كيف يذهب معظم الناس إلى العمل؟",
    answers: [
      { text: "قيادة السيارة", points: 50 },
      { text: "المواصلات العامة", points: 25 },
      { text: "المشي", points: 15 },
      { text: "الدراجة", points: 7 },
      { text: "العمل من المنزل", points: 3 },
    ],
  },
  {
    category: "المنزل",
    question: "ما هي أكثر أعمال المنزل شيوعاً؟",
    answers: [
      { text: "غسل الأطباق", points: 38 },
      { text: "الغسيل", points: 28 },
      { text: "التنظيف بالمكنسة", points: 18 },
      { text: "إخراج القمامة", points: 10 },
      { text: "إزالة الغبار", points: 6 },
    ],
  },
  {
    category: "التسوق",
    question: "ما الذي ينساه الناس عند التسوق؟",
    answers: [
      { text: "الحليب", points: 35 },
      { text: "البيض", points: 28 },
      { text: "الخبز", points: 20 },
      { text: "الزبدة", points: 11 },
      { text: "القهوة", points: 6 },
    ],
  },
  {
    category: "العلاقات",
    question: "ما هو العذر الشائع للتأخر؟",
    answers: [
      { text: "الزحام المروري", points: 42 },
      { text: "النوم الزائد", points: 30 },
      { text: "نسيان الوقت", points: 15 },
      { text: "عطل السيارة", points: 8 },
      { text: "الطقس السيء", points: 5 },
    ],
  },
  {
    category: "الرياضة واللياقة",
    question: "ما هي التمارين الأكثر شيوعاً؟",
    answers: [
      { text: "المشي", points: 40 },
      { text: "الجري", points: 28 },
      { text: "اليوغا", points: 17 },
      { text: "السباحة", points: 10 },
      { text: "ركوب الدراجة", points: 5 },
    ],
  },
]
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

function getQuestions(language: "en" | "ar"): Question[] {
  return language === "ar" ? questionsAR : questionsEN
}

export default function HostPanel() {
  const [sessionId, setSessionId] = useState("")
  const [joined, setJoined] = useState(false)
  const searchParams = useSearchParams()

  // Local state for forms
  const [teamAName, setTeamAName] = useState("Team A")
  const [teamBName, setTeamBName] = useState("Team B")
  const [language, setLanguage] = useState<"en" | "ar">("en")

  // Game state from server
  const [session, setSession] = useState<GameSession | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])

  useEffect(() => {
    const sessionFromUrl = searchParams.get("session")
    if (sessionFromUrl) {
      setSessionId(sessionFromUrl.toUpperCase())
    }
  }, [searchParams])

  useEffect(() => {
    if (joined && sessionId) {
      // Listen for session updates via Socket.IO
      const unsubscribe = onSessionUpdate((updatedSession) => {
        setSession(updatedSession)
      })

      return () => unsubscribe()
    }
  }, [joined, sessionId])

  const handleJoinSession = () => {
    if (!sessionId.trim()) {
      toast.error("Please enter a session ID")
      return
    }

    joinSession(sessionId.toUpperCase(), (success, sessionData) => {
      if (success && sessionData) {
        setSession(sessionData)
        setJoined(true)
        setTeamAName(sessionData.teamAName)
        setTeamBName(sessionData.teamBName)
        setLanguage(sessionData.language)
        const qs = getQuestions(sessionData.language)
        setQuestions(qs)
        toast.success("Joined session successfully!")
      } else {
        toast.error("Session not found")
      }
    })
  }

  const handleSetConfig = () => {
    setConfig(sessionId, teamAName, teamBName, language)
    const qs = getQuestions(language)
    setQuestions(qs)
    toast.success("Configuration updated!")
  }

  const handleLoadQuestion = (question: Question, index: number) => {
    loadQuestion(sessionId, question, index)
    toast.success("Question loaded!")
  }

  const handleRevealAnswer = (answerIndex: number) => {
    revealAnswer(sessionId, answerIndex)
  }

  const handleAddStrike = () => {
    addStrike(sessionId)
  }

  const handleUpdateScore = (team: "A" | "B", points: number) => {
    updateScore(sessionId, team, points)
  }

  const handleSetMultiplier = (mult: number) => {
    setMultiplier(sessionId, mult)
  }

  const handleResetRound = () => {
    resetRound(sessionId)
    toast.success("Round reset!")
  }

  // Pre-join language state for the join screen
  const [preJoinLang, setPreJoinLang] = useState<"en" | "ar">("en")
  const t = {
    en: {
      hostPanel: "d1.Dev Host Panel",
      enterSession: "Enter the session ID shown on the TV screen",
      sessionId: "Session ID",
      joinSession: "Join Session",
      switchLang: "التبديل إلى العربية",
    },
    ar: {
      hostPanel: "d1.Dev لوحة التحكم",
      enterSession: "أدخل رمز الجلسة الظاهر على شاشة التلفزيون",
      sessionId: "رمز الجلسة",
      joinSession: "انضم للجلسة",
      switchLang: "Switch to English",
    },
  }

  if (!joined) {
    return (
      <div className={`min-h-screen min-h-[100dvh] bg-gradient-to-br from-[#0a0e1a] to-[#1a2332] flex items-center justify-center p-3 sm:p-4 ${preJoinLang === "ar" ? "rtl" : "ltr"}`}>
        <Card className="w-full max-w-md">
          <CardHeader className="px-4 py-4 sm:px-6 sm:py-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <CardTitle className="text-xl sm:text-2xl">{t[preJoinLang].hostPanel}</CardTitle>
              <div className="relative group shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPreJoinLang(preJoinLang === "en" ? "ar" : "en")}
                  className="h-8 sm:h-9 px-2 sm:px-3 text-xs sm:text-sm font-medium transition-all hover:bg-[#10b981] hover:text-white hover:border-[#10b981]"
                >
                  {preJoinLang === "ar" ? "EN" : "عربي"}
                </Button>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {t[preJoinLang].switchLang}
                </div>
              </div>
            </div>
            <CardDescription className="text-sm">{t[preJoinLang].enterSession}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
            <div className="space-y-2">
              <Label htmlFor="sessionId" className="text-sm">{t[preJoinLang].sessionId}</Label>
              <Input
                id="sessionId"
                placeholder="ABC123"
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value.toUpperCase())}
                className="text-xl sm:text-2xl font-mono text-center tracking-widest h-14 sm:h-16"
                maxLength={6}
              />
            </div>
            <Button onClick={() => {
              setLanguage(preJoinLang)
              setQuestions(getQuestions(preJoinLang))
              handleJoinSession()
            }} className="w-full h-12 sm:h-14 text-base" size="lg">
              {t[preJoinLang].joinSession}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const isRTL = session?.language === "ar"
  const currentQuestion = session?.currentQuestion

  return (
    <div className={`min-h-screen min-h-[100dvh] bg-gradient-to-br from-[#0a0e1a] to-[#1a2332] p-2 sm:p-3 md:p-4 ${isRTL ? "rtl" : "ltr"}`}>
      <div className="max-w-4xl mx-auto space-y-2 sm:space-y-3 md:space-y-4">
        {/* Header */}
        <Card>
          <CardHeader className="px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <CardTitle className="text-base sm:text-lg md:text-xl truncate">
                  {language === "ar" ? "d1.Dev لوحة التحكم" : "d1.Dev Host"}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm font-mono">
                  {language === "ar" ? `الجلسة: ${sessionId}` : `Session: ${sessionId}`}
                </CardDescription>
              </div>
              <div className="relative group shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const newLang = language === "en" ? "ar" : "en"
                    setLanguage(newLang)
                    setQuestions(getQuestions(newLang))
                  }}
                  className="h-9 sm:h-10 px-3 sm:px-4 text-sm sm:text-base font-medium transition-all hover:bg-[#10b981] hover:text-white hover:border-[#10b981]"
                >
                  {language === "ar" ? "EN" : "عربي"}
                </Button>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Tabs defaultValue="config" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-10 sm:h-11 md:h-12">
            <TabsTrigger value="config" className="text-xs sm:text-sm md:text-base px-1 sm:px-2">{language === "ar" ? "الإعدادات" : "Config"}</TabsTrigger>
            <TabsTrigger value="questions" className="text-xs sm:text-sm md:text-base px-1 sm:px-2">{language === "ar" ? "الأسئلة" : "Questions"}</TabsTrigger>
            <TabsTrigger value="controls" className="text-xs sm:text-sm md:text-base px-1 sm:px-2">{language === "ar" ? "التحكم" : "Controls"}</TabsTrigger>
          </TabsList>

          {/* CONFIG TAB */}
          <TabsContent value="config" className="space-y-2 sm:space-y-3 md:space-y-4 mt-2 sm:mt-3">
            <Card>
              <CardHeader className="px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
                <CardTitle className="text-base sm:text-lg">{language === "ar" ? "إعدادات اللعبة" : "Game Settings"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4 px-3 pb-3 sm:px-4 sm:pb-4 md:px-6 md:pb-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="teamA" className="text-xs sm:text-sm">{language === "ar" ? "اسم الفريق أ" : "Team A Name"}</Label>
                  <Input id="teamA" value={teamAName} onChange={(e) => setTeamAName(e.target.value)} className="h-10 sm:h-11 text-sm sm:text-base" />
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="teamB" className="text-xs sm:text-sm">{language === "ar" ? "اسم الفريق ب" : "Team B Name"}</Label>
                  <Input id="teamB" value={teamBName} onChange={(e) => setTeamBName(e.target.value)} className="h-10 sm:h-11 text-sm sm:text-base" />
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <Label className="text-xs sm:text-sm">{language === "ar" ? "اللغة" : "Language"}</Label>
                  <div className="flex gap-2">
                    <Button
                      variant={language === "en" ? "default" : "outline"}
                      onClick={() => setLanguage("en")}
                      className="flex-1 h-10 sm:h-11 text-sm sm:text-base"
                    >
                      English
                    </Button>
                    <Button
                      variant={language === "ar" ? "default" : "outline"}
                      onClick={() => setLanguage("ar")}
                      className="flex-1 h-10 sm:h-11 text-sm sm:text-base"
                    >
                      عربي
                    </Button>
                  </div>
                </div>
                <Button onClick={handleSetConfig} className="w-full h-11 sm:h-12 text-sm sm:text-base" size="lg">
                  {language === "ar" ? "تطبيق الإعدادات" : "Apply Settings"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
                <CardTitle className="text-base sm:text-lg">{language === "ar" ? "النتيجة الحالية" : "Current Scores"}</CardTitle>
              </CardHeader>
              <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4 md:px-6 md:pb-6">
                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                  <div className="bg-[#10b981] rounded-lg p-2 sm:p-3 md:p-4 text-center">
                    <p className="text-xs sm:text-sm font-semibold text-white/80 truncate">{session?.teamAName}</p>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-black text-white">{session?.teamAScore}</p>
                  </div>
                  <div className="bg-[#f97316] rounded-lg p-2 sm:p-3 md:p-4 text-center">
                    <p className="text-xs sm:text-sm font-semibold text-white/80 truncate">{session?.teamBName}</p>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-black text-white">{session?.teamBScore}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* QUESTIONS TAB */}
          <TabsContent value="questions" className="space-y-2 sm:space-y-3 md:space-y-4 mt-2 sm:mt-3">
            <Card>
              <CardHeader className="px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
                <CardTitle className="text-base sm:text-lg">{language === "ar" ? "اختر سؤال" : "Select a Question"}</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  {language === "ar"
                    ? `تم استخدام ${session?.usedQuestions.length || 0} من ${questions.length}`
                    : `${session?.usedQuestions.length || 0} of ${questions.length} used`}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-1.5 sm:space-y-2 px-3 pb-3 sm:px-4 sm:pb-4 md:px-6 md:pb-6 max-h-[50vh] overflow-y-auto">
                {questions.map((question, index) => (
                  <Button
                    key={index}
                    variant={
                      session?.questionIndex === index
                        ? "default"
                        : session?.usedQuestions.includes(index)
                          ? "secondary"
                          : "outline"
                    }
                    className="w-full justify-start text-left h-auto py-2 sm:py-3 px-2 sm:px-3"
                    onClick={() => handleLoadQuestion(question, index)}
                    disabled={session?.questionIndex === index}
                  >
                    <div className="space-y-0.5 sm:space-y-1 min-w-0">
                      <div className="font-bold text-xs sm:text-sm truncate">{question.category}</div>
                      <div className="text-xs sm:text-sm opacity-90 line-clamp-2">{question.question}</div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* CONTROLS TAB */}
          <TabsContent value="controls" className="space-y-2 sm:space-y-3 md:space-y-4 mt-2 sm:mt-3">
            {currentQuestion ? (
              <>
                <Card>
                  <CardHeader className="px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
                    <CardTitle className="text-sm sm:text-base md:text-lg leading-tight">{currentQuestion.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1.5 sm:space-y-2 px-3 pb-3 sm:px-4 sm:pb-4 md:px-6 md:pb-6 max-h-[40vh] overflow-y-auto">
                    {currentQuestion.answers.map((answer, index) => (
                      <div
                        key={index}
                        className={`flex flex-col gap-1.5 sm:gap-2 p-2 sm:p-3 rounded-lg border-2 ${
                          answer.revealed ? "border-[#10b981] bg-[#10b981]/10" : "border-gray-300"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Button
                            variant={answer.revealed ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleRevealAnswer(index)}
                            disabled={answer.revealed}
                            className="shrink-0 h-8 w-8 sm:h-9 sm:w-9 p-0 text-xs sm:text-sm"
                          >
                            {index + 1}
                          </Button>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-xs sm:text-sm truncate">{answer.text}</p>
                            <p className="text-xs text-muted-foreground">{answer.points} pts</p>
                          </div>
                        </div>
                        {answer.revealed && (
                          <div className="flex gap-1.5 sm:gap-2">
                            <Button size="sm" variant="default" onClick={() => handleUpdateScore("A", answer.points)} className="flex-1 h-8 sm:h-9 text-xs sm:text-sm px-1 sm:px-2">
                              +{session?.teamAName?.slice(0, 6)}
                            </Button>
                            <Button size="sm" variant="default" onClick={() => handleUpdateScore("B", answer.points)} className="flex-1 h-8 sm:h-9 text-xs sm:text-sm px-1 sm:px-2 bg-[#f97316] hover:bg-[#ea580c]">
                              +{session?.teamBName?.slice(0, 6)}
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4">
                    <CardTitle className="text-base sm:text-lg">{language === "ar" ? "أدوات التحكم" : "Game Controls"}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 sm:space-y-4 px-3 pb-3 sm:px-4 sm:pb-4 md:px-6 md:pb-6">
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm">{language === "ar" ? "المضاعف" : "Multiplier"}</Label>
                      <div className="flex gap-1.5 sm:gap-2">
                        <Button
                          variant={session?.multiplier === 1 ? "default" : "outline"}
                          onClick={() => handleSetMultiplier(1)}
                          className="flex-1 h-10 sm:h-11 text-sm sm:text-base"
                        >
                          1x
                        </Button>
                        <Button
                          variant={session?.multiplier === 2 ? "default" : "outline"}
                          onClick={() => handleSetMultiplier(2)}
                          className="flex-1 h-10 sm:h-11 text-sm sm:text-base"
                        >
                          2x
                        </Button>
                        <Button
                          variant={session?.multiplier === 3 ? "default" : "outline"}
                          onClick={() => handleSetMultiplier(3)}
                          className="flex-1 h-10 sm:h-11 text-sm sm:text-base"
                        >
                          3x
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm">
                        {language === "ar" ? "الأخطاء" : "Strikes"}: {session?.strikes}/3
                      </Label>
                      <Button variant="destructive" onClick={handleAddStrike} className="w-full h-11 sm:h-12 text-sm sm:text-base" size="lg">
                        {language === "ar" ? "إضافة خطأ" : "Add Strike"}
                      </Button>
                    </div>

                    <Button variant="outline" onClick={handleResetRound} className="w-full h-10 sm:h-11 text-sm sm:text-base bg-transparent">
                      {language === "ar" ? "إعادة تعيين الجولة" : "Reset Round"}
                    </Button>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="py-8 sm:py-12 text-center px-3 sm:px-6">
                  <p className="text-muted-foreground text-sm sm:text-base">
                    {language === "ar"
                      ? "لم يتم تحميل سؤال. اذهب إلى علامة الأسئلة."
                      : "No question loaded. Go to Questions tab."}
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
