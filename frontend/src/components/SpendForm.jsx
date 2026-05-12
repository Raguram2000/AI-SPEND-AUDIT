import { useState, useEffect } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

function SpendForm() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    tool: "",
    plan: "",
    monthlySpend: "",
    seats: "",
    teamSize: "",
    useCase: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem("auditForm")
    if (saved) setFormData(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem("auditForm", JSON.stringify(formData))
  }, [formData])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post("/reports", formData)
      navigate(`/report/${res.data.shareId}`)
    } catch (err) {
      console.log(err)
      alert("Something went wrong")
    }
  }

  const fieldClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3 outline-none transition-all duration-200 " +
    "hover:bg-slate-50 focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-blue-100"

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">

      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-xl
          bg-white
          border border-slate-200
          rounded-2xl
          shadow-lg
          p-6 sm:p-8
          space-y-4
        "
      >

        <h2 className="text-xl font-semibold text-slate-900 text-center mb-2">
          AI Spend Audit
        </h2>

        {/* TOOL */}
        <select
          name="tool"
          value={formData.tool}
          onChange={handleChange}
          className={fieldClass}
        >
          <option value="" disabled hidden>
            Select Tool
          </option>
          <option>ChatGPT</option>
          <option>Notion AI</option>
          <option>Claude</option>
        </select>

        {/* PLAN */}
        <select
          name="plan"
          value={formData.plan}
          onChange={handleChange}
          className={fieldClass}
        >
          <option value="" disabled hidden>
            Select Plan
          </option>
          <option>Free</option>
          <option>Plus</option>
          <option>Team</option>
        </select>

        {/* MONTHLY SPEND */}
        <input
          type="number"
          name="monthlySpend"
          placeholder="Monthly Spend"
          value={formData.monthlySpend}
          onChange={handleChange}
          className={fieldClass}
        />

        {/* SEATS */}
        <input
          type="number"
          name="seats"
          placeholder="Seats"
          value={formData.seats}
          onChange={handleChange}
          className={fieldClass}
        />

        {/* TEAM SIZE */}
        <input
          type="number"
          name="teamSize"
          placeholder="Team Size"
          value={formData.teamSize}
          onChange={handleChange}
          className={fieldClass}
        />

        {/* USE CASE */}
        <textarea
          name="useCase"
          placeholder="Primary Use Case"
          value={formData.useCase}
          onChange={handleChange}
          rows="4"
          className={fieldClass + " resize-none"}
        />

        {/* BUTTON */}
        <button
          className="
            w-full
            bg-black
            hover:bg-slate-800
            text-white
            py-3
            rounded-xl
            font-medium
            transition-all duration-200
            active:scale-[0.98]
          "
        >
          Generate Audit
        </button>

      </form>
    </div>
  )
}

export default SpendForm