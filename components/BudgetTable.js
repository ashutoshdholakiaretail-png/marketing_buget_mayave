'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function BudgetTable({ data, refresh }) {
  const [editingId, setEditingId] = useState(null)

  const getStatus = (row) => {
    if (row.remaining_amount === 0) return "Paid"
    if (row.advance_paid > 0) return "Partial"
    return "Pending"
  }

  const getColor = (row) => {
    if (row.remaining_amount === 0) return "#22c55e"
    if (row.advance_paid > 0) return "#f59e0b"
    return "#ef4444"
  }

  async function updateField(id, updates) {
    await supabase
      .from('marketing_budget')
      .update(updates)
      .eq('id', id)

    setEditingId(null)
    refresh()
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}
    >
      {data.map((row) => {
        const isEditing = editingId === row.id

        return (
          <div
            key={row.id}
            onClick={() => !isEditing && setEditingId(row.id)}
            style={{
              background: "#0f0f0f",
              padding: "20px",
              borderRadius: "16px",
              border: "1px solid #1f1f1f",
              cursor: "pointer",
              transition: "0.2s"
            }}
          >
            {/* VIEW MODE */}
            {!isEditing && (
              <>
                <h3 style={{ margin: 0 }}>{row.campaign_name}</h3>
                <div style={{ opacity: 0.6 }}>{row.cost_head}</div>

                <div style={{ marginTop: 10 }}>
                  ₹{row.total_budget}
                </div>

                <div style={{ fontSize: 14, opacity: 0.7 }}>
                  Paid: ₹{row.advance_paid}
                </div>

                <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between" }}>
                  <span>{row.month}</span>
                  <span style={{ color: getColor(row), fontWeight: "bold" }}>
                    {getStatus(row)}
                  </span>
                </div>
              </>
            )}

            {/* EDIT MODE */}
            {isEditing && (
              <div onClick={(e) => e.stopPropagation()}>
                <h3>{row.campaign_name}</h3>

                <select
                  defaultValue={row.cost_head}
                  onChange={(e) =>
                    updateField(row.id, { cost_head: e.target.value })
                  }
                >
                  <option>Production</option>
                  <option>Marketing</option>
                  <option>Event</option>
                  <option>Packaging</option>
                  <option>VM</option>
                </select>

                <div style={{ marginTop: 10 }}>
                  Total: ₹{row.total_budget}
                </div>

                <input
                  type="number"
                  defaultValue={row.advance_paid}
                  onBlur={(e) =>
                    updateField(row.id, { advance_paid: e.target.value })
                  }
                  style={{ marginTop: 10 }}
                />

                <select
                  defaultValue={row.month}
                  onChange={(e) =>
                    updateField(row.id, { month: e.target.value })
                  }
                  style={{ marginTop: 10 }}
                >
                  <option>April</option>
                  <option>May</option>
                  <option>June</option>
                </select>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}