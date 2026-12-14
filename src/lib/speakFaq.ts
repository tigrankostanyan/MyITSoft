import { createServerFn } from '@tanstack/react-start'
import type { Locale } from '~/i18n/types'

interface SpeakFaqPayload {
  text: string
  locale: Locale
}

interface SpeakFaqResponse {
  audioDataUrl: string | null
}

// Simple in-memory server cache so each FAQ answer is synthesized once per server lifetime
const ttsCache = new Map<string, string>()

function chunkText(input: string, maxLen = 175): string[] {
  const clean = input.replace(/\s+/g, ' ').trim()
  if (!clean) return []
  if (clean.length <= maxLen) return [clean]

  const sentences = clean.split(/(?<=[.!?։:])\s+/)
  const chunks: string[] = []
  let current = ''

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current.trim())
        current = ''
      }
      const words = sentence.split(' ')
      let part = ''
      for (const word of words) {
        if ((part + ' ' + word).trim().length > maxLen) {
          if (part) chunks.push(part.trim())
          part = word
        } else {
          part = (part + ' ' + word).trim()
        }
      }
      if (part) chunks.push(part.trim())
    } else if ((current + ' ' + sentence).trim().length > maxLen) {
      if (current) chunks.push(current.trim())
      current = sentence
    } else {
      current = (current + ' ' + sentence).trim()
    }
  }
  if (current) chunks.push(current.trim())
  return chunks
}

export const speakFaq = createServerFn({ method: 'POST' })
  .validator((data: SpeakFaqPayload) => {
    const text = (data.text ?? '').trim().slice(0, 1200)
    const locale: Locale =
      data.locale === 'hy' || data.locale === 'ru' ? data.locale : 'en'
    return { text, locale }
  })
  .handler(async ({ data }): Promise<SpeakFaqResponse> => {
    const { text, locale } = data
    if (!text) return { audioDataUrl: null }

    const cacheKey = `${locale}:${text}`
    const cached = ttsCache.get(cacheKey)
    if (cached) return { audioDataUrl: cached }

    try {
      const chunks = chunkText(text, 175)
      const buffers: Buffer[] = []

      for (const chunk of chunks) {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(locale)}&q=${encodeURIComponent(chunk)}`
        const res = await fetch(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
            Referer: 'https://translate.google.com/',
          },
        })
        if (!res.ok) {
          return { audioDataUrl: null }
        }
        const ab = await res.arrayBuffer()
        if (ab.byteLength > 0) {
          buffers.push(Buffer.from(ab))
        }
      }

      if (buffers.length === 0) return { audioDataUrl: null }
      const combined = Buffer.concat(buffers)
      const audioDataUrl = `data:audio/mpeg;base64,${combined.toString('base64')}`

      if (ttsCache.size > 60) {
        const firstKey = ttsCache.keys().next().value
        if (firstKey) ttsCache.delete(firstKey)
      }
      ttsCache.set(cacheKey, audioDataUrl)
      return { audioDataUrl }
    } catch {
      return { audioDataUrl: null }
    }
  })
