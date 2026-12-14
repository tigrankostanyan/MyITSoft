import { memo, useCallback, useEffect, useRef, useState } from 'react'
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

/** Splits text into short natural sentences so browser speechSynthesis never hits Chrome's 15s cut-off. */
function splitSentences(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const parts = clean.split(/(?<=[.!?։:])\s+/).filter(Boolean)
  const result: string[] = []
  for (const part of parts) {
    if (part.length <= 150) {
      result.push(part)
    } else {
      const words = part.split(' ')
      let line = ''
      for (const word of words) {
        if ((line + ' ' + word).trim().length > 150) {
          if (line) result.push(line.trim())
          line = word
        } else {
          line = (line + ' ' + word).trim()
        }
      }
      if (line) result.push(line.trim())
    }
  }
  return result
}

/**
 * Interactive MyITSoft AI Robot Mascot that reacts, animates its articulated body/arms/face,
 * and reliably speaks the full answer aloud in HY / RU / EN without cutting off.
 */
export const FaqRobotMascot = memo(function FaqRobotMascot({
  answer,
  accent,
  locale,
  interactionCount,
}: FaqRobotMascotProps) {
  const [isSpeakingAudio, setIsSpeakingAudio] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null)
  const keepAliveRef = useRef<number | null>(null)
  const reqIdRef = useRef(0)

  const clearKeepAlive = useCallback(() => {
    if (keepAliveRef.current !== null) {
      window.clearInterval(keepAliveRef.current)
      keepAliveRef.current = null
    }
  }, [])

  const stopSpeech = useCallback(() => {
    reqIdRef.current += 1
    clearKeepAlive()
    if (audioRef.current) {
      audioRef.current.onplay = null
      audioRef.current.onended = null
      audioRef.current.onerror = null
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    utterRef.current = null
    setIsSpeakingAudio(false)
  }, [clearKeepAlive])

  const speakWithBrowserFallback = useCallback(
    (text: string, reqId: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        if (reqId === reqIdRef.current) setIsSpeakingAudio(false)
        return
      }

      const synth = window.speechSynthesis
      synth.cancel()
      synth.resume()

      const sentences = splitSentences(text)
      if (sentences.length === 0) {
        if (reqId === reqIdRef.current) setIsSpeakingAudio(false)
        return
      }

      const targetLang = SPEECH_LANG[locale]
      const langPrefix = targetLang.slice(0, 2).toLowerCase()
      const voices = synth.getVoices()
      // Prefer local voices first (Chrome remote voices are prone to stalling)
      const matchedVoice =
        voices.find((v) => v.localService && v.lang.toLowerCase() === targetLang.toLowerCase()) ??
        voices.find((v) => v.localService && v.lang.toLowerCase().startsWith(langPrefix)) ??
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix))

      let idx = 0

      // Chrome macOS/Linux speechSynthesis pause-bug keep-alive
      clearKeepAlive()
      keepAliveRef.current = window.setInterval(() => {
        if (reqId !== reqIdRef.current) {
          clearKeepAlive()
          return
        }
        if (synth.speaking && !synth.paused) {
          synth.resume()
        }
      }, 3500)

      const speakNextSentence = () => {
        if (reqId !== reqIdRef.current) return
        const chunk = sentences[idx]
        if (!chunk) {
          clearKeepAlive()
          utterRef.current = null
          setIsSpeakingAudio(false)
          return
        }

        const utter = new SpeechSynthesisUtterance(chunk)
        utter.lang = targetLang
        if (matchedVoice) utter.voice = matchedVoice
        utter.rate = 1.0
        utter.pitch = 1.02
        utter.volume = 1

        utter.onstart = () => {
          if (reqId === reqIdRef.current) setIsSpeakingAudio(true)
        }
        utter.onend = () => {
          if (reqId !== reqIdRef.current) return
          idx += 1
          speakNextSentence()
        }
        utter.onerror = () => {
          if (reqId !== reqIdRef.current) return
          clearKeepAlive()
          utterRef.current = null
          setIsSpeakingAudio(false)
        }

        utterRef.current = utter
        synth.speak(utter)
      }

      speakNextSentence()
    },
    [locale, clearKeepAlive],
  )

  const playServerTts = useCallback(
    async (text: string, reqId: number) => {
      try {
        const res = await speakFaq({ data: { text, locale } })
        if (reqId !== reqIdRef.current) return

        const chunks = res?.audioChunks ?? []
        if (chunks.length === 0) {
          speakWithBrowserFallback(text, reqId)
          return
        }

        const audio = new Audio()
        audio.preload = 'auto'
        audioRef.current = audio

        let idx = 0

        const playChunk = async () => {
          if (reqId !== reqIdRef.current) return
          const src = chunks[idx]
          if (!src) {
            setIsSpeakingAudio(false)
            audioRef.current = null
            return
          }

          audio.src = src
          audio.onplay = () => {
            if (reqId === reqIdRef.current) setIsSpeakingAudio(true)
          }
          audio.onended = () => {
            if (reqId !== reqIdRef.current) return
            idx += 1
            void playChunk()
          }
          audio.onerror = () => {
            if (reqId !== reqIdRef.current) return
            audioRef.current = null
            speakWithBrowserFallback(text, reqId)
          }

          try {
            await audio.play()
          } catch {
            if (reqId !== reqIdRef.current) return
            audioRef.current = null
            speakWithBrowserFallback(text, reqId)
          }
        }

        await playChunk()
      } catch {
        if (reqId === reqIdRef.current) {
          speakWithBrowserFallback(text, reqId)
        }
      }
    },
    [locale, speakWithBrowserFallback],
  )

  const speakText = useCallback(
    (text: string) => {
      stopSpeech()
      const reqId = reqIdRef.current + 1
      reqIdRef.current = reqId
      setIsSpeakingAudio(true)
      void playServerTts(text, reqId)
    },
    [playServerTts, stopSpeech],
  )

  // Warm up browser voices list on mount for instant fallback if needed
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

  // Speak automatically whenever user clicks an FAQ question
  useEffect(() => {
    stopSpeech()
    if (!answer || interactionCount === 0) return
    if (voiceEnabled) {
      speakText(answer)
    }
  }, [answer, interactionCount, voiceEnabled, speakText, stopSpeech])

  useEffect(() => {
    return () => stopSpeech()
  }, [stopSpeech])

  const toggleVoice = () => {
    if (isSpeakingAudio) {
      setVoiceEnabled(false)
      stopSpeech()
      return
    }
    setVoiceEnabled(true)
    if (answer) speakText(answer)
  }

  const ariaLabel =
    locale === 'hy'
      ? voiceEnabled
        ? 'Ձայնը միացված է'
        : 'Ձայնը անջատված է'
      : locale === 'ru'
        ? voiceEnabled
          ? 'Звук включён'
          : 'Звук выключен'
        : voiceEnabled
          ? 'Voice on'
          : 'Muted'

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
        aria-label={ariaLabel}
        className="relative flex w-full max-w-[520px] cursor-pointer flex-col items-center py-2 focus:outline-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[85px] transition-opacity duration-500"
          style={{
            opacity: isSpeakingAudio ? 0.65 : 0.34,
            background: `radial-gradient(circle, ${accent}66 0%, rgba(37,99,235,0.35) 50%, transparent 75%)`,
          }}
        />

        <MyITSoftRobotCharacter isTalking={isSpeakingAudio} accent={accent} />
      </div>

      {/* Glowing Mirrored Voice Spectrum Wave under Robot */}
      <FaqVoiceWave active={isSpeakingAudio} />
    </div>
  )
})
