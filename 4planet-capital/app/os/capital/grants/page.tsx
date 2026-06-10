import { grants } from '@/data/grants'
import { PageHeaderDark, ContentWrap, StatusBadge, DemoNotice, SectionLabel } from '@/components/capital/UI'

function statusType(s: string): 'green' | 'blue' | 'yellow' | 'red' | 'grey' {
  if (s === 'won') return 'green'
  if (s === 'submitted' || s === 'draft') return 'blue'
  if (s === 'needs-review' || s === 'eligible' || s === 'follow-up') return 'yellow'
  if (s === 'rejected') return 'red'
  return 'grey'
}

function fitColor(fit: string) {
  if (fit === 'strong') return { bg: 'rgba(58,232,111,0.1)', color: '#1a7040' }
  if (fit === 'medium') return { bg: 'rgba(255,200,50,0.1)', color: '#7a5000' }
  return { bg: 'rgba(255,80,35,0.1)', color: '#c02010' }
}

const totalEstimate = grants.reduce((a, g) => a + (g.amountMin + g.amountMax) / 2, 0)
const weightedEstimate = grants.reduce((a, g) => a + ((g.amountMin + g.amountMax) / 2) * (g.probability / 100), 0)

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)} MNOK`
  return `${(n / 1000).toFixed(0)}k NOK`
}

export default function GrantsPage() {
  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Grants"
        title="Grant Pipeline"
        subtitle="Public and institutional funding opportunities. All entries are demo data and do not confirm eligibility."
      />

      {/* Metrics */}
      <div style={{ background: '#0D0A1E', borderBottom: '1px solid #1e1a32', padding: '24px 0' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
            {[
              { label: 'Grants tracked', value: String(grants.length) },
              { label: 'Total potential', value: fmt(totalEstimate) },
              { label: 'Weighted estimate', value: fmt(weightedEstimate) },
              { label: 'Strong fit', value: String(grants.filter(g => g.fit === 'strong').length) },
              { label: 'Draft / active', value: String(grants.filter(g => ['draft', 'submitted', 'follow-up'].includes(g.status)).length) },
              { label: 'Needs action', value: String(grants.filter(g => g.status === 'needs-review').length) },
            ].map(m => (
              <div key={m.label} style={{ padding: '16px 20px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </div>

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>
          <div style={{ marginBottom: '24px' }}>
            <DemoNotice message="Demo grant pipeline. Eligibility not confirmed. Deadlines may have changed." />
          </div>

          {/* Table */}
          <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
            {/* Header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1.5fr 80px 100px 120px 100px 80px 1.5fr',
              gap: '0', padding: '10px 20px',
              background: '#100d24', borderBottom: '1px solid #1e1a32',
            }}>
              {['Grant', 'Organisation', 'Category', 'Amount range', 'Deadline', 'Status', 'Fit', 'Next task'].map(h => (
                <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
              ))}
            </div>

            {grants.map((g, i) => {
              const fc = fitColor(g.fit)
              return (
                <div key={g.id} style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1.5fr 80px 100px 120px 100px 80px 1.5fr',
                  gap: '0', padding: '14px 20px',
                  borderBottom: i < grants.length - 1 ? '1px solid #1a172e' : 'none',
                  alignItems: 'start',
                }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', marginBottom: '2px' }}>{g.name}</div>
                    <div style={{ fontSize: '11px', color: '#555070' }}>p={g.probability}%</div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#8C8C88' }}>{g.organisation}</div>
                  <div style={{ fontSize: '11px', color: '#8C8C88', textTransform: 'capitalize' }}>{g.category}</div>
                  <div style={{ fontSize: '12px', color: '#C8FF6B' }}>
                    {fmt(g.amountMin)}–{fmt(g.amountMax)}
                  </div>
                  <div style={{ fontSize: '11px', color: g.deadline ? '#8C8C88' : '#555070' }}>
                    {g.deadline || '—'}
                  </div>
                  <div><StatusBadge status={g.status} type={statusType(g.status)} /></div>
                  <div>
                    <span style={{
                      fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                      padding: '3px 7px', borderRadius: '2px',
                      background: fc.bg, color: fc.color,
                    }}>{g.fit}</span>
                  </div>
                  <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.5 }}>{g.nextTask}</div>
                </div>
              )
            })}
          </div>

          {/* Expanded cards */}
          <div style={{ marginTop: '48px' }}>
            <div style={{ marginBottom: '20px' }}><SectionLabel color="#C8FF6B">Grant Details</SectionLabel></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '16px' }}>
              {grants.map(g => {
                const fc = fitColor(g.fit)
                return (
                  <div key={g.id} style={{
                    padding: '24px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>{g.name}</div>
                        <div style={{ fontSize: '11px', color: '#555070' }}>{g.organisation}</div>
                      </div>
                      <span style={{
                        fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                        padding: '3px 8px', borderRadius: '2px', background: fc.bg, color: fc.color,
                      }}>{g.fit} fit</span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                      <StatusBadge status={g.status} type={statusType(g.status)} />
                      <span style={{ fontSize: '10px', color: '#555070', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em', padding: '3px 8px', border: '1px solid #1e1a32', borderRadius: '2px' }}>{g.category}</span>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Amount range</div>
                      <div style={{ fontSize: '13px', color: '#C8FF6B', fontWeight: 600 }}>{fmt(g.amountMin)} — {fmt(g.amountMax)}</div>
                    </div>

                    {g.deadline && (
                      <div style={{ marginBottom: '12px' }}>
                        <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Deadline</div>
                        <div style={{ fontSize: '13px', color: '#8C8C88' }}>{g.deadline}</div>
                      </div>
                    )}

                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Required documents</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {g.requiredDocuments.map(d => (
                          <span key={d} style={{ fontSize: '10px', color: '#8C8C88', padding: '2px 7px', border: '1px solid #1e1a32', borderRadius: '2px' }}>{d}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ padding: '12px', background: 'rgba(200,255,107,0.04)', borderRadius: '3px', border: '1px solid rgba(200,255,107,0.1)', marginBottom: '12px' }}>
                      <div style={{ fontSize: '10px', color: '#C8FF6B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Next task</div>
                      <div style={{ fontSize: '12px', color: '#8C8C88', lineHeight: 1.5 }}>{g.nextTask}</div>
                    </div>

                    <div style={{ fontSize: '11px', color: '#555070', lineHeight: 1.5, borderTop: '1px solid #1a172e', paddingTop: '12px' }}>{g.notes}</div>

                    <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', color: '#555070' }}>Linked: {g.linkedMission.toUpperCase()}</span>
                      <span style={{ fontSize: '10px', color: '#555070' }}>Probability: {g.probability}%</span>
                    </div>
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
