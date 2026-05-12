import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Helmet } from "react-helmet-async"

import api from "../services/api"

function Report() {

  const { shareId } = useParams()

  const [report, setReport] =
    useState(null)

  const [email, setEmail] =
    useState("")

  const [companyName, setCompanyName] =
    useState("")

  const [role, setRole] =
    useState("")

  const [website, setWebsite] =
    useState("")

  const [successMessage, setSuccessMessage] =
    useState("")

  const [copied, setCopied] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  useEffect(() => {

    fetchReport()

  }, [])

  const fetchReport = async () => {

    try {

      const res =
        await api.get(
          `/reports/${shareId}`
        )

      setReport(res.data)

    } catch (err) {

      console.log(err)
    }
  }

  const saveLead = async () => {

    try {

      setLoading(true)

      await api.put(
        `/reports/${shareId}/lead`,
        {
          email,
          companyName,
          role,
          website,
        }
      )

      setSuccessMessage(
        "Report saved successfully. Confirmation email sent."
      )

      setTimeout(() => {

        setSuccessMessage("")

      }, 4000)

    } catch (err) {

      console.log(err)

    } finally {

      setLoading(false)
    }
  }

  const copyLink = async () => {

    try {

      await navigator.clipboard.writeText(
        window.location.href
      )

      setCopied(true)

      setTimeout(() => {

        setCopied(false)

      }, 2500)

    } catch (err) {

      console.log(err)
    }
  }

  if (!report) {

    return (

      <div className="
        min-h-screen
        bg-slate-50
        flex
        items-center
        justify-center
      ">

        <div className="
          flex
          flex-col
          items-center
          gap-5
        ">

          <div className="
            w-14
            h-14
            border-4
            border-blue-200
            border-t-blue-600
            rounded-full
            animate-spin
          " />

          <p className="
            text-slate-600
            text-lg
            font-medium
          ">
            Generating your audit report...
          </p>

        </div>

      </div>
    )
  }

  const highSavings =
    report.monthlySavings > 500

  const lowSavings =
    report.monthlySavings < 100

  return (

    <>

      <Helmet>

        <title>
          AI Spend Audit Report
        </title>

        <meta
          name="description"
          content={`Potential AI savings: $${report.monthlySavings}/month`}
        />

        <meta
          property="og:title"
          content="AI Spend Audit Results"
        />

        <meta
          property="og:description"
          content={`Estimated savings: $${report.monthlySavings}/month`}
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:url"
          content={window.location.href}
        />

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

      </Helmet>

      {/* SUCCESS TOAST */}

      <div className="
        fixed
        top-5
        left-1/2
        -translate-x-1/2
        z-50
        flex
        flex-col
        gap-3
        items-center
      ">

        {successMessage && (

          <div className="
            bg-emerald-600
            text-white
            px-6
            py-4
            rounded-2xl
            shadow-2xl
            flex
            items-center
            gap-3
            animate-[fadeIn_.3s_ease]
          ">

            <div className="
              w-8
              h-8
              rounded-full
              bg-white/20
              flex
              items-center
              justify-center
              text-lg
            ">
              ✓
            </div>

            <p className="
              font-medium
              text-sm
              sm:text-base
            ">
              {successMessage}
            </p>

          </div>
        )}

        {copied && (

          <div className="
            bg-slate-900
            text-white
            px-6
            py-4
            rounded-2xl
            shadow-2xl
            flex
            items-center
            gap-3
            animate-[fadeIn_.3s_ease]
          ">

            <div className="
              w-8
              h-8
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              text-lg
            ">
              🔗
            </div>

            <p className="
              font-medium
              text-sm
              sm:text-base
            ">
              Shareable report link copied successfully
            </p>

          </div>
        )}

      </div>

      <div className="
        min-h-screen
        bg-gradient-to-br
        from-slate-50
        via-white
        to-blue-50
        text-slate-900
        px-4
        py-6
        sm:px-6
        lg:px-8
      ">

        <div className="
          max-w-7xl
          mx-auto
        ">

          {/* HERO */}

          <div className="
            relative
            overflow-hidden
            bg-white
            border
            border-slate-200
            rounded-[32px]
            p-6
            md:p-10
            mb-8
            shadow-sm
          ">

            <div className="
              absolute
              -top-20
              -right-20
              w-72
              h-72
              bg-blue-100
              rounded-full
              blur-3xl
              opacity-40
            " />

            <div className="
              relative
              flex
              flex-col
              xl:flex-row
              xl:items-center
              xl:justify-between
              gap-10
            ">

              <div className="flex-1">

                <div className="
                  inline-flex
                  items-center
                  gap-2
                  bg-blue-100
                  text-blue-700
                  px-4
                  py-2
                  rounded-full
                  text-sm
                  font-semibold
                  mb-5
                ">

                  <span>⚡</span>

                  AI Spend Audit Results

                </div>

                <h1 className="
                  text-4xl
                  sm:text-5xl
                  lg:text-6xl
                  font-bold
                  leading-tight
                  tracking-tight
                  text-slate-900
                  mb-5
                ">
                  Unlock Hidden
                  AI Cost Savings
                </h1>

                <p className="
                  text-slate-600
                  text-lg
                  leading-8
                  max-w-2xl
                ">
                  Your AI stack was analyzed for
                  pricing inefficiencies, unused
                  premium features, and potential
                  optimization opportunities.
                </p>

              </div>

              <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-5
                w-full
                xl:w-auto
              ">

                <div className="
                  bg-emerald-50
                  border
                  border-emerald-100
                  rounded-3xl
                  p-6
                  min-w-[220px]
                  shadow-sm
                ">

                  <div className="
                    flex
                    items-center
                    justify-between
                    mb-4
                  ">

                    <p className="
                      text-emerald-700
                      text-sm
                      font-semibold
                    ">
                      Monthly Savings
                    </p>

                    <span className="text-xl">
                      💰
                    </span>

                  </div>

                  <h2 className="
                    text-5xl
                    font-bold
                    text-emerald-600
                  ">
                    ${report.monthlySavings}
                  </h2>

                </div>

                <div className="
                  bg-blue-50
                  border
                  border-blue-100
                  rounded-3xl
                  p-6
                  min-w-[220px]
                  shadow-sm
                ">

                  <div className="
                    flex
                    items-center
                    justify-between
                    mb-4
                  ">

                    <p className="
                      text-blue-700
                      text-sm
                      font-semibold
                    ">
                      Annual Savings
                    </p>

                    <span className="text-xl">
                      📈
                    </span>

                  </div>

                  <h2 className="
                    text-5xl
                    font-bold
                    text-blue-600
                  ">
                    ${report.annualSavings}
                  </h2>

                </div>

              </div>

            </div>

          </div>

          {/* SUMMARY */}

          <div className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            md:p-8
            mb-8
            shadow-sm
          ">

            <div className="
              flex
              items-center
              gap-4
              mb-6
            ">

              <div className="
                w-12
                h-12
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
                text-xl
              ">
                📊
              </div>

              <div>

                <h2 className="
                  text-2xl
                  font-bold
                  text-slate-900
                ">
                  AI Audit Summary
                </h2>

                <p className="
                  text-slate-500
                  text-sm
                ">
                  Financial optimization insights
                </p>

              </div>

            </div>

            <p className="
              text-slate-600
              leading-8
              text-[17px]
            ">
              {report.summary}
            </p>

          </div>

          {/* SAVINGS BANNER */}

          {highSavings && (

            <div className="
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              rounded-3xl
              p-8
              mb-8
              shadow-xl
              text-white
            ">

              <div className="
                flex
                flex-col
                lg:flex-row
                lg:items-center
                lg:justify-between
                gap-6
              ">

                <div>

                  <h2 className="
                    text-3xl
                    font-bold
                    mb-4
                  ">
                    High Savings Opportunity Detected
                  </h2>

                  <p className="
                    text-blue-100
                    text-lg
                    leading-8
                    max-w-3xl
                  ">
                    Your current AI stack may be
                    over-provisioned for your
                    reported usage patterns.
                  </p>

                </div>

                <div className="
                  bg-white/10
                  backdrop-blur-sm
                  px-6
                  py-5
                  rounded-2xl
                  border
                  border-white/20
                ">

                  <p className="
                    text-sm
                    text-blue-100
                    mb-1
                  ">
                    Estimated Annual Impact
                  </p>

                  <h3 className="
                    text-4xl
                    font-bold
                  ">
                    ${report.annualSavings}
                  </h3>

                </div>

              </div>

            </div>
          )}

          {/* TOOL BREAKDOWN */}

          <div className="mb-10">

            <div className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-4
              mb-6
            ">

              <div>

                <h2 className="
                  text-3xl
                  font-bold
                  text-slate-900
                ">
                  Optimization Breakdown
                </h2>

                <p className="
                  text-slate-500
                  mt-1
                ">
                  Detailed recommendations by tool
                </p>

              </div>

            </div>

            <div className="
              grid
              grid-cols-1
              xl:grid-cols-2
              gap-6
            ">

              {report.recommendations.map(
                (item, index) => (

                <div
                  key={index}
                  className="
                    bg-white
                    border
                    border-slate-200
                    rounded-3xl
                    p-6
                    shadow-sm
                    hover:shadow-xl
                    hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >

                  <div className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-start
                    sm:justify-between
                    gap-5
                    mb-6
                  ">

                    <div>

                      <h3 className="
                        text-2xl
                        font-bold
                        text-slate-900
                        mb-2
                      ">
                        {item.tool}
                      </h3>

                      <p className="
                        text-slate-500
                      ">
                        Current spend:
                        ${item.currentSpend}/month
                      </p>

                    </div>

                    <div className="
                      bg-emerald-100
                      text-emerald-700
                      px-5
                      py-3
                      rounded-2xl
                      font-bold
                      text-lg
                      whitespace-nowrap
                      shadow-sm
                    ">
                      Save ${item.savings}/mo
                    </div>

                  </div>

                  <div className="
                    border-t
                    border-slate-100
                    pt-5
                    space-y-6
                  ">

                    <div>

                      <p className="
                        text-sm
                        uppercase
                        tracking-wider
                        text-slate-400
                        font-semibold
                        mb-2
                      ">
                        Recommended Action
                      </p>

                      <h4 className="
                        text-xl
                        font-semibold
                        text-slate-900
                        leading-8
                      ">
                        {item.recommendedAction}
                      </h4>

                    </div>

                    <div>

                      <p className="
                        text-sm
                        uppercase
                        tracking-wider
                        text-slate-400
                        font-semibold
                        mb-2
                      ">
                        Reason
                      </p>

                      <p className="
                        text-slate-600
                        leading-7
                      ">
                        {item.reason}
                      </p>

                    </div>

                    <div>

                      <p className="
                        text-sm
                        uppercase
                        tracking-wider
                        text-slate-400
                        font-semibold
                        mb-2
                      ">
                        Financial Analysis
                      </p>

                      <p className="
                        text-slate-500
                        whitespace-pre-line
                        leading-7
                      ">
                        {item.reasoning}
                      </p>

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* LEAD FORM */}

          <div className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            md:p-8
            shadow-sm
          ">

            <div className="
              flex
              flex-col
              lg:flex-row
              lg:items-center
              lg:justify-between
              gap-6
              mb-8
            ">

              <div>

                <h2 className="
                  text-3xl
                  font-bold
                  text-slate-900
                  mb-3
                ">
                  Save Your Audit Report
                </h2>

                <p className="
                  text-slate-500
                  text-lg
                  leading-8
                  max-w-2xl
                ">
                  Receive a copy of your AI audit
                  and future optimization insights.
                </p>

              </div>

              <div className="
                bg-slate-100
                px-5
                py-4
                rounded-2xl
              ">

                <p className="
                  text-sm
                  text-slate-500
                  mb-1
                ">
                  Potential Annual Savings
                </p>

                <h3 className="
                  text-3xl
                  font-bold
                  text-slate-900
                ">
                  ${report.annualSavings}
                </h3>

              </div>

            </div>

            <div className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
            ">

              <input
                type="text"
                placeholder="Company Name"
                value={companyName}
                onChange={(e) =>
                  setCompanyName(
                    e.target.value
                  )
                }
                className="
                  w-full
                  bg-slate-50
                  border
                  border-slate-200
                  rounded-2xl
                  p-4
                  text-slate-800
                  focus:border-blue-400
                  focus:ring-4
                  focus:ring-blue-100
                  outline-none
                  transition-all
                "
              />

              <input
                type="text"
                placeholder="Your Role"
                value={role}
                onChange={(e) =>
                  setRole(
                    e.target.value
                  )
                }
                className="
                  w-full
                  bg-slate-50
                  border
                  border-slate-200
                  rounded-2xl
                  p-4
                  text-slate-800
                  focus:border-blue-400
                  focus:ring-4
                  focus:ring-blue-100
                  outline-none
                  transition-all
                "
              />

              <div className="md:col-span-2">

                <input
                  type="email"
                  placeholder="Business Email Address"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    bg-slate-50
                    border
                    border-slate-200
                    rounded-2xl
                    p-4
                    text-slate-800
                    focus:border-blue-400
                    focus:ring-4
                    focus:ring-blue-100
                    outline-none
                    transition-all
                  "
                />

              </div>

              {/* Honeypot */}

              <input
                type="text"
                value={website}
                onChange={(e) =>
                  setWebsite(
                    e.target.value
                  )
                }
                className="hidden"
              />

            </div>

            <div className="
              flex
              flex-col
              sm:flex-row
              gap-4
              mt-8
            ">

              <button
                onClick={saveLead}
                disabled={loading}
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                  bg-slate-900
                  text-white
                  px-8
                  py-4
                  rounded-2xl
                  font-semibold
                  hover:bg-slate-800
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  transition-all
                  duration-200
                  shadow-lg
                  shadow-slate-200
                "
              >

                {loading ? (

                  <>

                    <div className="
                      w-5
                      h-5
                      border-2
                      border-white/30
                      border-t-white
                      rounded-full
                      animate-spin
                    " />

                    Saving...

                  </>

                ) : (

                  <>
                    ✨ Save Report
                  </>

                )}

              </button>

              <button
                onClick={copyLink}
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                  bg-blue-600
                  text-white
                  px-8
                  py-4
                  rounded-2xl
                  font-semibold
                  hover:bg-blue-700
                  transition-all
                  duration-200
                  shadow-lg
                  shadow-blue-100
                "
              >
                🔗 Copy Shareable Report
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  )
}

export default Report