'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [deals, setDeals] = useState<any[]>([])

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [value, setValue] = useState('')
  const [stage, setStage] = useState('Lead')

  async function getDeals() {
    const { data } = await supabase.from('deals').select('*')
    setDeals(data || [])
  }

  async function addDeal() {
    await supabase.from('deals').insert([
      {
        name,
        company,
        value: Number(value),
        stage,
      },
    ])

    setName('')
    setCompany('')
    setValue('')
    setStage('Lead')

    getDeals()
  }

  useEffect(() => {
    getDeals()
  }, [])

  const totalValue = deals.reduce((sum, d) => sum + Number(d.value), 0)

  return (
    <div style={{ padding: 40, fontFamily: 'Arial', maxWidth: 900, margin: 'auto' }}>
      
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>
        Sales Pipeline Dashboard
      </h1>

      {/* METRICS */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 30 }}>
        <div style={{ padding: 20, background: '#1e293b', color: 'white', borderRadius: 10 }}>
          <h3>Total Deals</h3>
          <p style={{ fontSize: 24 }}>{deals.length}</p>
        </div>

        <div style={{ padding: 20, background: '#1e293b', color: 'white', borderRadius: 10 }}>
          <h3>Total Pipeline Value</h3>
          <p style={{ fontSize: 24 }}>
            ${totalValue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* FORM */}
      <div style={{ marginBottom: 40 }}>
        <h2>Add New Deal</h2>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            placeholder="Deal Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            placeholder="Value"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <select value={stage} onChange={(e) => setStage(e.target.value)}>
            <option>Lead</option>
            <option>Proposal</option>
            <option>Negotiation</option>
            <option>Closed</option>
          </select>

          <button
            onClick={addDeal}
            style={{
              background: '#22c55e',
              color: 'white',
              padding: '8px 16px',
              borderRadius: 6,
              border: 'none',
            }}
          >
            Add Deal
          </button>
        </div>
      </div>

      {/* DEALS */}
      <h2>Deals</h2>

      {deals.map((deal) => (
        <div
          key={deal.id}
          style={{
            border: '1px solid #ddd',
            padding: 20,
            borderRadius: 10,
            marginBottom: 15,
            background: '#0f172a',
            color: 'white',
          }}
        >
          <h3>{deal.name}</h3>
          <p><strong>Company:</strong> {deal.company}</p>
          <p><strong>Value:</strong> ${deal.value}</p>
          <p><strong>Stage:</strong> {deal.stage}</p>
        </div>
      ))}
    </div>
  )
}