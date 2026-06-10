// Shared reusable components for 4PLANET Capital System

export function SectionLabel({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{
      fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
      color: color || '#2E2EFF',
    }}>{children}</span>
  )
}

export function MetricCard({
  label,
  value,
  sub,
  accent,
  dark,
}: {
  label: string
  value: string
  sub?: string
  accent?: boolean
  dark?: boolean
}) {
  return (
    <div style={{
      padding: '20px 24px',
      border: `1px solid ${dark ? '#1e1a32' : '#E4E4E0'}`,
      borderRadius: '4px',
      background: dark ? '#0D0A1E' : '#ffffff',
    }}>
      <div style={{
        fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
        color: dark ? '#8C8C88' : '#8C8C88', marginBottom: '8px',
      }}>{label}</div>
      <div style={{
        fontSize: '24px', fontWeight: 500, letterSpacing: '-0.03em',
        color: accent ? '#2E2EFF' : dark ? '#ffffff' : '#0A0A0A',
        lineHeight: 1,
      }}>{value}</div>
      {sub && (
        <div style={{ fontSize: '11px', color: dark ? '#4A4A46' : '#8C8C88', marginTop: '6px' }}>{sub}</div>
      )}
    </div>
  )
}

export function MetricCardDark(props: Parameters<typeof MetricCard>[0]) {
  return <MetricCard {...props} dark />
}

export function StatusBadge({ status, type = 'default' }: { status: string; type?: 'green' | 'blue' | 'yellow' | 'red' | 'grey' | 'default' }) {
  const colors = {
    green: { bg: 'rgba(58,232,111,0.1)', color: '#1a8a40', border: 'rgba(58,232,111,0.2)' },
    blue: { bg: 'rgba(46,46,255,0.08)', color: '#2E2EFF', border: 'rgba(46,46,255,0.2)' },
    yellow: { bg: 'rgba(255,200,50,0.1)', color: '#8a6000', border: 'rgba(255,200,50,0.2)' },
    red: { bg: 'rgba(255,80,35,0.1)', color: '#c02010', border: 'rgba(255,80,35,0.2)' },
    grey: { bg: '#F2F2F0', color: '#4A4A46', border: '#E4E4E0' },
    default: { bg: '#F2F2F0', color: '#4A4A46', border: '#E4E4E0' },
  }
  const c = colors[type]
  return (
    <span style={{
      fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
      padding: '3px 8px', borderRadius: '2px',
      background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      whiteSpace: 'nowrap',
    }}>{status.replace(/-/g, ' ')}</span>
  )
}

export function DomainBadge({ domain }: { domain: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    'OCE4N_': { bg: 'rgba(60,214,206,0.1)', color: '#0a6e6a' },
    'E4RTH_': { bg: 'rgba(58,232,111,0.1)', color: '#1a7040' },
    'S4PIENS_': { bg: 'rgba(46,46,255,0.08)', color: '#2E2EFF' },
    '4CULTURE_': { bg: 'rgba(200,255,107,0.12)', color: '#4a6010' },
  }
  const c = colors[domain] || { bg: '#F2F2F0', color: '#4A4A46' }
  return (
    <span style={{
      fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
      padding: '3px 8px', borderRadius: '2px',
      background: c.bg, color: c.color,
    }}>{domain}</span>
  )
}

export function ProgressBar({ value, max = 100, color = '#2E2EFF', height = 3 }: {
  value: number; max?: number; color?: string; height?: number
}) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div style={{ background: '#F2F2F0', borderRadius: '2px', height, overflow: 'hidden' }}>
      <div style={{
        width: `${pct}%`, height: '100%', background: color,
        borderRadius: '2px', transition: 'width 0.3s ease',
        minWidth: pct > 0 ? '4px' : '0',
      }} />
    </div>
  )
}

export function PageHeader({ label, title, subtitle }: { label?: string; title: string; subtitle?: string }) {
  return (
    <div style={{ padding: '64px 0 48px', borderBottom: '1px solid #E4E4E0' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
        {label && <div style={{ marginBottom: '16px' }}><SectionLabel>{label}</SectionLabel></div>}
        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 500,
          letterSpacing: '-0.03em', lineHeight: 1.05, color: '#0A0A0A',
          maxWidth: '800px',
        }}>{title}</h1>
        {subtitle && (
          <p style={{
            fontSize: '1.0625rem', color: '#4A4A46', marginTop: '16px',
            maxWidth: '600px', lineHeight: 1.6, fontWeight: 400,
          }}>{subtitle}</p>
        )}
      </div>
    </div>
  )
}

export function PageHeaderDark({ label, title, subtitle }: { label?: string; title: string; subtitle?: string }) {
  return (
    <div style={{ padding: '64px 0 48px', background: '#0D0A1E', borderBottom: '1px solid #1e1a32' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
        {label && (
          <div style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8FF6B' }}>{label}</span>
          </div>
        )}
        <h1 style={{
          fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 500,
          letterSpacing: '-0.03em', lineHeight: 1.05, color: '#ffffff',
          maxWidth: '800px',
        }}>{title}</h1>
        {subtitle && (
          <p style={{ fontSize: '1rem', color: '#8C8C88', marginTop: '16px', maxWidth: '600px', lineHeight: 1.6 }}>{subtitle}</p>
        )}
      </div>
    </div>
  )
}

export function Divider({ margin = '0' }: { margin?: string }) {
  return <div style={{ borderTop: '1px solid #E4E4E0', margin }} />
}

export function ContentWrap({ children, maxWidth = '1400px' }: { children: React.ReactNode; maxWidth?: string }) {
  return (
    <div style={{ maxWidth, margin: '0 auto', padding: '0 48px' }}>
      {children}
    </div>
  )
}

export function DemoNotice({ message }: { message?: string }) {
  return (
    <div style={{
      padding: '10px 16px', background: 'rgba(255,200,50,0.06)',
      border: '1px solid rgba(255,200,50,0.2)', borderRadius: '4px',
      fontSize: '11px', color: '#8a6000', fontWeight: 500,
    }}>
      ⚠ {message || 'Demo data for prototype planning. Not confirmed commitments.'}
    </div>
  )
}

export function GridLine() {
  return <div style={{ borderTop: '1px solid #E4E4E0' }} />
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, { bg: string; color: string; border: string }> = {
    flagship: { bg: 'rgba(46,46,255,0.08)', color: '#2E2EFF', border: 'rgba(46,46,255,0.2)' },
    high: { bg: 'rgba(58,232,111,0.08)', color: '#1a7040', border: 'rgba(58,232,111,0.2)' },
    medium: { bg: '#F2F2F0', color: '#4A4A46', border: '#E4E4E0' },
    pipeline: { bg: '#F8F8F6', color: '#8C8C88', border: '#E4E4E0' },
  }
  const c = map[priority] || map.medium
  return (
    <span style={{
      fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
      padding: '3px 7px', borderRadius: '2px',
      background: c.bg, color: c.color, border: `1px solid ${c.border}`,
    }}>{priority}</span>
  )
}
