import { missions } from '@/data/missions'
import { PageHeader, SectionLabel, DomainBadge, PriorityBadge, StatusBadge, ContentWrap } from '@/components/capital/UI'
import { formatNOK } from '@/lib/capital-calculations'
import type { Mission } from '@/data/types'

const domains = ['OCE4N_', 'E4RTH_', 'S4PIENS_', '4CULTURE_'] as const

const statusColor = (s: string) => {
  if (s === 'active') return 'green'
  if (s === 'planning') return 'blue'
  if (s === 'funded') return 'green'
  if (s === 'concept') return 'grey'
  return 'grey'
}

function MissionRow({ m }: { m: Mission }) {
  return (
    <div style={{
      padding: '24px 0', borderBottom: '1px solid #E4E4E0',
      display: 'grid', gridTemplateColumns: '200px 1fr 140px 130px 100px', gap: '24px', alignItems: 'start',
    }}>
      <div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {m.flagship && <PriorityBadge priority="flagship" />}
          <span style={{ fontSize: '1rem', fontWeight: 600, color: '#0A0A0A', letterSpacing: '-0.01em' }}>{m.name}</span>
          <DomainBadge domain={m.domain} />
        </div>
      </div>
      <div>
        <p style={{ fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 500, marginBottom: '4px', lineHeight: 1.4 }}>{m.tagline}</p>
        <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.55 }}>{m.statement}</p>
        {m.impactUnit && (
          <div style={{ marginTop: '8px' }}>
            <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88' }}>Impact unit: </span>
            <span style={{ fontSize: '10px', color: '#4A4A46' }}>{m.impactUnit}</span>
          </div>
        )}
      </div>
      <div>
        <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>Sponsor fit</div>
        <p style={{ fontSize: '0.75rem', color: '#4A4A46', lineHeight: 1.5 }}>{m.sponsorFit}</p>
      </div>
      <div>
        <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '6px' }}>Funding need</div>
        <span style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#0A0A0A' }}>{formatNOK(m.fundingNeed)}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
        <StatusBadge status={m.status} type={statusColor(m.status) as 'green' | 'blue' | 'grey'} />
        {m.priority !== 'flagship' && <PriorityBadge priority={m.priority} />}
      </div>
    </div>
  )
}

export default function MissionsPage() {
  const total = missions.reduce((s, m) => s + m.fundingNeed, 0)

  return (
    <div>
      <PageHeader
        label="4PLANET_ / Missions"
        title="16 missions. 4 domains."
        subtitle="Each mission is a fundable programme with verified partners, measurable impact units and sponsor reporting."
      />

      {/* Summary bar */}
      <div style={{ borderBottom: '1px solid #E4E4E0', background: '#F8F8F6' }}>
        <ContentWrap>
          <div style={{ padding: '24px 0', display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            {[
              { label: 'Total missions', value: '16' },
              { label: 'Flagship missions', value: '4' },
              { label: 'Active / planning', value: `${missions.filter(m => ['active', 'planning'].includes(m.status)).length}` },
              { label: 'Total funding horizon', value: formatNOK(total) },
              { label: 'Domains', value: '4' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 500, letterSpacing: '-0.02em', color: '#0A0A0A' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </div>

      {/* Missions by domain */}
      {domains.map(domain => {
        const domainMissions = missions.filter(m => m.domain === domain)
        return (
          <section key={domain} style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
            <ContentWrap>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '40px' }}>
                <DomainBadge domain={domain} />
                <span style={{ fontSize: '0.875rem', color: '#8C8C88' }}>{domainMissions.length} missions</span>
              </div>
              {/* Table header */}
              <div style={{
                display: 'grid', gridTemplateColumns: '200px 1fr 140px 130px 100px', gap: '24px',
                padding: '0 0 12px', borderBottom: '2px solid #0A0A0A',
              }}>
                {['Mission', 'Description + Impact unit', 'Sponsor fit', 'Funding need', 'Status'].map(h => (
                  <div key={h} style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88' }}>{h}</div>
                ))}
              </div>
              {domainMissions.map(m => <MissionRow key={m.id} m={m} />)}
            </ContentWrap>
          </section>
        )
      })}
    </div>
  )
}
