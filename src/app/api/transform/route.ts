import { NextRequest, NextResponse } from "next/server";
import { transformText } from "@/lib/claude";
import { Context, Platform } from "@/lib/prompts";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, context, platform, translateToEnglish } = body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Le texte ne peut pas être vide" },
        { status: 400 }
      );
    }

    if (!["professionnel", "basket", "amis"].includes(context)) {
      return NextResponse.json(
        { error: "Contexte invalide" },
        { status: 400 }
      );
    }

    if (!["whatsapp", "email", "instagram"].includes(platform)) {
      return NextResponse.json(
        { error: "Plateforme invalide" },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "Clé API manquante. Configure ANTHROPIC_API_KEY dans .env.local" },
        { status: 500 }
      );
    }

    const result = await transformText({
      text: text.trim(),
      context: context as Context,
      platform: platform as Platform,
      translateToEnglish: Boolean(translateToEnglish),
    });

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Erreur lors de la transformation:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue. Vérifie ta clé API." },
      { status: 500 }
    );
  }
}
