import { PageHeader, SectionLabel, ContentWrap } from '@/components/capital/UI'

const layers = [
  {
    code: 'LSI_',
    name: 'Living Systems Intelligence',
    meaning: 'Explains how species, ecosystems, human systems, threats and solutions are connected.',
    detail: 'The knowledge layer. Turns complex ecological data into accessible, verifiable intelligence. Maps relationships between species, functions, services and dependencies at system level.',
    color: '#2E2EFF',
  },
  {
    code: 'II_',
    name: 'Impact Infrastructure',
    meaning: 'Turns understanding into fundable, measurable action.',
    detail: 'Missions, partners, funding packages, reporting and verification. The layer that connects ecological intelligence to capital and delivers verifiable outcomes.',
    color: '#3AE86F',
  },
  {
    code: 'CD_',
    name: 'Cultural Distribution',
    meaning: 'Uses media, film, art, music and design to make nature culturally relevant.',
    detail: 'M4GAZINE, 4FILM, 4TELIER, 4PLAY, P4NTHER. Culture is not separate from mission — it is how ecological understanding reaches people who would never read a scientific paper.',
    color: '#C8FF6B',
  },
  {
    code: 'OS_',
    name: '4PLANET OS',
    meaning: 'Manages missions, partners, sponsors, reports, impact data and operations.',
    detail: 'The operational layer. Capital OS, reporting systems, grant pipeline, partner CRM. The infrastructure that makes the system manageable, accountable and scalable.',
    color: '#3CD6CE',
  },
]

const engineSteps = [
  { code: 'INTEL', label: 'Understand the living system', desc: 'Species, ecosystems, dependencies, threats, functions. What does nature do here, and what is under pressure?' },
  { code: 'ECOSYSTEM', label: 'Map what matters', desc: 'Species, functions, services and dependencies. Who relies on what? What does collapse look like?' },
  { code: 'SOLUTIONS', label: 'Identify what can help', desc: 'Verified partners, proven methods, fundable actions. What is actually working and how does it scale?' },
  { code: 'ACCELERATE', label: 'Fund, communicate, report', desc: 'Capital allocation, cultural storytelling, sponsor reporting, verified impact documentation.' },
]

export default function SystemPage() {
  return (
    <div>
      <PageHeader
        label="4PLANET_ / System"
        title="A system, not a project."
        subtitle="4PLANET is not defined by its missions. It is defined by the repeatable engine behind them."
      />

      {/* Formula */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '48px' }}><SectionLabel>Core architecture</SectionLabel></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0', flexWrap: 'wrap' }}>
            {['Intelligence', 'Impact', 'Culture', 'OS'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  padding: '16px 28px',
                  border: '1px solid #0A0A0A',
                  fontSize: '1rem', fontWeight: 500,
                }}>
                  <span style={{ color: '#2E2EFF', fontWeight: 700 }}>4PLANET</span>
                  <span style={{ color: '#8C8C88', fontSize: '0.8125rem', marginLeft: '6px' }}>{item}</span>
                </div>
                {i < 3 && <span style={{ padding: '0 12px', color: '#C8C8C4', fontSize: '1.25rem' }}>+</span>}
              </div>
            ))}
          </div>
        </ContentWrap>
      </section>

      {/* Four layers */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>Four operating layers</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>Each layer is the engine for the next.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: '#E4E4E0' }}>
            {layers.map((layer, i) => (
              <div key={i} style={{ padding: '40px 36px', background: '#ffffff' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em',
                    textTransform: 'uppercase', color: layer.color,
                  }}>{String(i + 1).padStart(2, '0')} / {layer.code}</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '10px', color: '#0A0A0A' }}>{layer.name}</h3>
                <p style={{ fontSize: '0.9375rem', color: '#0A0A0A', fontWeight: 500, marginBottom: '12px', lineHeight: 1.5 }}>{layer.meaning}</p>
                <p style={{ fontSize: '0.875rem', color: '#4A4A46', lineHeight: 1.6 }}>{layer.detail}</p>
              </div>
            ))}
          </div>
        </ContentWrap>
      </section>

      {/* Mission engine */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0', background: '#F8F8F6' }}>
        <ContentWrap>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>Mission engine</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>
              INTEL → ECOSYSTEM → SOLUTIONS → ACCELERATE
            </h2>
            <p style={{ fontSize: '1rem', color: '#4A4A46', marginTop: '12px', maxWidth: '560px', lineHeight: 1.6 }}>
              The core product is not only missions. It is the repeatable engine behind missions — the process that turns any ecological challenge into a fundable, reportable, verifiable programme.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0', position: 'relative' }}>
            {engineSteps.map((step, i) => (
              <div key={i} style={{
                padding: '32px 28px',
                borderRight: i < 3 ? '1px solid #E4E4E0' : 'none',
                borderTop: '2px solid #2E2EFF',
              }}>
                <div style={{
                  fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em',
                  color: '#2E2EFF', textTransform: 'uppercase', marginBottom: '12px',
                }}>{String(i + 1).padStart(2, '0')} — {step.code}</div>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '10px', color: '#0A0A0A', lineHeight: 1.3 }}>{step.label}</div>
                <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.6 }}>{step.desc}</p>
                {i < 3 && (
                  <div style={{
                    position: 'absolute', right: `-${(3 - i) * 25}%`, top: '50%',
                    color: '#2E2EFF', fontSize: '1.25rem', fontWeight: 300,
                  }} />
                )}
              </div>
            ))}
          </div>
        </ContentWrap>
      </section>

      {/* Strategic framing */}
      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px' }}>
            <div><SectionLabel>Strategic definition</SectionLabel></div>
            <div>
              <p style={{ fontSize: '1.125rem', color: '#0A0A0A', lineHeight: 1.7, marginBottom: '20px', fontWeight: 500 }}>
                The goal is not to replace existing environmental organisations.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                The goal is to make it easier for people, companies and institutions to understand, fund and follow ecological action.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65 }}>
                4PLANET is fundable because it combines trust, culture, intelligence, measurable impact and operational infrastructure into one repeatable system.
              </p>
            </div>
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
