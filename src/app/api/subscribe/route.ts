import { NextResponse } from "next/server";
import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    // Check if email already exists
    const existing = await db.select().from(subscribers).where(eq(subscribers.email, email)).limit(1);
    
    if (existing.length > 0) {
      return NextResponse.json({ error: "Email already subscribed" }, { status: 400 });
    }

    // Insert new subscriber
    await db.insert(subscribers).values({ email });

    return NextResponse.json({ success: true, message: "Successfully subscribed to GTA VI updates!" });
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
