import { missions } from '@/data/missions'
import { fundingPackages } from '@/data/packages'
import { leads } from '@/data/leads'
import { PageHeaderDark, ContentWrap, SectionLabel, DomainBadge, PriorityBadge, StatusBadge, ProgressBar } from '@/components/capital/UI'
import type { Domain } from '@/data/types'

function fmt(n: number) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M NOK`
  return `${(n / 1000).toFixed(0)}k NOK`
}

function statusType(s: string): 'green' | 'blue' | 'yellow' | 'grey' {
  if (s === 'funded' || s === 'complete') return 'green'
  if (s === 'active') return 'blue'
  if (s === 'planning') return 'yellow'
  return 'grey'
}

const domains: Domain[] = ['OCE4N_', 'E4RTH_', 'S4PIENS_', '4CULTURE_']

const totalFundingNeed = missions.reduce((a, m) => a + m.fundingNeed, 0)
const totalSecured = missions.reduce((a, m) => a + m.securedFunding, 0)
const flagshipMissions = missions.filter(m => m.flagship)

export default function OSMissionsPage() {
  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Missions"
        title="Mission Funding Dashboard"
        subtitle="Internal view of all 16 missions. Track funding progress, sponsor fit, and linked leads."
      />

      {/* Top metrics */}
      <div style={{ borderBottom: '1px solid #1e1a32', padding: '20px 0', background: '#0D0A1E' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
            {[
              { label: 'Total missions', value: String(missions.length) },
              { label: 'Flagship', value: String(flagshipMissions.length) },
              { label: 'Total funding need', value: fmt(totalFundingNeed) },
              { label: 'Secured', value: fmt(totalSecured), accent: true },
              { label: 'Gap', value: fmt(totalFundingNeed - totalSecured) },
              { label: 'Active', value: String(missions.filter(m => m.status === 'active').length) },
            ].map(m => (
              <div key={m.label} style={{
                padding: '16px 18px', border: `1px solid ${m.accent ? 'rgba(200,255,107,0.2)' : '#1e1a32'}`,
                borderRadius: '4px', background: m.accent ? 'rgba(200,255,107,0.04)' : '#100d24',
              }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '20px', fontWeight: 500, color: m.accent ? '#C8FF6B' : '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </div>

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {/* Flagship highlight */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Flagship Missions — Priority Focus</SectionLabel></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
              {flagshipMissions.map(m => {
                const gap = m.fundingNeed - m.securedFunding
                const pct = m.securedFunding > 0 ? Math.round((m.securedFunding / m.fundingNeed) * 100) : 0
                const linkedLeads = leads.filter(l => l.packageFit.toLowerCase().includes(m.id) || l.notes.toLowerCase().includes(m.name.toLowerCase().replace('_', ''))).length

                return (
                  <div key={m.id} style={{
                    padding: '24px', border: '1px solid rgba(200,255,107,0.2)', borderRadius: '4px',
                    background: 'rgba(200,255,107,0.03)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#C8FF6B', letterSpacing: '0.04em', marginBottom: '4px' }}>{m.name}</div>
                        <DomainBadge domain={m.domain} />
                      </div>
                      <PriorityBadge priority={m.priority} />
                    </div>

                    <div style={{ fontSize: '12px', color: '#8C8C88', lineHeight: 1.5, marginBottom: '16px' }}>{m.tagline}</div>

                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '10px', color: '#555070', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em' }}>Funding progress</span>
                        <span style={{ fontSize: '10px', color: '#C8FF6B', fontWeight: 700 }}>{pct}%</span>
                      </div>
                      <ProgressBar value={m.securedFunding} max={m.fundingNeed} color="#C8FF6B" height={3} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                        <span style={{ fontSize: '10px', color: '#555070' }}>{fmt(m.securedFunding)} secured</span>
                        <span style={{ fontSize: '10px', color: '#555070' }}>{fmt(m.fundingNeed)} need</span>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                      <div style={{ padding: '10px 12px', background: 'rgba(255,80,35,0.06)', border: '1px solid rgba(255,80,35,0.15)', borderRadius: '3px' }}>
                        <div style={{ fontSize: '9px', color: '#555070', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '4px' }}>Funding gap</div>
                        <div style={{ fontSize: '13px', color: '#ff6b50', fontWeight: 600 }}>{fmt(gap)}</div>
                      </div>
                      <div style={{ padding: '10px 12px', background: 'rgba(46,46,255,0.05)', border: '1px solid rgba(46,46,255,0.15)', borderRadius: '3px' }}>
                        <div style={{ fontSize: '9px', color: '#555070', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '4px' }}>Linked leads</div>
                        <div style={{ fontSize: '13px', color: '#6060ff', fontWeight: 600 }}>{linkedLeads}</div>
                      </div>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontSize: '10px', color: '#555070', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '4px' }}>Sponsor fit</div>
                      <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.4 }}>{m.sponsorFit}</div>
                    </div>

                    {m.impactUnit && (
                      <div style={{ padding: '8px 12px', background: 'rgba(200,255,107,0.06)', borderRadius: '3px', border: '1px solid rgba(200,255,107,0.1)' }}>
                        <div style={{ fontSize: '10px', color: '#C8FF6B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>Impact unit</div>
                        <div style={{ fontSize: '11px', color: '#8C8C88' }}>{m.impactUnit}</div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* All missions by domain */}
          {domains.map(domain => {
            const domainMissions = missions.filter(m => m.domain === domain)
            return (
              <div key={domain} style={{ marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #1e1a32' }}>
                  <DomainBadge domain={domain} />
                  <span style={{ fontSize: '10px', color: '#555070' }}>{domainMissions.length} missions</span>
                  <span style={{ fontSize: '10px', color: '#555070' }}>
                    {fmt(domainMissions.reduce((a, m) => a + m.fundingNeed, 0))} total need
                  </span>
                </div>

                <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    display: 'grid', gridTemplateColumns: '1.5fr 60px 1.5fr 120px 100px 140px 80px',
                    padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32',
                  }}>
                    {['Mission', 'Priority', 'Sponsor fit', 'Funding need', 'Secured', 'Progress', 'Status'].map(h => (
                      <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                    ))}
                  </div>

                  {domainMissions.map((m, i) => {
                    const pct = m.securedFunding > 0 ? Math.round((m.securedFunding / m.fundingNeed) * 100) : 0
                    return (
                      <div key={m.id} style={{
                        display: 'grid', gridTemplateColumns: '1.5fr 60px 1.5fr 120px 100px 140px 80px',
                        padding: '14px 20px', borderBottom: i < domainMissions.length - 1 ? '1px solid #1a172e' : 'none',
                        alignItems: 'center',
                      }}>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: m.flagship ? '#C8FF6B' : '#ffffff', marginBottom: '2px' }}>{m.name}</div>
                          <div style={{ fontSize: '10px', color: '#555070', lineHeight: 1.4 }}>{m.tagline}</div>
                        </div>
                        <div><PriorityBadge priority={m.priority} /></div>
                        <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.4, paddingRight: '16px' }}>{m.sponsorFit}</div>
                        <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 600 }}>{fmt(m.fundingNeed)}</div>
                        <div style={{ fontSize: '12px', color: m.securedFunding > 0 ? '#3AE86F' : '#555070' }}>
                          {m.securedFunding > 0 ? fmt(m.securedFunding) : '—'}
                        </div>
                        <div>
                          <ProgressBar value={m.securedFunding} max={m.fundingNeed} color="#C8FF6B" height={3} />
                          <div style={{ fontSize: '10px', color: '#555070', marginTop: '3px' }}>{pct}%</div>
                        </div>
                        <div><StatusBadge status={m.status} type={statusType(m.status)} /></div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}

        </ContentWrap>
      </div>
    </div>
  )
}
