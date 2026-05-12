export const calculateSavings = (formData) => {
    let monthlySavings = 0
    let recommendations = []
  
    if (formData.tool === "ChatGPT" && formData.plan === "Team") {
      monthlySavings = 40
      recommendations.push(
        "Downgrade to ChatGPT Plus for smaller teams."
      )
    }
  
    if (formData.tool === "Notion AI") {
      monthlySavings += 20
      recommendations.push(
        "Consider replacing Notion AI with free alternatives."
      )
    }
  
    return {
      monthlySavings,
      annualSavings: monthlySavings * 12,
      recommendations,
    }
  }