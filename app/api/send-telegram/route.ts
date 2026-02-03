import { NextResponse } from "next/server"

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "8533555121:AAHXAIXJg6NM5-9WIN4nMLpHkxPO2gM6_t4"
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || "985439142"

console.log("Debug: TELEGRAM_BOT_TOKEN =", TELEGRAM_BOT_TOKEN ? "SET" : "NOT SET")
console.log("Debug: TELEGRAM_CHAT_ID =", TELEGRAM_CHAT_ID ? "SET" : "NOT SET")

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const message = `🎯 *NUEVO LEAD - TECNOMENTES*

📋 *RESULTADOS DEL TEST:*
${data.testResults}

✨ *Respuestas positivas:* ${data.yesCount} de ${data.totalQuestions}

👦 *DATOS DEL NIÑO:*
• Nombre: ${data.childName}
• Edad: ${data.childAge} años
• Experiencia: ${data.experience}

👨‍👩‍👧 *DATOS DE CONTACTO:*
• Padre/Acudiente: ${data.parentName}
• WhatsApp: ${data.whatsapp}

📅 Fecha: ${new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" })}`

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

    console.log("Send-telegram request body:", data)

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }),
    })

    let telegramResult
    try {
      telegramResult = await response.json()
    } catch (e) {
      // If response is not json, capture raw text for debugging
      telegramResult = { ok: false, raw: await response.text() }
    }

    if (!response.ok || telegramResult?.ok === false) {
      console.error("Telegram API error:", telegramResult)
      return NextResponse.json({ success: false, error: "Error en Telegram", telegramError: telegramResult }, { status: 500 })
    }

    console.log("Telegram response:", telegramResult)
    return NextResponse.json({ success: true, telegramResult })
  } catch (error) {
    console.error("Telegram error:", error)
    return NextResponse.json({ success: false, error: "Error al enviar" }, { status: 500 })
  }
}
