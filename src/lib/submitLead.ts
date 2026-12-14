import { createServerFn } from '@tanstack/react-start'

export interface LeadPayload {
  type: 'contact' | 'audit'
  name?: string
  company?: string
  phone?: string
  email: string
  subject?: string
  message?: string
  locale?: string
}

export interface LeadResponse {
  ok: boolean
  delivered: 'telegram' | 'webhook' | 'logged'
  error?: string
}

export const submitLead = createServerFn({ method: 'POST' })
  .validator((data: LeadPayload) => {
    const email = (data.email ?? '').trim()
    if (!email || !email.includes('@')) {
      throw new Error('Valid email is required')
    }
    return {
      type: data.type === 'audit' ? 'audit' : 'contact',
      name: (data.name ?? '').trim().slice(0, 120),
      company: (data.company ?? '').trim().slice(0, 120),
      phone: (data.phone ?? '').trim().slice(0, 40),
      email: email.slice(0, 160),
      subject: (data.subject ?? '').trim().slice(0, 200),
      message: (data.message ?? '').trim().slice(0, 2000),
      locale: (data.locale ?? 'hy').slice(0, 10),
    } satisfies LeadPayload
  })
  .handler(async ({ data }): Promise<LeadResponse> => {
    const timestamp = new Date().toISOString()
    const lines = [
      data.type === 'audit'
        ? '🚀 New MyITSoft Free Audit Request'
        : '📩 New MyITSoft Contact Lead',
      data.name ? `👤 Name: ${data.name}` : null,
      data.company ? `🏢 Company: ${data.company}` : null,
      data.phone ? `📞 Phone: ${data.phone}` : null,
      `✉️ Email: ${data.email}`,
      data.subject ? `📌 Subject: ${data.subject}` : null,
      data.message ? `💬 Message:\n${data.message}` : null,
      `🌐 Locale: ${data.locale} · ${timestamp}`,
    ].filter(Boolean)

    const text = lines.join('\n')
    let delivered: LeadResponse['delivered'] = 'logged'

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (botToken && chatId) {
      try {
        const res = await fetch(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, text }),
          },
        )
        if (res.ok) delivered = 'telegram'
      } catch (err) {
        console.error('[MyITSoft Lead] Telegram send failed:', err)
      }
    }

    const webhookUrl = process.env.LEAD_WEBHOOK_URL
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, timestamp }),
        })
        if (res.ok && delivered === 'logged') delivered = 'webhook'
      } catch (err) {
        console.error('[MyITSoft Lead] Webhook send failed:', err)
      }
    }

    console.info(`[MyITSoft Lead][${delivered}]`, JSON.stringify({ ...data, timestamp }))
    return { ok: true, delivered }
  })
