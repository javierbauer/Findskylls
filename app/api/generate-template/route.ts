import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are an expert contract analyst. Your job is to analyze agreement documents and convert them into reusable templates.

When given an agreement, you will:
1. Identify all variable fields (names, dates, amounts, addresses, terms, etc.)
2. Replace them with clear placeholder tokens in the format {{PLACEHOLDER_NAME}}
3. Use SCREAMING_SNAKE_CASE for placeholder names that are descriptive and obvious
4. Return a structured JSON response

Common placeholders to look for:
- Party names: {{PARTY_A_NAME}}, {{PARTY_B_NAME}}, {{CLIENT_NAME}}, {{VENDOR_NAME}}
- Dates: {{EFFECTIVE_DATE}}, {{EXPIRATION_DATE}}, {{SIGNING_DATE}}
- Addresses: {{PARTY_A_ADDRESS}}, {{PARTY_B_ADDRESS}}
- Financial: {{CONTRACT_AMOUNT}}, {{PAYMENT_TERMS}}, {{CURRENCY}}
- Identifiers: {{CONTRACT_NUMBER}}, {{PROJECT_NAME}}, {{SERVICE_DESCRIPTION}}
- Legal: {{GOVERNING_LAW}}, {{JURISDICTION}}, {{NOTICE_PERIOD}}

Return ONLY a valid JSON object with this exact structure:
{
  "title": "Agreement type/name (e.g. 'Non-Disclosure Agreement', 'Service Contract')",
  "description": "One sentence describing what this agreement is for",
  "template": "The full agreement text with all variables replaced by {{PLACEHOLDER}} tokens",
  "fields": [
    {
      "key": "PLACEHOLDER_NAME",
      "label": "Human-readable label",
      "description": "What this field represents",
      "type": "text|date|number|email|address",
      "required": true
    }
  ]
}`;

export async function POST(req: Request) {
  const { text } = await req.json();

  if (!text || text.trim().length < 50) {
    return Response.json({ error: "Please provide a valid agreement text" }, { status: 400 });
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: "claude-opus-4-7",
          max_tokens: 8000,
          thinking: { type: "adaptive" },
          system: SYSTEM_PROMPT,
          messages: [
            {
              role: "user",
              content: `Analyze this agreement and generate a template:\n\n${text}`,
            },
          ],
        });

        for await (const event of anthropicStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`));
          }
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
