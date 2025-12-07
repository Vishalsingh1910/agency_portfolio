// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, budget, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      )
    }

    // TODO: hook this to:
    // - send email (Resend, SendGrid, etc.)
    // - store in DB (Supabase / Postgres)
    console.log("New contact:", { name, email, budget, message })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 },
    )
  }
}
