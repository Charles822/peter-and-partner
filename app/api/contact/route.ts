import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/send-assessment-email";

function asTrimmedString(value: unknown, max = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (asTrimmedString(body.website)) {
    return NextResponse.json({ error: "Rejected." }, { status: 400 });
  }

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 180).toLowerCase();
  const message = asTrimmedString(body.message, 4000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email address, and message are required." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Write a short message so we know how to help." },
      { status: 400 }
    );
  }

  const emailStatus = await sendContactEmail({ name, email, message });
  if (!emailStatus.sent) {
    console.info(
      "Contact email skipped or failed:",
      emailStatus.reason,
      "missing" in emailStatus ? emailStatus.missing : ""
    );
    return NextResponse.json(
      {
        error:
          "Could not send your message. Try again in a moment, or book a call from the readiness check.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ sent: true });
}
