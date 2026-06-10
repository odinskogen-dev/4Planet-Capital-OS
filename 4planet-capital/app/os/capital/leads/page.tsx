import { leads } from '@/data/leads'
import { DemoNotice } from '@/components/capital/UI'
import { formatNOK, calculateWeightedPipeline } from '@/lib/capital-calculations'

const statusColor = (s: string) => {
  if (s === 'closed-won') return '#3AE86F'
  if (s === 'meeting-booked' || s === 'proposal-sent' || s === 'negotiation') return '#C8FF6B'
  if (s === 'contacted' || s === 'ready-to-contact') return '#3CD6CE'
  if (s === 'closed-lost') return '#4A4A46'
  return '#4A4A46'
}

const relColor = (r: string) => {
  if (r === 'trusted' || r === 'strong') return '#3AE86F'
  if (r === 'warm') return '#C8FF6B'
  return '#4A4A46'
}

export default function LeadsPage() {
  const weighted = calculateWeightedPipeline(leads)
  const totalAsk = leads.reduce((s, l) => s + l.askAmount, 0)

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '48px 0 32px', borderBottom: '1px solid #1e1a32' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8FF6B' }}>4PLANET OS_ / Leads</span>
          <h1 style={{ fontSize: '2rem', fontWeight: 500, letterSpacing: '-0.025em', color: '#ffffff', marginTop: '8px' }}>Lead CRM</h1>
          <div style={{ display: 'flex', gap: '32px', marginTop: '20px', flexWrap: 'wrap' }}>
            {[
              { label: 'Total leads', value: leads.length },
              { label: 'Total ask', value: formatNOK(totalAsk) },
              { label: 'Weighted', value: formatNOK(weighted) },
              { label: 'Warm/active', value: leads.filter(l => ['meeting-booked', 'proposal-sent', 'negotiation', 'contacted'].includes(l.status)).length },
            ].map((m, i) => (
              <div key={i}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4A4A46', marginBottom: '4px' }}>{m.label}</div>
                <div style={{ fontSize: '1.125rem', fontWeight: 500, color: '#C8FF6B' }}>{m.value}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '16px' }}><DemoNotice /></div>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px 48px' }}>
          {/* Header row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '180px 160px 110px 80px 80px 120px 100px 80px 180px',
            gap: '12px',
            padding: '0 0 12px',
            borderBottom: '1px solid #2a2540',
          }}>
            {['Name', 'Organisation', 'Type', 'Strength', 'Intro', 'Package fit', 'Ask', 'Prob', 'Status / next'].map(h => (
              <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4A4A46' }}>{h}</div>
            ))}
          </div>

          {leads.map(lead => (
            <div key={lead.id} style={{
              display: 'grid',
              gridTemplateColumns: '180px 160px 110px 80px 80px 120px 100px 80px 180px',
              gap: '12px',
              padding: '14px 0',
              borderBottom: '1px solid #16132a',
              alignItems: 'start',
            }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#ffffff', lineHeight: 1.3 }}>{lead.name}</div>
              <div style={{ fontSize: '0.75rem', color: '#8C8C88', lineHeight: 1.4 }}>{lead.organisation}</div>
              <div>
                <span style={{
                  fontSize: '9px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                  padding: '3px 7px', borderRadius: '2px',
                  background: 'rgba(46,46,255,0.15)', color: '#8cb4ff',
                }}>{lead.type.replace(/-/g, ' ')}</span>
              </div>
              <div>
                <span style={{
                  fontSize: '10px', fontWeight: 700,
                  color: relColor(lead.relationshipStrength),
                }}>{lead.relationshipStrength}</span>
              </div>
              <div>
                <span style={{ fontSize: '10px', fontWeight: 700, color: lead.warmIntro ? '#3AE86F' : '#4A4A46' }}>
                  {lead.warmIntro ? '✓ Yes' : '—'}
                </span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#8C8C88', lineHeight: 1.4 }}>{lead.packageFit}</div>
              <div style={{ fontSize: '0.8125rem', fontWeight: 500, color: '#ffffff', fontVariantNumeric: 'tabular-nums' }}>
                {lead.askAmount > 0 ? formatNOK(lead.askAmount) : '—'}
              </div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: lead.probability >= 30 ? '#C8FF6B' : '#8C8C88' }}>
                {lead.probability}%
              </div>
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: statusColor(lead.status), marginBottom: '4px' }}>
                  {lead.status.replace(/-/g, ' ')}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#4A4A46', lineHeight: 1.4 }}>{lead.nextAction}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
