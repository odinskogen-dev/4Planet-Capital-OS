'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const capitalLinks = [
  { href: '/capital', label: 'Overview' },
  { href: '/capital/system', label: 'System' },
  { href: '/capital/missions', label: 'Missions' },
  { href: '/capital/packages', label: 'Packages' },
  { href: '/capital/budget', label: 'Budget' },
  { href: '/capital/roadmap', label: 'Roadmap' },
  { href: '/capital/potential', label: 'Potential' },
  { href: '/capital/reports', label: 'Reports' },
  { href: '/capital/governance', label: 'Governance' },
  { href: '/capital/founder', label: 'Founder' },
]

const osLinks = [
  { href: '/os/capital', label: 'Dashboard' },
  { href: '/os/capital/pipeline', label: 'Pipeline' },
  { href: '/os/capital/leads', label: 'Leads' },
  { href: '/os/capital/grants', label: 'Grants' },
  { href: '/os/capital/missions', label: 'Missions' },
  { href: '/os/capital/budget', label: 'Budget' },
  { href: '/os/capital/proposals', label: 'Proposals' },
  { href: '/os/capital/reports', label: 'Reports' },
  { href: '/os/capital/documents', label: 'Documents' },
  { href: '/os/capital/tasks', label: 'Tasks' },
]

export default function TopNav() {
  const pathname = usePathname()
  const isOS = pathname.startsWith('/os')
  const [menuOpen, setMenuOpen] = useState(false)
  const links = isOS ? osLinks : capitalLinks

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: isOS ? '#0D0A1E' : '#ffffff',
      borderBottom: `1px solid ${isOS ? '#1e1a32' : '#E4E4E0'}`,
      height: '56px', display: 'flex', alignItems: 'center',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '0 24px', display: 'flex', alignItems: 'center', gap: '0', justifyContent: 'space-between' }}>
        {/* Logo + mode */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexShrink: 0 }}>
          <Link href="/capital" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em',
              color: isOS ? '#C8FF6B' : '#0A0A0A',
            }}>4PLANET_</span>
          </Link>
          <div style={{ display: 'flex', borderRadius: '4px', overflow: 'hidden', border: `1px solid ${isOS ? '#2a2540' : '#E4E4E0'}` }}>
            <Link href="/capital" style={{
              padding: '4px 10px', fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', textDecoration: 'none',
              background: !isOS ? '#0A0A0A' : 'transparent',
              color: !isOS ? '#ffffff' : isOS ? '#8C8C88' : '#8C8C88',
              transition: 'all 0.15s',
            }}>Capital Room</Link>
            <Link href="/os/capital" style={{
              padding: '4px 10px', fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', textDecoration: 'none',
              background: isOS ? '#2E2EFF' : 'transparent',
              color: isOS ? '#ffffff' : '#8C8C88',
              transition: 'all 0.15s',
            }}>Capital OS</Link>
          </div>
        </div>

        {/* Nav links — desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px', overflowX: 'auto', scrollbarWidth: 'none' }} className="hide-scrollbar">
          {links.map(link => {
            const active = pathname === link.href || (link.href !== '/capital' && link.href !== '/os/capital' && pathname.startsWith(link.href))
            return (
              <Link key={link.href} href={link.href} style={{
                padding: '6px 12px', fontSize: '12px', fontWeight: active ? 600 : 400,
                letterSpacing: '0.01em', textDecoration: 'none', whiteSpace: 'nowrap',
                borderRadius: '4px',
                color: active
                  ? (isOS ? '#C8FF6B' : '#2E2EFF')
                  : (isOS ? '#8C8C88' : '#4A4A46'),
                background: active
                  ? (isOS ? 'rgba(200,255,107,0.08)' : 'rgba(46,46,255,0.06)')
                  : 'transparent',
              }}>{link.label}</Link>
            )
          })}
        </div>

        {/* Demo badge */}
        <div style={{ flexShrink: 0, marginLeft: '12px' }}>
          {isOS && (
            <span style={{
              fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em',
              textTransform: 'uppercase', padding: '3px 8px', borderRadius: '2px',
              background: 'rgba(200,255,107,0.1)', color: '#C8FF6B',
              border: '1px solid rgba(200,255,107,0.2)',
            }}>Demo OS</span>
          )}
        </div>
      </div>
    </nav>
  )
}
