import { leads } from '@/data/leads'
import { grants } from '@/data/grants'
import { DemoNotice, SectionLabel } from '@/components/capital/UI'
import {
  calculateWeightedPipeline,
  calculateTotalPipeline,
  calculateClosedAmount,
  formatNOK,
} from '@/lib/capital-calculations'
import Link from 'next/link'

const TARGET = 3000000

const osLinks = [
  { href: '/os/capital/pipeline', label: 'Pipeline', desc: 'Visual funding pipeline board' },
  { href: '/os/capital/leads', label: 'Leads', desc: `${leads.length} contacts tracked` },
  { href: '/os/capital/grants', label: 'Grants', desc: `${grants.length} opportunities` },
  { href: '/os/capital/missions', label: 'Missions', desc: '16 missions, 4 domains' },
  { href: '/os/capital/budget', label: 'Budget', desc: '5 scenario models' },
  { href: '/os/capital/proposals', label: 'Proposals', desc: '7 proposal templates' },
  { href: '/os/capital/reports', label: 'Reports', desc: '6 report frameworks' },
  { href: '/os/capital/documents', label: 'Documents', desc: '10 governance docs' },
  { href: '/os/capital/tasks', label: 'Tasks', desc: 'Internal task board' },
]

export default function OSDashboard() {
  const totalPipeline = calculateTotalPipeline(leads)
  const weighted = calculateWeightedPipeline(leads)
  const closed = calculateClosedAmount(leads)
  const gap = Math.max(0, TARGET - closed)

  const activeLeads = leads.filter(l => !['research', 'closed-lost', 'closed-won'].includes(l.status))
  const warmLeads = leads.filter(l => ['meeting-booked', 'proposal-sent', 'negotiation'].includes(l.status))
  const grantsActive = grants.filter(g => !['rejected', 'research'].includes(g.status))
  const meetingsBooked = leads.filter(l => l.status === 'meeting-booked')
  const nextDeadline = [...leads, ...grants]
    .filter(x => 'deadline' in x && x.deadline)
    .sort((a, b) => ((a as any).deadline || '').localeCompare((b as any).deadline || ''))[0]

  const metrics = [
    { label: 'Target capital', value: formatNOK(TARGET), sub: 'Strong first phase', accent: false },
    { label: 'Pipeline value', value: formatNOK(totalPipeline), sub: 'Active leads only', accent: false },
    { label: 'Weighted pipeline', value: formatNOK(weighted), sub: 'Amount × probability', accent: true },
    { label: 'Gap to target', value: formatNOK(gap), sub: `vs. ${formatNOK(TARGET)} target`, accent: false },
    { label: 'Active leads', value: String(activeLeads.length), sub: 'Post-research stage', accent: false },
    { label: 'Warm leads', value: String(warmLeads.length), sub: 'Meeting / proposal / negotiation', accent: false },
    { label: 'Grants in progress', value: String(grantsActive.length), sub: 'Eligible through follow-up', accent: false },
    { label: 'Meetings booked', value: String(meetingsBooked.length), sub: 'Confirmed conversations', accent: false },
    { label: 'Est. runway if closed', value: `12 mo`, sub: 'At 3 MNOK / 250k/mo burn', accent: false },
  ]

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '48px 0 40px', borderBottom: '1px solid #1e1a32' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8FF6B' }}>4PLANET OS_ / Capital Dashboard</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 500, letterSpacing: '-0.025em', color: '#ffffff' }}>
            Capital OS
          </h1>
          <div style={{ marginTop: '8px' }}>
            <DemoNotice message="Demo data for prototype planning. Not confirmed commitments." />
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div style={{ padding: '40px 0', borderBottom: '1px solid #1e1a32' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#1e1a32' }}>
            {metrics.map((m, i) => (
              <div key={i} style={{ padding: '24px 28px', background: '#0D0A1E' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4A4A46', marginBottom: '8px' }}>{m.label}</div>
                <div style={{
                  fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.025em',
                  color: m.accent ? '#C8FF6B' : '#ffffff', lineHeight: 1,
                }}>{m.value}</div>
                <div style={{ fontSize: '11px', color: '#4A4A46', marginTop: '6px' }}>{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pipeline status */}
      <div style={{ padding: '40px 0', borderBottom: '1px solid #1e1a32' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8FF6B' }}>Pipeline by stage</span>
          </div>
          <div style={{ display: 'flex', gap: '0', background: '#1e1a32', padding: '1px', flexWrap: 'wrap' }}>
            {[
              { stage: 'Research', key: 'research' },
              { stage: 'Warm intro', key: 'warm-intro-needed' },
              { stage: 'Ready', key: 'ready-to-contact' },
              { stage: 'Contacted', key: 'contacted' },
              { stage: 'Meeting', key: 'meeting-booked' },
              { stage: 'Proposal', key: 'proposal-sent' },
              { stage: 'Negotiation', key: 'negotiation' },
              { stage: 'Won', key: 'closed-won' },
            ].map(({ stage, key }) => {
              const count = leads.filter(l => l.status === key).length
              const val = leads.filter(l => l.status === key).reduce((s, l) => s + l.askAmount, 0)
              return (
                <div key={key} style={{ flex: 1, minWidth: '100px', padding: '16px', background: '#0D0A1E', borderRight: '1px solid #1e1a32' }}>
                  <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4A4A46', marginBottom: '8px' }}>{stage}</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 500, color: '#ffffff', marginBottom: '4px' }}>{count}</div>
                  {val > 0 && <div style={{ fontSize: '10px', color: '#C8FF6B' }}>{formatNOK(val)}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* OS section links */}
      <div style={{ padding: '40px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8FF6B' }}>OS Sections</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#1e1a32' }}>
            {osLinks.map(link => (
              <Link key={link.href} href={link.href} style={{
                padding: '24px 28px', background: '#0D0A1E', textDecoration: 'none',
                display: 'block',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#ffffff' }}>{link.label}</span>
                  <span style={{ color: '#C8FF6B', fontSize: '14px' }}>→</span>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.4 }}>{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
