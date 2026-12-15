import nodemailer from 'nodemailer'

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  const { name, email, subject, message } = request.body ?? {}

  if (!name || !email || !subject || !message) {
    return response.status(400).json({ error: 'All fields are required.' })
  }

  const trimmedName = String(name).trim()
  const trimmedEmail = String(email).trim()
  const trimmedSubject = String(subject).trim()
  const trimmedMessage = String(message).trim()

  if (
    !trimmedName ||
    trimmedName.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
    trimmedEmail.length > 254 ||
    !trimmedSubject ||
    trimmedSubject.length > 150 ||
    trimmedMessage.length < 15 ||
    trimmedMessage.length > 5000
  ) {
    return response.status(400).json({ error: 'Please check the contact form fields and try again.' })
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, CONTACT_EMAIL } = process.env
  const missingSettings = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'CONTACT_EMAIL'].filter(
    (key) => !process.env[key]?.trim()
  )

  if (missingSettings.length > 0) {
    return response.status(503).json({
      error: `Email sending is not configured. Add ${missingSettings.join(', ')} to Vercel environment variables.`,
    })
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })

  try {
    await transporter.sendMail({
      from: MAIL_FROM,
      to: CONTACT_EMAIL,
      replyTo: trimmedEmail,
      subject: `Portfolio contact: ${trimmedSubject}`,
      text: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    })
    return response.json({ message: 'Message sent successfully.' })
  } catch (error) {
    const errorCode = error instanceof Error ? error.code : undefined
    const errorMessage = error instanceof Error ? error.message : ''

    if (errorCode === 'EAUTH') {
      return response.status(502).json({
        error: 'Gmail rejected the SMTP login. Use a Google App Password, not your regular Gmail password.',
      })
    }

    if (errorCode === 'ESOCKET' && /self-signed certificate|unable to verify|certificate/i.test(errorMessage)) {
      return response.status(502).json({
        error: 'The email server TLS certificate is not trusted on this network.',
      })
    }

    if (errorCode === 'ETIMEDOUT' || errorCode === 'ECONNECTION') {
      return response.status(502).json({
        error: 'Could not connect to Gmail SMTP. Check your internet connection and SMTP settings.',
      })
    }

    return response.status(502).json({ error: 'Your message could not be delivered. Please try again later.' })
  }
}
