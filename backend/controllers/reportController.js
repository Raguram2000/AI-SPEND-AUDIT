import Report from "../models/Report.js"
import { v4 as uuidv4 }from "uuid"
import { generateAudit }from "../utils/auditEngine.js"
import { generateSummary }from "../utils/generateSummary.js"
import { sendAuditEmail }from "../utils/sendAuditEmail.js"

export const createReport =
  async (req, res) => {
    try {
      const data = req.body
      const audit = generateAudit(data)
      const summary = await generateSummary(data, audit)
      const report = await Report.create({...data, shareId: uuidv4(),  monthlySavings: audit.monthlySavings,
          annualSavings:
            audit.annualSavings,
          recommendations:
            audit.recommendations,
          summary,
        })

      res.json(report)

    } catch (err) {

      console.log(err)

      res.status(500).json({
        message: "Server error",
      })
    }
}

export const getReport =
  async (req, res) => {

    try {

      const report =
        await Report.findOne({
          shareId: req.params.id,
        })

      if (!report) {

        return res.status(404).json({
          message: "Report not found",
        })
      }

      // PUBLIC SAFE RESPONSE

      res.json({

        shareId: report.shareId,

        tool: report.tool,

        plan: report.plan,

        monthlySpend:
          report.monthlySpend,

        seats: report.seats,

        teamSize:
          report.teamSize,

        useCase:
          report.useCase,

        monthlySavings:
          report.monthlySavings,

        annualSavings:
          report.annualSavings,

        recommendations:
          report.recommendations,

        summary:
          report.summary,
      })

    } catch (err) {

      console.log(err)

      res.status(500).json({
        message: "Server error",
      })
    }
}

export const updateLead =
  async (req, res) => {

    try {

      // Honeypot protection

      if (req.body.website) {

        return res.status(400)
          .json({
            message:
              "Spam detected",
          })
      }

      const report =
        await Report.findOneAndUpdate(

          {
            shareId:
              req.params.id,
          },

          {
            email:
              req.body.email,

            companyName:
              req.body.companyName,

            role:
              req.body.role,
          },

          {
            new: true,
          }
        )

      // Send email

      await sendAuditEmail(
        report
      )

      res.json(report)

    } catch (err) {

      console.log(err)

      res.status(500).json({
        message: "Server error",
      })
    }
}