
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "../../../lib/supabaseAdmin";

type Context = {
  params: Promise<{ token: string }>;
};

export async function PATCH(request: Request, context: Context) {
  try {
    const { token } = await context.params;
    const body = await request.json();

    if (!token) {
      return NextResponse.json(
        { error: "Greeting token is missing." },
        { status: 400 }
      );
    }

    const updates: {
      envelope?: string;
      animations?: string[];
    } = {};

    if (typeof body.envelope === "string") {
      updates.envelope = body.envelope;
    }

    if (Array.isArray(body.animations)) {
      updates.animations = body.animations;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "No greeting updates provided." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("greetings")
      .update(updates)
      .eq("share_token", token)
      .select("share_token")
      .single();

    if (error || !data) {
      console.error("GREETING UPDATE ERROR:", error);

      return NextResponse.json(
        { error: "Could not update greeting." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      shareToken: data.share_token
    });
  } catch (error) {
    console.error("GREETING PATCH ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  context: Context
) {
  try {
    const { token } = await context.params;
    const body = await request.json();
    const { password } = body;

    if (!token || !password || typeof password !== "string") {
      return NextResponse.json(
        { error: "Token or password is missing." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("greetings")
      .select(
        "occasion, recipient, sender, message, recipient_gender, photo_url, envelope, animations, decorations, expires_at, password_hash"
      )
      .eq("share_token", token)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Greeting not found." },
        { status: 404 }
      );
    }

    if (data.expires_at && new Date(data.expires_at) < new Date()) {
      return NextResponse.json(
        { error: "This greeting has expired." },
        { status: 404 }
      );
    }

    const passwordMatches = await bcrypt.compare(
      password,
      data.password_hash
    );

    if (!passwordMatches) {
      return NextResponse.json(
        { error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      greeting: {
        occasion: data.occasion,
        recipient: data.recipient,
        recipientGender: data.recipient_gender,
        sender: data.sender,
        message: data.message,
        photo: data.photo_url,
        envelope: data.envelope,
        animations: data.animations,
        decorations: data.decorations
      }
    });
  } catch (error) {
    console.error("GREETING VERIFY ERROR:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}


