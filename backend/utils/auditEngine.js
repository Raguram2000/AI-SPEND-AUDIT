import { pricingData } from "./pricingData.js"

export const generateAudit = (data) => {

  const recommendations = []

  let monthlySavings = 0

  const tool =
    data.tool

  const plan =
    data.plan

  const teamSize =
    Number(data.teamSize) || 1

  const monthlySpend =
    Number(data.monthlySpend) || 0

  // -----------------------------
  // CHATGPT
  // -----------------------------

  if (
    tool === "ChatGPT" &&
    plan === "Free"
  ) {

    recommendations.push({

      tool: "ChatGPT",

      currentSpend: 0,

      recommendedAction:
        "Current setup is cost-efficient",

      reason:
        "The free plan already minimizes direct software costs.",

      reasoning:
        `Your organization currently uses the free ChatGPT plan.

No direct subscription inefficiencies were identified.

As usage scales, workflow consolidation and centralized AI management may create future optimization opportunities.`,

      savings: 0,
    })
  }

  else if (
    tool === "ChatGPT" &&
    plan === "Plus"
  ) {

    let savings = 0

    if (
      monthlySpend >= 80
    ) {
      savings =
        Math.round(
          monthlySpend * 0.2
        )
    }

    monthlySavings += savings

    recommendations.push({

      tool: "ChatGPT",

      currentSpend:
        monthlySpend,

      recommendedAction:
        savings > 0
          ? "Review redundant Plus subscriptions"
          : "Maintain current setup",

      reason:
        savings > 0
          ? "Teams often maintain overlapping AI subscriptions with duplicated usage."
          : "Your current pricing appears aligned with your usage.",

      reasoning:
        savings > 0
          ? `Your reported ChatGPT Plus spend is approximately $${monthlySpend}/month.

Centralizing usage patterns and reducing overlapping subscriptions may reduce overall software spend.

Estimated savings: $${savings}/month.`
          : `Your reported ChatGPT Plus usage appears reasonable for your current team size and workflow requirements.`,

      savings,
    })
  }

  else if (
    tool === "ChatGPT" &&
    plan === "Team"
  ) {

    let savings = 0

    if (teamSize <= 2) {

      const currentCost =
        pricingData.ChatGPT.Team *
        teamSize

      const altCost =
        pricingData.ChatGPT.Plus *
        teamSize

      savings =
        currentCost - altCost
    }

    monthlySavings += savings

    recommendations.push({

      tool: "ChatGPT",

      currentSpend:
        monthlySpend,

      recommendedAction:
        savings > 0
          ? "Switch from Team to Plus"
          : "Maintain Team plan",

      reason:
        savings > 0
          ? "Small teams may not fully utilize enterprise collaboration features."
          : "Team collaboration features appear justified for your organization size.",

      reasoning:
        savings > 0
          ? `Your organization currently pays for ChatGPT Team.

For a ${teamSize}-person team, enterprise collaboration features may not justify the higher subscription cost.

Estimated savings after downgrading: $${savings}/month.`
          : `Your team size and workflow suggest that centralized collaboration and admin controls may justify the Team plan.`,

      savings,
    })
  }

  // -----------------------------
  // CLAUDE
  // -----------------------------

  else if (
    tool === "Claude" &&
    plan === "Free"
  ) {

    recommendations.push({

      tool: "Claude",

      currentSpend: 0,

      recommendedAction:
        "Maintain current setup",

      reason:
        "The free Claude plan already minimizes direct spend.",

      reasoning:
        `No major pricing inefficiencies were identified for your current Claude Free usage.`,

      savings: 0,
    })
  }

  else if (
    tool === "Claude" &&
    plan === "Plus"
  ) {

    let savings = 0

    if (
      monthlySpend >= 100
    ) {
      savings =
        Math.round(
          monthlySpend * 0.15
        )
    }

    monthlySavings += savings

    recommendations.push({

      tool: "Claude",

      currentSpend:
        monthlySpend,

      recommendedAction:
        savings > 0
          ? "Consolidate Claude subscriptions"
          : "Maintain current setup",

      reason:
        savings > 0
          ? "Multiple individual subscriptions can create overlapping costs."
          : "Current pricing appears appropriate for your workflow.",

      reasoning:
        savings > 0
          ? `Your Claude subscription spend is approximately $${monthlySpend}/month.

Organizations often reduce costs by consolidating redundant AI usage across teams.

Estimated savings: $${savings}/month.`
          : `No major optimization opportunities were identified based on your current Claude usage.`,

      savings,
    })
  }

  else if (
    tool === "Claude" &&
    plan === "Team"
  ) {

    let savings = 0

    if (
      teamSize <= 3
    ) {
      savings =
        Math.round(
          monthlySpend * 0.25
        )
    }

    monthlySavings += savings

    recommendations.push({

      tool: "Claude",

      currentSpend:
        monthlySpend,

      recommendedAction:
        savings > 0
          ? "Review Team plan necessity"
          : "Maintain Team plan",

      reason:
        savings > 0
          ? "Smaller teams may not require advanced collaboration tooling."
          : "Your current collaboration requirements likely justify the Team plan.",

      reasoning:
        savings > 0
          ? `Your current Claude Team spend may exceed the collaboration requirements of a ${teamSize}-person organization.

Estimated optimization savings: $${savings}/month.`
          : `Your organization size suggests the Claude Team plan remains appropriate.`,

      savings,
    })
  }

  // -----------------------------
  // NOTION AI
  // -----------------------------

  else if (
    tool === "Notion AI" &&
    plan === "Free"
  ) {

    recommendations.push({

      tool: "Notion AI",

      currentSpend: 0,

      recommendedAction:
        "Maintain current setup",

      reason:
        "The free plan already minimizes direct subscription spend.",

      reasoning:
        `No direct optimization opportunities were identified for your current Notion AI usage.`,

      savings: 0,
    })
  }

  else if (
    tool === "Notion AI" &&
    plan === "Plus"
  ) {

    let savings = 0

    if (
      monthlySpend >= 60
    ) {
      savings =
        Math.round(
          monthlySpend * 0.2
        )
    }

    monthlySavings += savings

    recommendations.push({

      tool: "Notion AI",

      currentSpend:
        monthlySpend,

      recommendedAction:
        savings > 0
          ? "Reduce redundant AI tooling overlap"
          : "Maintain current setup",

      reason:
        savings > 0
          ? "Some workflows may overlap with lower-cost general AI tools."
          : "Current usage appears cost-aligned.",

      reasoning:
        savings > 0
          ? `Your organization may be paying for overlapping AI writing and summarization workflows.

Estimated savings after consolidation: $${savings}/month.`
          : `No major pricing inefficiencies were identified for your current Notion AI usage.`,

      savings,
    })
  }

  else if (
    tool === "Notion AI" &&
    plan === "Team"
  ) {

    let savings = 0

    if (
      teamSize <= 5
    ) {
      savings =
        Math.round(
          monthlySpend * 0.3
        )
    }

    monthlySavings += savings

    recommendations.push({

      tool: "Notion AI",

      currentSpend:
        monthlySpend,

      recommendedAction:
        savings > 0
          ? "Downgrade from Team plan"
          : "Maintain Team plan",

      reason:
        savings > 0
          ? "Smaller organizations may not fully utilize premium collaboration capabilities."
          : "Your collaboration requirements appear aligned with the Team plan.",

      reasoning:
        savings > 0
          ? `Your current Notion AI Team spend may exceed the collaboration needs of your organization.

Estimated savings: $${savings}/month.`
          : `Current Notion AI Team usage appears justified for your organization size.`,

      savings,
    })
  }

  // -----------------------------
  // FALLBACK
  // -----------------------------

  if (
    recommendations.length === 0
  ) {

    recommendations.push({

      tool,

      currentSpend:
        monthlySpend,

      recommendedAction:
        "Maintain current setup",

      reason:
        "No major pricing inefficiencies were identified.",

      reasoning:
        "Your current AI tooling setup appears reasonably optimized based on the submitted data.",

      savings: 0,
    })
  }

  return {
    monthlySavings:
      Number(monthlySavings) || 0,

    annualSavings:
      (Number(monthlySavings) || 0) * 12,

    recommendations,
  }
}