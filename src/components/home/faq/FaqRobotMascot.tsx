import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import type { Locale } from '~/i18n/types'
import { speakFaq } from '~/lib/speakFaq'
import { FaqVoiceWave } from './FaqVoiceWave'
import { MyITSoftRobotCharacter } from './MyITSoftRobotCharacter'

interface FaqRobotMascotProps {
  question: string
  answer: string
  accent: string
  locale: Locale
  /** Increments on explicit user click so speech starts cleanly inside a user gesture. */
  interactionCount: number
}

const SPEECH_LANG: Record<Locale, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  hy: 'hy-AM',
}

/** Plays a soft, pleasant futuristic AI chirp via Web Audio API when no OS TTS voice exists (e.g. Armenian). */
function playSoftRobotChirp() {
  if (typeof window === 'undefined') return
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime
    const notes = [520, 680, 840]
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + idx * 0.065)
      gain.gain.setValueAtTime(0.001, now + idx * 0.065)
      gain.gain.exponentialRampToValueAtTime(0.05, now + idx * 0.065 + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.085)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.065)
      osc.stop(now + idx * 0.065 + 0.09)
    })
    window.setTimeout(() => {
      void ctx.close().catch(() => {})
    }, 450)
  } catch {
    // Ignore audio context errors
  }
}

/**
 * Interactive MyITSoft AI Robot Mascot that reacts, animates its mouth/antenna,
 * types out the answer, and automatically speaks aloud when a user clicks an FAQ item.
 */
export const FaqRobotMascot = memo(function FaqRobotMascot({
  question,
  answer,
  accent,
  locale,
  interactionCount,
}: FaqRobotMascotProps) {
  const [displayed, setDisplayed] = useState(answer)
  const [isTyping, setIsTyping] = useState(false)
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [mouthFrame, setMouthFrame] = useState(0)
  const timerRef = useRef<number | null>(null)
  const speakTimeoutRef = useRef<number | null>(null)
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const reqIdRef = useRef(0)

  const stopSpeech = useCallback(() => {
    reqIdRef.current += 1
    if (speakTimeoutRef.current) {
      window.clearTimeout(speakTimeoutRef.current)
      speakTimeoutRef.current = null
    }
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    utterRef.current = null
    setIsSpeakingAudio(false)
  }, [])

  const playServerTts = useCallback(
    async (text: string, reqId: number) => {
      try {
        const res = await speakFaq({ data: { text, locale } })
        if (reqId !== reqIdRef.current) return
        if (!res?.audioDataUrl) {
          playSoftRobotChirp()
          return
        }
        const audio = new Audio(res.audioDataUrl)
        audioRef.current = audio
        audio.onplay = () => {
          if (reqId === reqIdRef.current) setIsSpeakingAudio(true)
        }
        audio.onended = () => {
          if (reqId === reqIdRef.current) {
            setIsSpeakingAudio(false)
            audioRef.current = null
          }
        }
        audio.onerror = () => {
          if (reqId === reqIdRef.current) {
            setIsSpeakingAudio(false)
            audioRef.current = null
          }
        }
        await audio.play()
      } catch {
        if (reqId === reqIdRef.current) {
          setIsSpeakingAudio(false)
          playSoftRobotChirp()
        }
      }
    },
    [locale],
  )

  const speakText = useCallback(
    (text: string) => {
      const reqId = reqIdRef.current + 1
      reqIdRef.current = reqId

      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }

      // Armenian rarely has an OS browser voice — use server TTS directly for clear Armenian speech
      if (locale === 'hy') {
        void playServerTts(text, reqId)
        return
      }

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        void playServerTts(text, reqId)
        return
      }

      const synth = window.speechSynthesis
      synth.cancel()
      synth.resume()

      const targetLang = SPEECH_LANG[locale]
      const langPrefix = targetLang.slice(0, 2).toLowerCase()
      const voices = synth.getVoices()
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix))

      if (voices.length > 0 && !matchedVoice) {
        void playServerTts(text, reqId)
        return
      }

      speakTimeoutRef.current = window.setTimeout(() => {
        if (reqId !== reqIdRef.current) return
        try {
          const utter = new SpeechSynthesisUtterance(text)
          utter.lang = targetLang
          if (matchedVoice) utter.voice = matchedVoice
          utter.rate = 1.02
          utter.pitch = 1.04
          utter.volume = 1
          utter.onstart = () => {
            if (reqId === reqIdRef.current) setIsSpeakingAudio(true)
          }
          utter.onend = () => {
            if (reqId === reqIdRef.current) {
              setIsSpeakingAudio(false)
              utterRef.current = null
            }
          }
          utter.onerror = () => {
            if (reqId === reqIdRef.current) {
              setIsSpeakingAudio(false)
              utterRef.current = null
            }
          }
          utterRef.current = utter
          synth.resume()
          synth.speak(utter)
        } catch {
          void playServerTts(text, reqId)
        }
      }, 45)
    },
    [locale, playServerTts],
  )

  // Warm up voices list on mount (Chrome loads voices asynchronously)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.getVoices()
    const onVoicesChanged = () => {
      window.speechSynthesis.getVoices()
    }
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged)
    }
  }, [])

  // Typewriter + automatic voice playback on every user FAQ click
  useEffect(() => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    stopSpeech()

    if (!answer) {
      setDisplayed('')
      setIsTyping(false)
      return
    }

    // On initial mount before any click, show full answer quietly
    if (interactionCount === 0) {
      setDisplayed(answer)
      setIsTyping(false)
      return
    }

    setDisplayed('')
    setIsTyping(true)

    let i = 0
    const step = answer.length > 180 ? 3 : 2
    timerRef.current = window.setInterval(() => {
      i += step
      if (i >= answer.length) {
        setDisplayed(answer)
        setIsTyping(false)
        if (timerRef.current) window.clearInterval(timerRef.current)
      } else {
        setDisplayed(answer.slice(0, i))
      }
    }, 18)

    if (voiceEnabled) {
      speakText(answer)
    }

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [answer, interactionCount, voiceEnabled, speakText, stopSpeech])

  useEffect(() => {
    return () => stopSpeech()
  }, [stopSpeech])

  const isTalking = isTyping || isSpeakingAudio

  useEffect(() => {
    if (!isTalking) {
      setMouthFrame(0)
      return
    }
    const id = window.setInterval(() => {
      setMouthFrame((f) => (f + 1) % 4)
    }, 115)
    return () => window.clearInterval(id)
  }, [isTalking])

  const toggleVoice = () => {
    if (isSpeakingAudio) {
      setVoiceEnabled(false)
      stopSpeech()
      return
    }
    if (voiceEnabled) {
      // If voice is already enabled and idle, clicking speaks the current answer immediately
      if (answer) speakText(answer)
    } else {
      setVoiceEnabled(true)
      if (answer) speakText(answer)
    }
  }

  const labels =
    locale === 'hy'
      ? {
          statusTalking: 'ՊԱՏԱՍԽԱՆՈՒՄ Է...',
          statusReady: 'MYITSOFT AI · ՊԱՏՐԱՍՏ Է',
          voiceOn: 'Ձայնը միացված է',
          voiceOff: 'Ձայնը անջատված է',
          orbit: ['ՎԵՐԼՈՒԾՈՒՄ', 'ՆԱԽԱԳԾՈՒՄ', 'ԱՎՏՈՄԱՏԱՑՈՒՄ', 'ԳՈՐԾԱՐԿՈՒՄ'],
        }
      : locale === 'ru'
        ? {
            statusTalking: 'ОТВЕЧАЕТ...',
            statusReady: 'MYITSOFT AI · ГОТОВ',
            voiceOn: 'Звук включён',
            voiceOff: 'Звук выключен',
            orbit: ['АНАЛИЗ', 'ДИЗАЙН', 'АВТОМАТИЗАЦИЯ', 'ЗАПУСК'],
          }
        : {
            statusTalking: 'SPEAKING...',
            statusReady: 'MYITSOFT AI · READY',
            voiceOn: 'Voice on',
            voiceOff: 'Muted',
            orbit: ['ANALYZE', 'ARCHITECT', 'AUTOMATE', 'LAUNCH'],
          }

  const mouthPaths = [
    'M 94 114 Q 110 126 126 114',
    'M 96 116 Q 110 130 124 116 Q 110 120 96 116 Z',
    'M 98 115 Q 110 124 122 115',
    'M 94 115 Q 110 133 126 115 Q 110 119 94 115 Z',
  ]

  return (
    <div className="relative flex flex-col items-center">
      {/* Clean Robot Stage */}
      <div
        role="button"
        tabIndex={0}
        onClick={toggleVoice}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            toggleVoice()
          }
        }}
        aria-label={voiceEnabled ? labels.voiceOn : labels.voiceOff}
        className="relative flex w-full max-w-[500px] cursor-pointer flex-col items-center py-2"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[85px] transition-opacity duration-500"
          style={{
            opacity: isTalking ? 0.65 : 0.34,
            background: `radial-gradient(circle, ${accent}66 0%, rgba(37,99,235,0.35) 50%, transparent 75%)`,
          }}
        />

        <MyITSoftRobotCharacter isTalking={isTalking} accent={accent} />
      </div>

      {/* Glowing Mirrored Voice Spectrum Wave under Robot */}
      <FaqVoiceWave active={isTalking} />
    </div>
  )
})
