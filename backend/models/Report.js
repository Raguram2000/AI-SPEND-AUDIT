import mongoose from "mongoose"

const recommendationSchema =
  new mongoose.Schema({

    tool: String,

    currentSpend: Number,

    recommendedAction: String,

    savings: Number,

    reason: String,

    financialReasoning: String,
})

const reportSchema =
  new mongoose.Schema({

    tool: String,

    plan: String,

    monthlySpend: Number,

    seats: Number,

    teamSize: Number,

    useCase: String,

    shareId: String,

    monthlySavings: Number,

    annualSavings: Number,

    summary: String,

    email: String,

    companyName: String,

    role: String,

    recommendations:
      [recommendationSchema],

  },
  {
    timestamps: true,
  })

export default mongoose.model(
  "Report",
  reportSchema
)