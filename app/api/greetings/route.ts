
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "../../lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      occasion,
      recipient,
      sender,
      message,
      recipientGender,
      photo,
      envelope,
      animations,
      decorations,
      password
    } = body;

    if (
      !occasion ||
      !recipient ||
      !sender ||
      !password ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        { error: "Required information is missing." },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const photoUrl =
      typeof photo === "string" && photo.startsWith("https://")
        ? photo
        : null;

    const { data, error } = await supabaseAdmin
      .from("greetings")
      .insert({
        occasion,
        recipient,
        sender,
        message: message || "",
        recipient_gender: recipientGender || null,
        photo_url: photoUrl,
        envelope: envelope || null,
        animations: Array.isArray(animations) ? animations : [],
        decorations: Array.isArray(decorations) ? decorations : [],
        password_hash: passwordHash
      })
      .select("share_token")
      .single();

    if (error) {
      console.error("SUPABASE INSERT ERROR:", error);
      return NextResponse.json(
        { error: "Could not save greeting." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      shareToken: data.share_token
    });
  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
