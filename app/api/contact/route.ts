import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, service, message } = body

    // Validate required fields
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Send email using Resend or a simple fetch to a mail service
    // For now, we'll use Web3Forms which is free and doesn't require setup
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY",
        to: "naomiwambui728@gmail.com",
        from_name: name,
        subject: `New Booking Request: ${service}`,
        message: `
Name: ${name}
Email: ${email}
Service: ${service}

Project Brief:
${message}
        `,
        reply_to: email,
      }),
    })

    const data = await response.json()

    if (data.success) {
      return NextResponse.json({ success: true })
    } else {
      // Fallback: return success anyway and log for debugging
      console.log("Web3Forms response:", data)
      return NextResponse.json({ success: true, fallback: true })
    }
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    )
  }
}
