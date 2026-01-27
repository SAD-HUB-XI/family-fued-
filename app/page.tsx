"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tv, Smartphone } from "lucide-react"

const translations = {
  en: {
    presents: "d1.Dev presents",
    title: "Family Showdown",
    subtitle: "Real-Time Multiplayer Game System",
    tvDisplay: "TV Display",
    tvDesc: "Main game screen for audience viewing",
    tvFeatures: [
      "Creates game session automatically",
      "Displays QR code for host joining",
      "Shows questions, answers, and scores",
      "Supports English and Arabic (RTL)",
    ],
    openTv: "Open TV Screen",
    hostPanel: "Host Panel",
    hostDesc: "Mobile control interface for game host",
    hostFeatures: [
      "Join session with ID or QR code",
      "Control game flow and questions",
      "Manage scores, strikes, and bonuses",
      "Mobile-first responsive design",
    ],
    openHost: "Open Host Panel",
    gameFeatures: "Game Features",
    realTimeSync: "Real-Time Sync",
    realTimeSyncDesc: "Server-powered synchronization between TV and host",
    multiLang: "Multi-Language",
    multiLangDesc: "Full support for English and Arabic with RTL layout",
    multipliers: "Score Multipliers",
    multipliersDesc: "Challenge mode with 2x and 3x bonus points",
    howToPlay: "How to Play",
    step1: "1. Open TV Screen on your main display",
    step2: "2. Scan the QR code or enter Session ID on Host Panel",
    step3: "3. Configure teams and language, then start playing!",
    switchLang: "Switch to Arabic",
  },
  ar: {
    presents: "d1.Dev يقدم",
    title: "تحدي العائلة",
    subtitle: "نظام لعبة جماعية في الوقت الحقيقي",
    tvDisplay: "شاشة التلفزيون",
    tvDesc: "شاشة اللعبة الرئيسية للجمهور",
    tvFeatures: [
      "إنشاء جلسة اللعبة تلقائياً",
      "عرض رمز QR للمضيف للانضمام",
      "عرض الأسئلة والإجابات والنتائج",
      "دعم الإنجليزية والعربية",
    ],
    openTv: "فتح شاشة التلفزيون",
    hostPanel: "لوحة التحكم",
    hostDesc: "واجهة التحكم المحمولة للمضيف",
    hostFeatures: [
      "انضم بالرمز أو مسح QR",
      "التحكم في سير اللعبة والأسئلة",
      "إدارة النتائج والأخطاء والمكافآت",
      "تصميم متجاوب للجوال أولاً",
    ],
    openHost: "فتح لوحة التحكم",
    gameFeatures: "مميزات اللعبة",
    realTimeSync: "مزامنة فورية",
    realTimeSyncDesc: "مزامنة مدعومة من الخادم بين التلفزيون والمضيف",
    multiLang: "متعدد اللغات",
    multiLangDesc: "دعم كامل للإنجليزية والعربية مع تخطيط RTL",
    multipliers: "مضاعفات النقاط",
    multipliersDesc: "وضع التحدي مع نقاط مكافأة 2x و 3x",
    howToPlay: "كيفية اللعب",
    step1: "1. افتح شاشة التلفزيون على شاشتك الرئيسية",
    step2: "2. امسح رمز QR أو أدخل رمز الجلسة في لوحة التحكم",
    step3: "3. قم بتكوين الفرق واللغة، ثم ابدأ اللعب!",
    switchLang: "Switch to English",
  },
}

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "ar">("en")
  const t = translations[lang]

  return (
    <div className={`min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#1a2332] to-[#0a0e1a] flex items-center justify-center p-4 ${lang === "ar" ? "rtl" : "ltr"}`}>
      <div className="max-w-4xl w-full space-y-8">
        {/* Language Switch */}
        <div className="flex justify-end">
          <div className="relative group">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="h-9 px-4 text-sm font-medium transition-all hover:bg-[#10b981] hover:text-white hover:border-[#10b981] bg-transparent border-gray-600 text-gray-300"
            >
              {lang === "ar" ? "EN" : "عربي"}
            </Button>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {t.switchLang}
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-sm sm:text-base text-[#10b981] font-mono tracking-widest">{t.presents}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-wider">{t.title}</h1>
          <p className="text-lg sm:text-xl text-gray-400">{t.subtitle}</p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* TV Screen Card */}
          <Card className="bg-[#0f1421] border-[#1a2332]">
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-[#10b981] rounded-2xl flex items-center justify-center">
                <Tv className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-white">{t.tvDisplay}</CardTitle>
                <CardDescription className="text-gray-400">{t.tvDesc}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                {t.tvFeatures.map((feature, i) => (
                  <li key={i}>• {feature}</li>
                ))}
              </ul>
              <Link href="/tv">
                <Button className="w-full bg-[#10b981] hover:bg-[#059669] text-white" size="lg">
                  {t.openTv}
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Host Panel Card */}
          <Card className="bg-[#0f1421] border-[#1a2332]">
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-[#f97316] rounded-2xl flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-white">{t.hostPanel}</CardTitle>
                <CardDescription className="text-gray-400">{t.hostDesc}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                {t.hostFeatures.map((feature, i) => (
                  <li key={i}>• {feature}</li>
                ))}
              </ul>
              <Link href="/host">
                <Button className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white" size="lg">
                  {t.openHost}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <Card className="bg-[#0f1421] border-[#1a2332]">
          <CardHeader>
            <CardTitle className="text-white">{t.gameFeatures}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="font-bold text-white mb-2">{t.realTimeSync}</h3>
                <p className="text-gray-400">{t.realTimeSyncDesc}</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">{t.multiLang}</h3>
                <p className="text-gray-400">{t.multiLangDesc}</p>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">{t.multipliers}</h3>
                <p className="text-gray-400">{t.multipliersDesc}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Instructions */}
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-500">{t.howToPlay}</p>
          <ol className="text-sm text-gray-400 space-y-1">
            <li>{t.step1}</li>
            <li>{t.step2}</li>
            <li>{t.step3}</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
