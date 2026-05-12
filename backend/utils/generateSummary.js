import { GoogleGenerativeAI } from "@google/generative-ai";

export const generateSummary = async (data, audit) => {
  try {
    
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Missing GEMINI_API_KEY in environment");
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // ✅ FIXED MODEL (from your real API response)
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an AI financial SaaS optimization analyst.

Generate a concise 100-word audit summary.

USER DATA:
Tool: ${data.tool}
Plan: ${data.plan}
Team Size: ${data.teamSize}
Monthly Spend: ${data.monthlySpend}
Use Case: ${data.useCase}

AUDIT RESULTS:
Monthly Savings: ${audit.monthlySavings}
Annual Savings: ${audit.annualSavings}

Recommendations:
${audit.recommendations?.join(", ") || "No recommendations provided"}

Requirements:
- Professional business tone
- Simple and clear explanation
- No exaggeration
- Focus on cost optimization opportunities
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text();
  } catch (err) {
    console.log("AI SUMMARY FAILED:", err.message);

    // ✅ SAFE FALLBACK (always works)
    return `
Based on your AI tool usage profile, we identified potential cost optimization opportunities.

Estimated monthly savings: $${audit.monthlySavings}
Estimated annual savings: $${audit.annualSavings}

Recommendations suggest optimizing tool plans and removing underutilized seats to reduce SaaS spending efficiently.
`;
  }
};