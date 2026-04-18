'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import BudgetTable from '../../components/BudgetTable'

export default function BudgetPage() {
  const [data, setData] = useState([])
  const [month, setMonth] = useState("All")
  const [status, setStatus] = useState("All")

  useEffect(() => {
    fetchData()
  }, [month])

  async function fetchData() {
    let query = supabase.from('marketing_budget').select('*')

    if (month !== "All") {
      query = query.eq('month', month)
    }

    const { data, error } = await query
    if (!error) setData(data)
  }

  // 🔥 Filter by status (frontend logic)
  const filteredData = data.filter((row) => {
    if (status === "All") return true

    const isPaid = row.remaining_amount === 0
    const isPartial = row.advance_paid > 0 && row.remaining_amount > 0
    const isPending = row.advance_paid === 0

    if (status === "Paid") return isPaid
    if (status === "Partial") return isPartial
    if (status === "Pending") return isPending
  })

  return (
    <div style={{ padding: 40 }}>
      <h1>Budget Table</h1>

      {/* Month Filter */}
      <select
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        style={{ marginBottom: 20, padding: 10, marginRight: 10 }}
      >
        <option value="All">All Months</option>
        <option value="April">April</option>
        <option value="May">May</option>
        <option value="June">June</option>
      </select>

      {/* Status Filter (🔥 NEW) */}
      <div style={{ marginBottom: 20 }}>
        {["All", "Paid", "Partial", "Pending"].map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            style={{
              marginRight: 10,
              padding: "8px 14px",
              borderRadius: "20px",
              border: "1px solid #333",
              background: status === s ? "#fff" : "transparent",
              color: status === s ? "#000" : "#fff",
              cursor: "pointer"
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <BudgetTable data={filteredData} refresh={fetchData} />
    </div>
  )
}