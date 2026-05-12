import { GoogleGenerativeAI } from "@google/generative-ai";

export const generateSummary = async (data, audit) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Missing GEMINI_API_KEY in environment");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash", // ✅ more stable + cheaper quota
    });

    const prompt = `
You are an AI SaaS cost optimization expert.

Write a clear 80–100 word summary.

User:
Tool: ${data.tool}
Plan: ${data.plan}
Team Size: ${data.teamSize}
Spend: ${data.monthlySpend}
Use Case: ${data.useCase}

Results:
Monthly Savings: ${audit.monthlySavings}
Annual Savings: ${audit.annualSavings}

Focus:
- cost optimization
- realistic savings
- no hype
`;

    const result = await model.generateContent(prompt);

    const response = await result.response;

    const text = response.text();

    // fallback safety check
    if (!text || text.length < 10) {
      throw new Error("Empty AI response");
    }

    return text;

  } catch (err) {
    console.log("AI SUMMARY FAILED:", err.message);

    // ✅ GUARANTEED FALLBACK (IMPORTANT FOR DEMO)
    return `
Based on your AI tool usage, we identified optimization opportunities.

Estimated monthly savings: $${audit.monthlySavings}
Estimated annual savings: $${audit.annualSavings}

Recommendation: reduce unused seats, downgrade over-provisioned plans, and optimize AI subscriptions for better cost efficiency.
`;
  }
};