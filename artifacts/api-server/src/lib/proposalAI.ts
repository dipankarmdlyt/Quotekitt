import { anthropic } from "@workspace/integrations-anthropic-ai";
import { logger } from "./logger";

export interface PricingTier {
  name: string;
  price: number;
  description: string;
  features: string[];
}

export interface GeneratedProposal {
  scope: string;
  timeline: string;
  terms: string;
  pricingTiers: PricingTier[];
}

export async function generateProposalWithAI(
  projectDescription: string,
  clientName?: string,
  industry?: string,
  budget?: string,
): Promise<GeneratedProposal> {
  const prompt = `You are an expert business proposal writer. Generate a professional, detailed project proposal based on the following information.

Project Description: ${projectDescription}
${clientName ? `Client Name: ${clientName}` : ""}
${industry ? `Industry: ${industry}` : ""}
${budget ? `Budget Range: ${budget}` : ""}

Return ONLY a valid JSON object (no markdown, no explanation) with this exact structure:
{
  "scope": "Detailed 2-3 paragraph project scope describing what will be delivered, methodology, and key deliverables",
  "timeline": "Realistic project timeline with phases (e.g., Phase 1: Discovery - Week 1-2, Phase 2: Design - Week 3-4, etc.)",
  "terms": "Professional payment terms and conditions (net-30, revisions policy, IP ownership, confidentiality)",
  "pricingTiers": [
    {
      "name": "Starter",
      "price": <number>,
      "description": "What this tier includes in 1 sentence",
      "features": ["feature 1", "feature 2", "feature 3", "feature 4"]
    },
    {
      "name": "Professional",
      "price": <number>,
      "description": "What this tier includes in 1 sentence",
      "features": ["feature 1", "feature 2", "feature 3", "feature 4", "feature 5"]
    },
    {
      "name": "Enterprise",
      "price": <number>,
      "description": "What this tier includes in 1 sentence",
      "features": ["feature 1", "feature 2", "feature 3", "feature 4", "feature 5", "feature 6"]
    }
  ]
}

Make the pricing realistic for the described work. Prices should be in USD whole numbers.`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8192,
    messages: [{ role: "user", content: prompt }],
  });

  const block = message.content[0];
  if (block.type !== "text") {
    throw new Error("Unexpected response type from AI");
  }

  let raw = block.text.trim();
  // Strip markdown code fences if present
  raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();

  let parsed: GeneratedProposal;
  try {
    parsed = JSON.parse(raw) as GeneratedProposal;
  } catch (err) {
    logger.error({ err, raw }, "Failed to parse AI response as JSON");
    throw new Error("AI returned invalid JSON");
  }

  return parsed;
}
