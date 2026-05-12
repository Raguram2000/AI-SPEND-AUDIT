import { Resend } from "resend"

export const sendAuditEmail = async (report) => {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY)

    const highSavings = report.monthlySavings > 500

    await resend.emails.send({
      from: "AI Spend Audit <onboarding@resend.dev>",
      to: report.email,
      subject: "Your AI Spend Optimization Report is Ready",

      html: `
      <div style="
        margin:0;
        padding:40px 0;
        background:#f4f6fb;
        font-family:Arial, sans-serif;
      ">

        <div style="
          max-width:600px;
          margin:0 auto;
          background:#ffffff;
          border-radius:16px;
          padding:32px;
          box-shadow:0 10px 30px rgba(0,0,0,0.08);
        ">

          <!-- HEADER -->
          <h2 style="
            margin:0;
            font-size:22px;
            color:#111827;
            text-align:center;
          ">
            AI Spend Audit Report
          </h2>

          <p style="
            text-align:center;
            color:#6b7280;
            margin-top:8px;
            font-size:14px;
          ">
            Here is your personalized AI cost analysis
          </p>

          <!-- SAVINGS BOX -->
          <div style="
            margin-top:24px;
            padding:20px;
            border-radius:12px;
            background:#f0f9ff;
            border:1px solid #bae6fd;
            text-align:center;
          ">

            <p style="margin:0; color:#0369a1; font-size:14px;">
              Estimated Monthly Savings
            </p>

            <h1 style="
              margin:8px 0 0;
              font-size:28px;
              color:#0f172a;
            ">
              $${report.monthlySavings}
            </h1>

          </div>

          <!-- YEARLY -->
          <div style="
            margin-top:16px;
            text-align:center;
          ">
            <p style="margin:0; color:#6b7280; font-size:14px;">
              Annual Savings Potential
            </p>
            <p style="
              margin:6px 0 0;
              font-size:18px;
              font-weight:bold;
              color:#111827;
            ">
              $${report.annualSavings}
            </p>
          </div>

          <!-- ALERT SECTION -->
          ${
            highSavings
              ? `
            <div style="
              margin-top:24px;
              padding:16px;
              background:#ecfdf5;
              border:1px solid #a7f3d0;
              border-radius:12px;
              text-align:center;
            ">
              <p style="
                margin:0;
                color:#065f46;
                font-size:14px;
              ">
                🚀 High savings detected! Our team may reach out with additional optimization strategies.
              </p>
            </div>
          `
              : ""
          }

          <!-- CTA -->
          <div style="text-align:center; margin-top:28px;">
            <p style="
              color:#6b7280;
              font-size:13px;
            ">
              Thank you for using AI Spend Audit
            </p>
          </div>

        </div>

      </div>
      `,
    })

    console.log("Email sent successfully")
  } catch (err) {
    console.log("EMAIL FAILED:", err.message)
  }
}