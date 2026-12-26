import { generateText } from "ai";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MODELS = [
  "google/gemini-3.5-flash-lite",
  "openai/gpt-oss-120b",
  "anthropic/claude-haiku-5.5",
];

export async function GET() {
  const results = await Promise.all(
    MODELS.map(async (model) => {
      const start = Date.now();
      try {
        const { text } = await generateText({
          model,
          prompt: "Reply with one short Bangla greeting only.",
          maxOutputTokens: 300,
          maxRetries: 0,
          abortSignal: AbortSignal.timeout(20000),
        });
        return { model, ok: true, ms: Date.now() - start, text };
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        return { model, ok: false, ms: Date.now() - start, error: message.slice(0, 300) };
      }
    }),
  );
  return Response.json(results);
}
