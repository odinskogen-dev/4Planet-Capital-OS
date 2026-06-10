import { fundingPackages } from '@/data/packages'
import { PageHeaderDark, ContentWrap, StatusBadge, SectionLabel } from '@/components/capital/UI'

function readinessType(r: string): 'green' | 'blue' | 'yellow' | 'red' | 'grey' {
  if (r === 'live') return 'green'
  if (r === 'ready') return 'blue'
  if (r === 'needs-legal') return 'yellow'
  if (r === 'archived') return 'grey'
  return 'grey'
}

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  return `${(n / 1000).toFixed(0)}k`
}

export default function OSPackagesPage() {
  const ready = fundingPackages.filter(p => p.readiness === 'ready' || p.readiness === 'live').length
  const totalRangeMax = fundingPackages.reduce((a, p) => a + p.amountMax, 0)

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Packages"
        title="Package Manager"
        subtitle="Internal view of all funding packages. Manage readiness, visibility and linked missions."
      />

      {/* Stats strip */}
      <div style={{ borderBottom: '1px solid #1e1a32', padding: '20px 0', background: '#0D0A1E' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
            {[
              { label: 'Total packages', value: String(fundingPackages.length) },
              { label: 'Ready / live', value: String(ready) },
              { label: 'Public', value: String(fundingPackages.filter(p => p.isPublic).length) },
              { label: 'Max total range', value: `${fmt(totalRangeMax)} NOK` },
            ].map(m => (
              <div key={m.label} style={{ padding: '14px 18px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </div>

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {/* Table view */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">All Packages</SectionLabel></div>
            <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '2fr 1.2fr 1.2fr 80px 80px 80px 1.5fr',
                padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32',
              }}>
                {['Package', 'Amount range', 'Target funder', 'Readiness', 'Public', 'Missions', 'Delivers'].map(h => (
                  <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                ))}
              </div>

              {fundingPackages.map((p, i) => (
                <div key={p.id} style={{
                  display: 'grid', gridTemplateColumns: '2fr 1.2fr 1.2fr 80px 80px 80px 1.5fr',
                  padding: '14px 20px', borderBottom: i < fundingPackages.length - 1 ? '1px solid #1a172e' : 'none',
                  alignItems: 'start',
                }}>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', marginBottom: '2px' }}>{p.name}</div>
                    <div style={{ fontSize: '10px', color: '#555070' }}>#{p.id}</div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 600 }}>
                    {fmt(p.amountMin)}–{fmt(p.amountMax)} NOK
                  </div>
                  <div style={{ fontSize: '11px', color: '#8C8C88', lineHeight: 1.4 }}>{p.targetFunder}</div>
                  <div><StatusBadge status={p.readiness} type={readinessType(p.readiness)} /></div>
                  <div>
                    <span style={{
                      fontSize: '10px', fontWeight: 700, padding: '3px 7px', borderRadius: '2px',
                      background: p.isPublic ? 'rgba(58,232,111,0.1)' : 'rgba(255,80,35,0.08)',
                      color: p.isPublic ? '#1a7040' : '#c02010',
                    }}>{p.isPublic ? 'Yes' : 'No'}</span>
                  </div>
                  <div style={{ fontSize: '11px', color: '#8C8C88' }}>{p.relevantMissions.length} linked</div>
                  <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.4 }}>{p.reportingOutput}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Detail cards */}
          <div>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Package Detail</SectionLabel></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '16px' }}>
              {fundingPackages.map(p => (
                <div key={p.id} style={{ padding: '24px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>{p.name}</div>
                      <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 600 }}>
                        {fmt(p.amountMin)} — {fmt(p.amountMax)} NOK
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <StatusBadge status={p.readiness} type={readinessType(p.readiness)} />
                      {!p.isPublic && (
                        <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '3px 7px', borderRadius: '2px', background: 'rgba(255,80,35,0.08)', color: '#c02010', border: '1px solid rgba(255,80,35,0.15)' }}>Internal</span>
                      )}
                    </div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>What it funds</div>
                    <div style={{ fontSize: '12px', color: '#8C8C88', lineHeight: 1.5 }}>{p.whatItFunds}</div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Partner receives</div>
                    {p.partnerReceives.map(r => (
                      <div key={r} style={{ fontSize: '11px', color: '#6b6885', padding: '4px 0', borderBottom: '1px solid #1a172e', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                        <span style={{ color: '#C8FF6B', marginTop: '1px', flexShrink: 0 }}>—</span>
                        {r}
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Reporting output</div>
                    <div style={{ fontSize: '11px', color: '#8C8C88' }}>{p.reportingOutput}</div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Target funder</div>
                    <div style={{ fontSize: '11px', color: '#8C8C88' }}>{p.targetFunder}</div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Linked missions</div>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {p.relevantMissions.map(m => (
                        <span key={m} style={{ fontSize: '10px', color: '#8C8C88', padding: '2px 7px', border: '1px solid #1e1a32', borderRadius: '2px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.06em' }}>{m}</span>
                      ))}
                    </div>
                  </div>

                  {p.notes && (
                    <div style={{ padding: '10px 12px', background: 'rgba(200,255,107,0.04)', border: '1px solid rgba(200,255,107,0.1)', borderRadius: '3px', marginBottom: '12px' }}>
                      <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.5 }}>{p.notes}</div>
                    </div>
                  )}

                  <div style={{ padding: '10px 12px', background: 'rgba(46,46,255,0.06)', border: '1px solid rgba(46,46,255,0.15)', borderRadius: '3px' }}>
                    <div style={{ fontSize: '10px', color: '#6060ff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Suggested next step</div>
                    <div style={{ fontSize: '11px', color: '#8C8C88' }}>{p.suggestedNextStep}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </ContentWrap>
      </div>
    </div>
  )
}
