import { type NextRequest, NextResponse } from "next/server"

// Simple sanitization function
function sanitizeInput(input: string): string {
  return input.replace(/[<>]/g, "").trim().substring(0, 500)
}

// Simple rate limiting (in-memory - use Redis in production)
const requestMap = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = requestMap.get(ip) || []
  const recentRequests = timestamps.filter((t) => now - t < 60000) // 1 minute window

  if (recentRequests.length >= 5) {
    return true
  }

  recentRequests.push(now)
  requestMap.set(ip, recentRequests)
  return false
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown"

    if (isRateLimited(ip)) {
      return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 })
    }

    const body = await req.json()
    const { name, email, phone, message, consent } = body

    // Validate required fields
    if (!name || !email || !phone || !message || !consent) {
      return NextResponse.json({ message: "Todos los campos son requeridos." }, { status: 400 })
    }

    // Sanitize inputs
    const sanitizedData = {
      name: sanitizeInput(name),
      email: sanitizeInput(email),
      phone: sanitizeInput(phone),
      message: sanitizeInput(message),
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(sanitizedData.email)) {
      return NextResponse.json({ message: "Email inválido." }, { status: 400 })
    }

    // In development, log to console
    if (process.env.NODE_ENV === "development") {
      console.log("[Contact Form] New message:", sanitizedData)
    }

    // In production, send email via SendGrid
    if (process.env.SENDGRID_API_KEY && process.env.CONTACT_EMAIL) {
      try {
        const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
          },
          body: JSON.stringify({
            personalizations: [
              {
                to: [{ email: process.env.CONTACT_EMAIL }],
                subject: `Nuevo contacto de ${sanitizedData.name}`,
              },
            ],
            from: { email: process.env.CONTACT_EMAIL },
            content: [
              {
                type: "text/html",
                value: `
                  <h2>Nuevo Mensaje de Contacto</h2>
                  <p><strong>Nombre:</strong> ${sanitizedData.name}</p>
                  <p><strong>Email:</strong> ${sanitizedData.email}</p>
                  <p><strong>Teléfono:</strong> ${sanitizedData.phone}</p>
                  <p><strong>Mensaje:</strong></p>
                  <p>${sanitizedData.message.replace(/\n/g, "<br>")}</p>
                `,
              },
            ],
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to send email")
        }
      } catch (emailError) {
        console.error("SendGrid error:", emailError)
        // Don't fail the request, just log the error
      }
    }

    return NextResponse.json(
      { message: "Mensaje enviado con éxito." },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ message: "Error procesando tu solicitud." }, { status: 500 })
  }
}
