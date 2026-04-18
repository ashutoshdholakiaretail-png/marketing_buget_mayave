'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import BudgetTable from '../../components/BudgetTable'

export default function BudgetPage() {
  const [data, setData] = useState([])
  const [month, setMonth] = useState("All")
  const [status, setStatus] = useState("All")
  const [search, setSearch] = useState("")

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

  // 🔥 Combined filtering
  const filteredData = data.filter((row) => {
    const nameMatch = row.campaign_name
      .toLowerCase()
      .includes(search.toLowerCase())

    const isPaid = row.remaining_amount === 0
    const isPartial = row.advance_paid > 0 && row.remaining_amount > 0
    const isPending = row.advance_paid === 0

    let statusMatch = true
    if (status === "Paid") statusMatch = isPaid
    if (status === "Partial") statusMatch = isPartial
    if (status === "Pending") statusMatch = isPending

    return nameMatch && statusMatch
  })

  return (
    <div style={{ padding: 40 }}>
      <h1>Budget Table</h1>

      {/* 🔍 SEARCH BAR */}
      <input
        type="text"
        placeholder="Search campaign..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px 14px",
          marginBottom: 20,
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #333",
          background: "#111",
          color: "#fff"
        }}
      />

      {/* Month Filter */}
      <select
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        style={{ marginBottom: 20, padding: 10, marginLeft: 10 }}
      >
        <option value="All">All Months</option>
        <option value="April">April</option>
        <option value="May">May</option>
        <option value="June">June</option>
      </select>

      {/* Status Filter */}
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
