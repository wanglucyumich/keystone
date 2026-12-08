// Where the in-app feedback form sends messages.
//
// Keystone has no database of its own, so feedback goes to a Google Form that you own.
// Responses land in your Google account (Forms + a Google Sheet), and the setup script
// in scripts/create-feedback-form.gs also emails you each new message.
//
// Run that script once, then paste the line it prints below (or set it as the
// NEXT_PUBLIC_FEEDBACK_GOOGLE_FORM variable). These values are public: anyone could
// submit the form anyway, so this is not a secret.

export type GoogleFormConfig = {
  /** https://docs.google.com/forms/d/e/<id>/formResponse */
  action: string
  topic: string
  language: string
  message: string
  reply: string
}

const pasted =
  '{"action":"https://docs.google.com/forms/d/e/1FAIpQLSfswJ3v5MWzEy2zVUJwRX_Ycl5LopTBv_LZ5ReDaA3gTzg1FQ/formResponse","topic":"entry.2144043459","language":"entry.276445916","message":"entry.1197156389","reply":"entry.926243646"}'

function parse(value: string): GoogleFormConfig | null {
  if (!value) return null
  try {
    const config = JSON.parse(value) as GoogleFormConfig
    const ok =
      /^https:\/\/docs\.google\.com\/forms\/.+\/formResponse$/.test(config.action) &&
      [config.topic, config.language, config.message, config.reply].every((entry) => /^entry\.\d+$/.test(entry))
    return ok ? config : null
  } catch {
    return null
  }
}

export const feedbackForm: GoogleFormConfig | null = parse(process.env.NEXT_PUBLIC_FEEDBACK_GOOGLE_FORM || pasted)
