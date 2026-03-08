import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt, TransformOptions } from "./prompts";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function transformText(options: TransformOptions): Promise<string> {
  const systemPrompt = buildSystemPrompt(options);

  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: options.text,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== "text") {
    throw new Error("Réponse inattendue de l'API");
  }

  return content.text;
}
