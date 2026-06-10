'use client'
import { useState } from 'react'
import { budgetScenarios } from '@/data/budget'
import { PageHeaderDark, ContentWrap, SectionLabel, ProgressBar } from '@/components/capital/UI'

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(2)} MNOK`
  return `${(n / 1000).toFixed(0)}k NOK`
}

export default function OSBudgetPage() {
  const [activeId, setActiveId] = useState('strong')
  const scenario = budgetScenarios.find(s => s.id === activeId) || budgetScenarios[2]
  const runwayMonths = Math.round(scenario.totalAmount / scenario.monthlyBurn)
  const totalAlloc = scenario.items.reduce((a, i) => a + i.amount, 0)

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Budget"
        title="Budget Engine"
        subtitle="Internal funding scenario modelling. All figures are scenario estimates for planning purposes."
      />

      {/* Scenario selector */}
      <div style={{ background: '#0D0A1E', borderBottom: '1px solid #1e1a32', padding: '24px 0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '12px' }}><SectionLabel color="#C8FF6B">Scenario</SectionLabel></div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {budgetScenarios.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                style={{
                  padding: '8px 16px', borderRadius: '4px', cursor: 'pointer',
                  fontSize: '12px', fontWeight: activeId === s.id ? 700 : 500,
                  letterSpacing: '0.02em',
                  background: activeId === s.id ? '#2E2EFF' : '#100d24',
                  color: activeId === s.id ? '#ffffff' : '#8C8C88',
                  border: `1px solid ${activeId === s.id ? '#2E2EFF' : '#1e1a32'}`,
                  transition: 'all 0.15s',
                }}
              >
                {s.name} — {fmt(s.totalAmount)}
              </button>
            ))}
          </div>
        </ContentWrap>
      </div>

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {/* Key numbers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '40px' }}>
            {[
              { label: 'Funding target', value: fmt(scenario.totalAmount), accent: true },
              { label: 'Monthly burn', value: fmt(scenario.monthlyBurn) },
              { label: 'Runway (months)', value: `${runwayMonths} mo` },
              { label: 'Budget items', value: String(scenario.items.length) },
              { label: 'Public items', value: String(scenario.items.filter(i => i.isPublic).length) },
              { label: 'Internal items', value: String(scenario.items.filter(i => !i.isPublic).length) },
            ].map(m => (
              <div key={m.label} style={{ padding: '18px 20px', border: `1px solid ${m.accent ? 'rgba(46,46,255,0.3)' : '#1e1a32'}`, borderRadius: '4px', background: m.accent ? 'rgba(46,46,255,0.06)' : '#100d24' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, color: m.accent ? '#6060ff' : '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Budget breakdown table */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Budget Breakdown</SectionLabel></div>
            <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '2fr 2fr 120px 100px 60px 80px',
                padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32',
              }}>
                {['Category', 'Description', 'Amount', 'Allocation %', 'Public', 'Visibility'].map(h => (
                  <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                ))}
              </div>

              {scenario.items.map((item, i) => {
                const pct = Math.round((item.amount / totalAlloc) * 100)
                return (
                  <div key={item.id} style={{
                    borderBottom: i < scenario.items.length - 1 ? '1px solid #1a172e' : 'none',
                    padding: '14px 20px',
                  }}>
                    <div style={{
                      display: 'grid', gridTemplateColumns: '2fr 2fr 120px 100px 60px 80px',
                      alignItems: 'center', marginBottom: '8px',
                    }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff' }}>{item.category}</div>
                      <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.4, paddingRight: '16px' }}>{item.description}</div>
                      <div style={{ fontSize: '13px', color: '#C8FF6B', fontWeight: 600 }}>{fmt(item.amount)}</div>
                      <div style={{ fontSize: '12px', color: '#8C8C88' }}>{pct}%</div>
                      <div>
                        <span style={{
                          fontSize: '9px', fontWeight: 700, padding: '2px 6px', borderRadius: '2px',
                          background: item.isPublic ? 'rgba(58,232,111,0.1)' : 'rgba(255,80,35,0.08)',
                          color: item.isPublic ? '#1a7040' : '#c02010',
                          textTransform: 'uppercase', letterSpacing: '0.06em',
                        }}>{item.isPublic ? 'Yes' : 'No'}</span>
                      </div>
                      <div style={{ fontSize: '10px', color: '#555070', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.06em' }}>
                        {item.isPublic ? 'Public' : 'Internal'}
                      </div>
                    </div>
                    <ProgressBar value={pct} max={100} color={item.isPublic ? '#2E2EFF' : '#555070'} height={2} />
                  </div>
                )
              })}

              {/* Total row */}
              <div style={{ padding: '14px 20px', background: '#100d24', borderTop: '1px solid #1e1a32', display: 'grid', gridTemplateColumns: '2fr 2fr 120px 100px 60px 80px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total</div>
                <div />
                <div style={{ fontSize: '13px', color: '#C8FF6B', fontWeight: 700 }}>{fmt(totalAlloc)}</div>
                <div style={{ fontSize: '12px', color: '#8C8C88' }}>100%</div>
                <div /><div />
              </div>
            </div>
          </div>

          {/* Unlocks */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">What This Scenario Unlocks</SectionLabel></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {scenario.unlocks.map((u, i) => (
                <div key={i} style={{ padding: '16px 20px', border: '1px solid rgba(200,255,107,0.15)', borderRadius: '4px', background: 'rgba(200,255,107,0.04)', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#C8FF6B', fontWeight: 700, fontSize: '14px', flexShrink: 0, lineHeight: 1.2 }}>→</span>
                  <span style={{ fontSize: '12px', color: '#8C8C88', lineHeight: 1.5 }}>{u}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scenario comparison */}
          <div>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">All Scenarios Comparison</SectionLabel></div>
            <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32' }}>
                {['Scenario', 'Target', 'Monthly burn', 'Runway'].map(h => (
                  <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                ))}
              </div>
              {budgetScenarios.map((s, i) => {
                const runway = Math.round(s.totalAmount / s.monthlyBurn)
                const isActive = s.id === activeId
                return (
                  <div
                    key={s.id}
                    onClick={() => setActiveId(s.id)}
                    style={{
                      display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
                      padding: '14px 20px', borderBottom: i < budgetScenarios.length - 1 ? '1px solid #1a172e' : 'none',
                      background: isActive ? 'rgba(46,46,255,0.05)' : 'transparent',
                      cursor: 'pointer', transition: 'background 0.15s',
                      borderLeft: isActive ? '2px solid #2E2EFF' : '2px solid transparent',
                    }}
                  >
                    <div style={{ fontSize: '13px', fontWeight: isActive ? 700 : 500, color: isActive ? '#ffffff' : '#8C8C88' }}>{s.name}</div>
                    <div style={{ fontSize: '13px', color: '#C8FF6B', fontWeight: 600 }}>{fmt(s.totalAmount)}</div>
                    <div style={{ fontSize: '12px', color: '#8C8C88' }}>{fmt(s.monthlyBurn)}/mo</div>
                    <div style={{ fontSize: '12px', color: '#8C8C88' }}>{runway} months</div>
                  </div>
                )
              })}
            </div>
          </div>

        </ContentWrap>
      </div>
    </div>
  )
}
