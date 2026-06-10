import { leads } from '@/data/leads'
import { PageHeaderDark, ContentWrap, SectionLabel, DemoNotice } from '@/components/capital/UI'
import type { LeadStatus } from '@/data/types'
import { calculateWeightedPipeline, calculateTotalPipeline, calculateClosedAmount, calculateGapToTarget, formatNOK } from '@/lib/capital-calculations'

const TARGET = 3000000

const columns: { status: LeadStatus; label: string }[] = [
  { status: 'research', label: 'Research' },
  { status: 'warm-intro-needed', label: 'Warm intro' },
  { status: 'ready-to-contact', label: 'Ready' },
  { status: 'contacted', label: 'Contacted' },
  { status: 'meeting-booked', label: 'Meeting' },
  { status: 'proposal-sent', label: 'Proposal' },
  { status: 'negotiation', label: 'Negotiation' },
  { status: 'closed-won', label: 'Closed ✓' },
]

const relationshipColor: Record<string, string> = {
  trusted: '#C8FF6B',
  strong: '#3AE86F',
  warm: '#FFB830',
  cold: '#8C8C88',
  none: '#555070',
}

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  return `${(n / 1000).toFixed(0)}k`
}

export default function PipelinePage() {
  const totalPipeline = calculateTotalPipeline(leads)
  const weightedPipeline = calculateWeightedPipeline(leads)
  const closedAmount = calculateClosedAmount(leads)
  const gap = calculateGapToTarget(TARGET, closedAmount)

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Pipeline"
        title="Funding Pipeline"
        subtitle="All leads by stage. Weighted pipeline uses probability × ask amount. All data is demo."
      />

      {/* Summary metrics */}
      <div style={{ borderBottom: '1px solid #1e1a32', padding: '20px 0', background: '#0D0A1E' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
            {[
              { label: 'Total pipeline', value: formatNOK(totalPipeline) },
              { label: 'Weighted pipeline', value: formatNOK(weightedPipeline) },
              { label: 'Closed', value: formatNOK(closedAmount), accent: true },
              { label: 'Gap to 3M target', value: formatNOK(gap), warn: true },
              { label: 'Active leads', value: String(leads.filter(l => !['closed-won','closed-lost'].includes(l.status)).length) },
              { label: 'Hot (≥40% prob)', value: String(leads.filter(l => l.probability >= 40).length) },
            ].map(m => (
              <div key={m.label} style={{
                padding: '16px 18px',
                border: `1px solid ${m.accent ? 'rgba(200,255,107,0.2)' : m.warn ? 'rgba(255,80,35,0.2)' : '#1e1a32'}`,
                borderRadius: '4px',
                background: m.accent ? 'rgba(200,255,107,0.04)' : m.warn ? 'rgba(255,80,35,0.04)' : '#100d24',
              }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '20px', fontWeight: 500, letterSpacing: '-0.03em', color: m.accent ? '#C8FF6B' : m.warn ? '#ff6b50' : '#ffffff' }}>{m.value}</div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </div>

      <div style={{ padding: '24px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap maxWidth="100%">
          <div style={{ padding: '0 48px' }}>
            <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <SectionLabel color="#C8FF6B">Pipeline Board</SectionLabel>
              <DemoNotice message="Demo pipeline. Not confirmed commitments." />
            </div>

            {/* Kanban board */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(8, minmax(200px, 1fr))',
              gap: '12px',
              overflowX: 'auto',
              paddingBottom: '24px',
            }}>
              {columns.map(col => {
                const colLeads = leads.filter(l => l.status === col.status)
                const colTotal = colLeads.reduce((a, l) => a + l.askAmount, 0)
                const colWeighted = colLeads.reduce((a, l) => a + l.askAmount * (l.probability / 100), 0)

                return (
                  <div key={col.status} style={{ minWidth: '200px' }}>
                    {/* Column header */}
                    <div style={{
                      padding: '10px 12px', background: '#100d24', borderRadius: '4px 4px 0 0',
                      border: '1px solid #1e1a32', borderBottom: 'none',
                      marginBottom: '0',
                    }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C8FF6B', marginBottom: '4px' }}>{col.label}</div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <span style={{ fontSize: '10px', color: '#555070' }}>{colLeads.length} leads</span>
                        {colTotal > 0 && (
                          <span style={{ fontSize: '10px', color: '#555070' }}>{fmt(colTotal)} NOK</span>
                        )}
                      </div>
                    </div>

                    {/* Cards */}
                    <div style={{
                      border: '1px solid #1e1a32', borderTop: 'none', borderRadius: '0 0 4px 4px',
                      minHeight: '200px', background: '#0a0818',
                    }}>
                      {colLeads.length === 0 ? (
                        <div style={{ padding: '20px 12px', textAlign: 'center' }}>
                          <div style={{ fontSize: '11px', color: '#2a2540' }}>—</div>
                        </div>
                      ) : (
                        colLeads.map((lead, i) => {
                          const rc = relationshipColor[lead.relationshipStrength]
                          const weighted = lead.askAmount * (lead.probability / 100)
                          return (
                            <div key={lead.id} style={{
                              margin: '8px', padding: '12px',
                              background: '#100d24', borderRadius: '3px',
                              border: '1px solid #1e1a32',
                              borderLeft: `2px solid ${rc}`,
                            }}>
                              <div style={{ fontSize: '12px', fontWeight: 600, color: '#ffffff', marginBottom: '2px', lineHeight: 1.3 }}>{lead.name}</div>
                              <div style={{ fontSize: '10px', color: '#555070', marginBottom: '8px' }}>{lead.organisation}</div>

                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                <span style={{ fontSize: '11px', color: '#C8FF6B', fontWeight: 600 }}>{fmt(lead.askAmount)} NOK</span>
                                <span style={{ fontSize: '10px', color: '#555070' }}>{lead.probability}%</span>
                              </div>

                              <div style={{ marginBottom: '6px' }}>
                                <span style={{ fontSize: '9px', color: '#555070', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>Weighted: </span>
                                <span style={{ fontSize: '10px', color: '#8C8C88' }}>{fmt(weighted)} NOK</span>
                              </div>

                              <div style={{ fontSize: '9px', color: '#555070', marginBottom: '6px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em' }}>
                                {lead.packageFit}
                              </div>

                              <div style={{ fontSize: '10px', color: '#6b6885', lineHeight: 1.4, borderTop: '1px solid #1a172e', paddingTop: '6px' }}>
                                → {lead.nextAction}
                              </div>

                              {lead.deadline && (
                                <div style={{ fontSize: '9px', color: '#555070', marginTop: '4px' }}>Due: {lead.deadline}</div>
                              )}
                            </div>
                          )
                        })
                      )}
                    </div>

                    {/* Column footer */}
                    {colWeighted > 0 && (
                      <div style={{ padding: '6px 12px', borderTop: '1px solid #1e1a32', background: 'rgba(200,255,107,0.03)', borderRadius: '0 0 4px 4px' }}>
                        <span style={{ fontSize: '9px', color: '#C8FF6B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Weighted: {fmt(colWeighted)} NOK</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Pipeline table summary */}
            <div style={{ marginTop: '40px' }}>
              <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Pipeline by Stage — Summary</SectionLabel></div>
              <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 60px 120px 120px 80px', padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32' }}>
                  {['Stage', 'Leads', 'Total ask', 'Weighted', 'Share'].map(h => (
                    <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                  ))}
                </div>
                {columns.map((col, i) => {
                  const colLeads = leads.filter(l => l.status === col.status)
                  const colTotal = colLeads.reduce((a, l) => a + l.askAmount, 0)
                  const colWeighted = colLeads.reduce((a, l) => a + l.askAmount * (l.probability / 100), 0)
                  const share = totalPipeline > 0 ? Math.round((colTotal / totalPipeline) * 100) : 0
                  if (colLeads.length === 0) return null
                  return (
                    <div key={col.status} style={{
                      display: 'grid', gridTemplateColumns: '1.5fr 60px 120px 120px 80px',
                      padding: '12px 20px', borderBottom: i < columns.length - 1 ? '1px solid #1a172e' : 'none', alignItems: 'center',
                    }}>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#ffffff' }}>{col.label}</div>
                      <div style={{ fontSize: '12px', color: '#8C8C88' }}>{colLeads.length}</div>
                      <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 600 }}>{fmt(colTotal)} NOK</div>
                      <div style={{ fontSize: '12px', color: '#8C8C88' }}>{fmt(colWeighted)} NOK</div>
                      <div style={{ fontSize: '12px', color: '#555070' }}>{share}%</div>
                    </div>
                  )
                })}
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 60px 120px 120px 80px', padding: '12px 20px', background: '#100d24', borderTop: '1px solid #1e1a32' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total</div>
                  <div style={{ fontSize: '12px', color: '#8C8C88' }}>{leads.length}</div>
                  <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 700 }}>{fmt(totalPipeline)} NOK</div>
                  <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 700 }}>{fmt(weightedPipeline)} NOK</div>
                  <div style={{ fontSize: '12px', color: '#8C8C88' }}>100%</div>
                </div>
              </div>
            </div>
          </div>
        </ContentWrap>
      </div>
    </div>
  )
}
