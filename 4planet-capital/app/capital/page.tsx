import Link from 'next/link'
import { SectionLabel, DomainBadge } from '@/components/capital/UI'

const systemLayers = [
  { name: 'Living Systems Intelligence', code: 'LSI_', desc: 'Explains how species, ecosystems, human systems, threats and solutions are connected.', detail: 'Maps the relationships that make life possible.' },
  { name: 'Impact Infrastructure', code: 'II_', desc: 'Turns understanding into fundable, measurable action.', detail: 'Connects verified missions to capital and reporting.' },
  { name: 'Cultural Distribution', code: 'CD_', desc: 'Uses media, film, art, music and design to make nature culturally relevant.', detail: 'Makes ecological intelligence reach people.' },
  { name: '4PLANET OS', code: 'OS_', desc: 'Manages missions, partners, sponsors, reports, impact data and operations.', detail: 'The operational engine behind the system.' },
]

const flagships = [
  { name: 'CLIM4TE', domain: 'E4RTH_', line: 'Make climate relationships visible and actionable.' },
  { name: 'AM4ZONIA', domain: 'E4RTH_', line: 'Fund verified forest protection and restoration.' },
  { name: 'SPECIES', domain: 'E4RTH_', line: 'Make species loss visible and reversible.' },
  { name: 'WH4LES', domain: 'OCE4N_', line: 'Make the case for whales as ocean infrastructure.' },
]

const linkCards = [
  { href: '/capital/system', label: 'System', desc: 'The 4PLANET architecture explained.' },
  { href: '/capital/missions', label: 'Missions', desc: 'All 16 missions across 4 domains.' },
  { href: '/capital/packages', label: 'Packages', desc: 'Funding and partner packages.' },
  { href: '/capital/budget', label: 'Budget', desc: '5 build scenarios from 750k to 8 MNOK.' },
  { href: '/capital/roadmap', label: 'Roadmap', desc: '30 / 90 / 180 / 365 day milestones.' },
  { href: '/capital/potential', label: 'Potential', desc: '1–10 year scenario modelling.' },
  { href: '/capital/reports', label: 'Reports', desc: 'Sponsor reporting preview.' },
  { href: '/capital/governance', label: 'Governance', desc: 'Trust and accountability structure.' },
  { href: '/capital/founder', label: 'Founder', desc: 'The human behind the system.' },
]

export default function CapitalPage() {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh' }}>
      {/* HERO */}
      <section style={{ borderBottom: '1px solid #E4E4E0', padding: '80px 0 72px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '20px' }}>
            <SectionLabel>4PLANET_ / Capital Room</SectionLabel>
          </div>
          <h1 style={{
            fontSize: 'clamp(2.75rem, 6vw, 5.5rem)', fontWeight: 500,
            letterSpacing: '-0.04em', lineHeight: 1.0, color: '#0A0A0A',
            maxWidth: '900px', marginBottom: '28px',
          }}>
            For a<br />
            <span style={{ color: '#2E2EFF' }}>Living Planet.</span>
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', color: '#4A4A46',
            maxWidth: '600px', lineHeight: 1.6, fontWeight: 400, marginBottom: '40px',
          }}>
            A system for ecological intelligence, measurable action and cultural mobilisation.
          </p>
          <p style={{
            fontSize: '1rem', color: '#4A4A46', maxWidth: '580px',
            lineHeight: 1.65, marginBottom: '48px',
          }}>
            4PLANET is building infrastructure that helps people, companies and institutions understand living systems, fund verified ecological missions and see the impact of their contribution.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/capital/packages" style={{
              display: 'inline-block', padding: '13px 28px',
              background: '#0A0A0A', color: '#ffffff',
              fontSize: '13px', fontWeight: 600, letterSpacing: '0.02em',
              textDecoration: 'none', borderRadius: '3px',
            }}>View funding packages</Link>
            <Link href="/capital/system" style={{
              display: 'inline-block', padding: '13px 28px',
              background: 'transparent', color: '#0A0A0A',
              fontSize: '13px', fontWeight: 600, letterSpacing: '0.02em',
              textDecoration: 'none', borderRadius: '3px',
              border: '1px solid #C8C8C4',
            }}>Explore the system</Link>
          </div>
        </div>
      </section>

      {/* WHAT IS 4PLANET */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid #E4E4E0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
            <div>
              <div style={{ marginBottom: '20px' }}><SectionLabel>What 4PLANET is</SectionLabel></div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: '24px' }}>
                An operating system for Earth.
              </h2>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                4PLANET is building ecological action infrastructure: a system that combines living systems intelligence, measurable impact, mission funding, cultural distribution and operational software.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65 }}>
                It is not an NGO. It is not a fund. It is not a media company. It is a repeatable engine for making ecological understanding visible, fundable and verifiable — at scale.
              </p>
            </div>
            <div>
              <div style={{ marginBottom: '20px' }}><SectionLabel>The gap we address</SectionLabel></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  'People do not know what to trust.',
                  'Companies do not know what to fund.',
                  'Foundations need credible projects.',
                  'Ecological knowledge is often too complex for the public.',
                  'Impact is often poorly reported.',
                  'Good solutions struggle to reach capital and attention.',
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: '14px 0', borderBottom: '1px solid #E4E4E0',
                    display: 'flex', alignItems: 'flex-start', gap: '12px',
                  }}>
                    <span style={{ color: '#2E2EFF', fontWeight: 700, fontSize: '11px', marginTop: '2px', flexShrink: 0 }}>—</span>
                    <span style={{ fontSize: '0.9375rem', color: '#0A0A0A', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '0.9375rem', color: '#4A4A46', marginTop: '20px', lineHeight: 1.6 }}>
                <strong style={{ color: '#0A0A0A' }}>4PLANET is built to reduce that friction.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY THIS MATTERS */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid #E4E4E0', background: '#F8F8F6' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '20px' }}><SectionLabel>Why this matters for humanity</SectionLabel></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px' }}>
            <div />
            <div>
              <p style={{ fontSize: 'clamp(1.0625rem, 1.5vw, 1.25rem)', color: '#0A0A0A', lineHeight: 1.7, maxWidth: '680px' }}>
                Human life depends on living systems: forests, oceans, pollinators, soil, freshwater, climate stability and biodiversity.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginTop: '20px', maxWidth: '620px' }}>
                When these systems weaken, the effects move into food, health, cities, insurance, economies, migration, security and culture.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginTop: '16px', maxWidth: '620px' }}>
                The problem is not only that nature is under pressure. The problem is that most people cannot see the relationships they depend on.
              </p>
              <p style={{ fontSize: '1rem', color: '#0A0A0A', fontWeight: 500, lineHeight: 1.65, marginTop: '16px', maxWidth: '620px' }}>
                4PLANET is built to make those relationships visible — and to turn understanding into practical, measurable action.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM LAYERS */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid #E4E4E0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>The 4PLANET system</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>
              Intelligence + Impact + Culture + OS
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: '#E4E4E0' }}>
            {systemLayers.map((layer, i) => (
              <div key={i} style={{ padding: '32px 28px', background: '#ffffff' }}>
                <div style={{
                  fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em',
                  color: '#2E2EFF', textTransform: 'uppercase', marginBottom: '16px',
                }}>{String(i + 1).padStart(2, '0')} / {layer.code}</div>
                <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '10px', color: '#0A0A0A' }}>{layer.name}</div>
                <p style={{ fontSize: '0.875rem', color: '#4A4A46', lineHeight: 1.6, marginBottom: '8px' }}>{layer.desc}</p>
                <p style={{ fontSize: '0.8125rem', color: '#8C8C88', lineHeight: 1.5 }}>{layer.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLAGSHIP MISSIONS */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid #E4E4E0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div>
              <div style={{ marginBottom: '16px' }}><SectionLabel>Flagship missions</SectionLabel></div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>
                First fundable missions.
              </h2>
            </div>
            <Link href="/capital/missions" style={{
              fontSize: '12px', fontWeight: 600, color: '#2E2EFF', textDecoration: 'none',
              letterSpacing: '0.02em',
            }}>All 16 missions →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: '#E4E4E0' }}>
            {flagships.map((m) => (
              <div key={m.name} style={{ padding: '32px', background: '#ffffff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#2E2EFF', textTransform: 'uppercase' }}>Flagship</span>
                  <DomainBadge domain={m.domain} />
                </div>
                <h3 style={{ fontSize: '1.375rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '8px' }}>{m.name}</h3>
                <p style={{ fontSize: '0.9rem', color: '#4A4A46', lineHeight: 1.55 }}>{m.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT CAPITAL BUILDS */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid #E4E4E0', background: '#F8F8F6' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '20px' }}><SectionLabel>Why fund 4PLANET now</SectionLabel></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em', marginBottom: '20px' }}>
                The first funding does not pay for an abstract idea.
              </h2>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '12px' }}>
                4PLANET is early enough for founding partners to shape the system, but developed enough to demonstrate the architecture.
              </p>
              <p style={{ fontSize: '1rem', color: '#0A0A0A', fontWeight: 500, lineHeight: 1.65 }}>
                This is not a donation page. It is an invitation to help build ecological action infrastructure.
              </p>
            </div>
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  'Public Capital Room and mission funding pages',
                  'Living Systems Intelligence prototype',
                  'Impact MVP with verified metrics',
                  'Sponsor reporting infrastructure',
                  'Governance stack',
                  'Operational backend (4PLANET OS)',
                  'First verified mission pilots',
                ].map((item, i) => (
                  <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid #E4E4E0', display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#2E2EFF', fontWeight: 700, fontSize: '11px', marginTop: '2px', flexShrink: 0 }}>✓</span>
                    <span style={{ fontSize: '0.9rem', color: '#0A0A0A' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LINK CARDS */}
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 48px' }}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>Explore further</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>
              Capital Room sections.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#E4E4E0' }}>
            {linkCards.map((card) => (
              <Link key={card.href} href={card.href} style={{
                padding: '28px 32px', background: '#ffffff', textDecoration: 'none',
                display: 'block', transition: 'background 0.15s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#0A0A0A' }}>{card.label}</span>
                  <span style={{ color: '#2E2EFF', fontSize: '14px' }}>→</span>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#8C8C88', lineHeight: 1.5 }}>{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
