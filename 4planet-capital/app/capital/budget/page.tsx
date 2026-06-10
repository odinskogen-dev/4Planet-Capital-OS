'use client'
import { useState } from 'react'
import { budgetScenarios } from '@/data/budget'
import { SectionLabel, ContentWrap, ProgressBar } from '@/components/capital/UI'
import { formatNOK, calculateBudgetPercentages, calculateRunway } from '@/lib/capital-calculations'

export default function BudgetPage() {
  const [activeId, setActiveId] = useState('strong')
  const scenario = budgetScenarios.find(s => s.id === activeId)!
  const itemsWithPct = calculateBudgetPercentages(scenario.items)
  const runway = calculateRunway(scenario.totalAmount, scenario.monthlyBurn)

  return (
    <div>
      {/* Header */}
      <div style={{ padding: '64px 0 48px', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '16px' }}><SectionLabel>4PLANET_ / Budget</SectionLabel></div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.05, maxWidth: '700px' }}>
            Budget scenarios.
          </h1>
          <p style={{ fontSize: '1rem', color: '#4A4A46', marginTop: '16px', maxWidth: '560px', lineHeight: 1.6 }}>
            Five build scenarios from minimum viable to aggressive launch. All figures are scenario estimates.
          </p>
        </ContentWrap>
      </div>

      {/* Scenario selector */}
      <div style={{ borderBottom: '1px solid #E4E4E0', background: '#F8F8F6', position: 'sticky', top: '56px', zIndex: 50 }}>
        <ContentWrap>
          <div style={{ display: 'flex', gap: '0', padding: '0' }}>
            {budgetScenarios.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                style={{
                  padding: '16px 20px', border: 'none', borderBottom: activeId === s.id ? '2px solid #2E2EFF' : '2px solid transparent',
                  background: 'transparent', cursor: 'pointer', textAlign: 'left',
                  color: activeId === s.id ? '#2E2EFF' : '#4A4A46',
                  fontFamily: 'inherit',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                  {s.name}
                </div>
                <div style={{ fontSize: '1.0625rem', fontWeight: 500, letterSpacing: '-0.02em', color: activeId === s.id ? '#2E2EFF' : '#0A0A0A' }}>
                  {formatNOK(s.totalAmount)}
                </div>
              </button>
            ))}
          </div>
        </ContentWrap>
      </div>

      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          {/* Key metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: '#E4E4E0', marginBottom: '48px' }}>
            {[
              { label: 'Funding target', value: formatNOK(scenario.totalAmount) },
              { label: 'Monthly burn', value: formatNOK(scenario.monthlyBurn) },
              { label: 'Estimated runway', value: `${runway} months` },
              { label: 'Build scenario', value: scenario.name },
            ].map((m, i) => (
              <div key={i} style={{ padding: '24px 28px', background: '#ffffff' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '8px' }}>{m.label}</div>
                <div style={{ fontSize: '1.375rem', fontWeight: 500, letterSpacing: '-0.025em', color: '#0A0A0A' }}>{m.value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '64px', alignItems: 'start' }}>
            {/* Budget breakdown */}
            <div>
              <div style={{ marginBottom: '24px' }}>
                <SectionLabel>Budget breakdown</SectionLabel>
              </div>
              {/* Table header */}
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 120px 80px 160px', gap: '16px',
                padding: '0 0 12px', borderBottom: '2px solid #0A0A0A',
              }}>
                {['Category', 'Amount', 'Share', 'Allocation'].map(h => (
                  <div key={h} style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88' }}>{h}</div>
                ))}
              </div>
              {itemsWithPct.map((item) => (
                <div key={item.id} style={{
                  display: 'grid', gridTemplateColumns: '1fr 120px 80px 160px', gap: '16px',
                  padding: '16px 0', borderBottom: '1px solid #E4E4E0', alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#0A0A0A' }}>{item.category}</div>
                    {item.description && (
                      <div style={{ fontSize: '0.8125rem', color: '#8C8C88', marginTop: '2px' }}>{item.description}</div>
                    )}
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#0A0A0A' }}>
                    {formatNOK(item.amount)}
                  </div>
                  <div style={{ fontSize: '0.9375rem', color: '#4A4A46' }}>{item.percentage}%</div>
                  <ProgressBar value={item.percentage} max={100} height={4} />
                </div>
              ))}
              {/* Total */}
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 120px 80px 160px', gap: '16px',
                padding: '16px 0', borderTop: '2px solid #0A0A0A',
              }}>
                <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#0A0A0A' }}>Total</div>
                <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#2E2EFF' }}>{formatNOK(scenario.totalAmount)}</div>
                <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#0A0A0A' }}>100%</div>
                <div />
              </div>
            </div>

            {/* Unlocks */}
            <div style={{ position: 'sticky', top: '120px' }}>
              <div style={{ marginBottom: '24px' }}>
                <SectionLabel>What this builds</SectionLabel>
              </div>
              <div style={{ border: '1px solid #E4E4E0', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', background: '#0A0A0A' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ffffff' }}>
                    {scenario.name} — {formatNOK(scenario.totalAmount)}
                  </div>
                </div>
                <div style={{ padding: '20px' }}>
                  {scenario.unlocks.map((u, i) => (
                    <div key={i} style={{
                      padding: '10px 0', borderBottom: i < scenario.unlocks.length - 1 ? '1px solid #E4E4E0' : 'none',
                      display: 'flex', gap: '10px',
                    }}>
                      <span style={{ color: '#2E2EFF', flexShrink: 0, fontWeight: 700, fontSize: '12px' }}>✓</span>
                      <span style={{ fontSize: '0.875rem', color: '#0A0A0A', lineHeight: 1.5 }}>{u}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: '0.75rem', color: '#8C8C88', marginTop: '16px', lineHeight: 1.5 }}>
                All figures are scenario estimates. Actual allocation will be governed by approved budget and board oversight.
              </p>
            </div>
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
