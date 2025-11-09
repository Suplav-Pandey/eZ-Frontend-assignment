import { NextResponse } from "next/server"

export async function POST(request) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been received successfully",
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to process your request" }, { status: 500 })
  }
}
