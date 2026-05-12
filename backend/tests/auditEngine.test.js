import { describe, it, expect } from "vitest"
import { generateAudit } from "../utils/auditEngine.js"

describe("Audit Engine", () => {

  it("calculates monthly savings", () => {

    const result = generateAudit({
      tool: "ChatGPT",
      plan: "Team",
      monthlySpend: 100,
      seats: 5,
      teamSize: 20,
      useCase: "writing",
    })

    expect(result.monthlySavings)
      .toBeGreaterThanOrEqual(0)
  })

  it("calculates annual savings", () => {

    const result = generateAudit({
      tool: "Claude",
      plan: "Pro",
      monthlySpend: 50,
      seats: 2,
      teamSize: 10,
      useCase: "coding",
    })

    expect(result.annualSavings)
      .toBe(
        result.monthlySavings * 12
      )
  })

})