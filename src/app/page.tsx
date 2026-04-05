'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [deals, setDeals] = useState<any[]>([])

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [value, setValue] = useState('')
  const [stage, setStage] = useState('Lead')

  const [stageFilter, setStageFilter] = useState('All')
  const [companyFilter, setCompanyFilter] = useState('')

  async function getDeals() {
    const { data } = await supabase.from('deals').select('*')
    setDeals(data || [])
  }

  async function addDeal() {
    if (!name || !company || !value) {
      alert('Please fill out all fields')
      return
    }

    const numericValue = Number(value)

    if (isNaN(numericValue) || numericValue <= 0) {
      alert('Value must be greater than 0')
      return
    }

    await supabase.from('deals').insert([
      {
        name,
        company,
        value: numericValue,
        stage,
      },
    ])

    setName('')
    setCompany('')
    setValue('')
    setStage('Lead')

    getDeals()
  }

  async function deleteDeal(id: string) {
    await supabase.from('deals').delete().eq('id', id)
    getDeals()
  }

  useEffect(() => {
    getDeals()
  }, [])

  const totalValue = deals.reduce((sum, d) => sum + Number(d.value), 0)

  const filteredDeals = deals.filter((d) => {
    const stageMatch = stageFilter === 'All' || d.stage === stageFilter
    const companyMatch =
      !companyFilter ||
      d.company.toLowerCase().includes(companyFilter.toLowerCase())

    return stageMatch && companyMatch
  })

  return (
    <div style={{ padding: 40, fontFamily: 'Arial', maxWidth: 900, margin: 'auto' }}>
      
      <h1 style={{ fontSize: 32, marginBottom: 5 }}>
        Sales Pipeline Dashboard
      </h1>

      <p style={{ color: '#94a3b8', marginBottom: 20 }}>
        Track, filter, and manage your sales pipeline in real time
      </p>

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
            type="number"
            placeholder="Value"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            min="1"
            step="1"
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

      {/* FILTERS */}
      <h2>Filters</h2>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <option>All</option>
          <option>Lead</option>
          <option>Proposal</option>
          <option>Negotiation</option>
          <option>Closed</option>
        </select>

        <input
          placeholder="Filter by Company"
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
        />
      </div>

      {/* DEALS */}
      <h2>Deals</h2>

      {filteredDeals.map((deal) => (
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

          <button
            onClick={() => deleteDeal(deal.id)}
            style={{
              marginTop: 10,
              background: '#ef4444',
              color: 'white',
              padding: '6px 12px',
              border: 'none',
              borderRadius: 6,
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}