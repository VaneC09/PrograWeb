import { NextResponse } from "next/server";
import { adminAuth } from "../../lib/firebase-admin";

const COOKIE = "__session";
const MAX_AGE = 60 * 60 * 8; // 8 horas

export async function POST(req: Request) {
  try {
    const { idToken, remember } = await req.json();
    if (!idToken) {
      return NextResponse.json({ error: "Falta idToken" }, { status: 400 });
    }

    const expiresIn = (remember ? MAX_AGE : 2 * 60 * 60) * 1000;
    const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });

    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: remember ? MAX_AGE : undefined,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "No se pudo crear la cookie de sesión" }, { status: 401 });
  }
}
