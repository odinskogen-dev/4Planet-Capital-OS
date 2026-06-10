import { SectionLabel, ContentWrap } from '@/components/capital/UI'

export default function FounderPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{ padding: '80px 0 64px', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '20px' }}><SectionLabel>4PLANET_ / Founder</SectionLabel></div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.05, maxWidth: '700px' }}>
            The human face of a planetary system.
          </h1>
        </ContentWrap>
      </div>

      {/* Primary */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px' }}>
            <div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '1.125rem', fontWeight: 600, color: '#0A0A0A', marginBottom: '4px' }}>Odin Oddekalv</div>
                <div style={{ fontSize: '0.875rem', color: '#8C8C88' }}>Founder / Operator</div>
                <div style={{ fontSize: '0.8125rem', color: '#8C8C88', marginTop: '2px' }}>Oslo, Norway</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Explorer', 'Photographer', 'Builder'].map((r, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ width: '4px', height: '4px', background: '#2E2EFF', borderRadius: '50%' }} />
                    <span style={{ fontSize: '0.875rem', color: '#4A4A46' }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p style={{ fontSize: '1.0625rem', color: '#0A0A0A', lineHeight: 1.7, marginBottom: '24px' }}>
                4PLANET is built from a Norwegian environmental lineage, but designed for the next era: a time where ecological work must become easier to understand, easier to fund, easier to verify and easier for people to enter.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                Odin Oddekalv grew up in the Norwegian environmental movement. His father, Kurt Oddekalv, is one of Norway's most recognised environmental activists — founder of Miljøpartiet Framtida and decades-long voice for Norwegian nature and oceans.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65 }}>
                That background gave Odin something unusual: a lifelong, hands-on education in what environmental advocacy looks like from the inside, including where it succeeds and where the gaps have always been.
              </p>
            </div>
          </div>
        </ContentWrap>
      </section>

      {/* Lineage */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0', background: '#F8F8F6' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px' }}>
            <div><SectionLabel>Environmental lineage</SectionLabel></div>
            <div>
              <h2 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', fontWeight: 500, letterSpacing: '-0.02em', marginBottom: '20px' }}>
                From activism to infrastructure.
              </h2>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                The previous generation of environmental work was defined by protest, pressure and advocacy. That work was necessary — and much of it made a real difference.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                But the challenges ahead require something different. The scale of what needs to happen — in funding, in public understanding, in verified action, in operational accountability — is too large for any single organisation or movement to address through advocacy alone.
              </p>
              <p style={{ fontSize: '1rem', color: '#0A0A0A', fontWeight: 500, lineHeight: 1.65 }}>
                The next generation must build systems. Not just raise alarm. Not just speak to power. But create the infrastructure that makes it easier for power — and people — to act correctly.
              </p>
            </div>
          </div>
        </ContentWrap>
      </section>

      {/* Why 4PLANET exists now */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px' }}>
            <div><SectionLabel>Why now</SectionLabel></div>
            <div>
              <h2 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', fontWeight: 500, letterSpacing: '-0.02em', marginBottom: '20px' }}>
                The conditions for this system exist now.
              </h2>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                Technology makes it possible to map, monitor and verify ecological action at a scale that was not achievable ten years ago.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                Capital — institutional, philanthropic, corporate — is increasingly looking for something credible to fund. The demand for trustworthy ecological work has never been higher.
              </p>
              <p style={{ fontSize: '1rem', color: '#4A4A46', lineHeight: 1.65, marginBottom: '16px' }}>
                Culture — media, film, art, music — has the potential to bring ecological understanding into mainstream attention in ways that scientific publishing never could.
              </p>
              <p style={{ fontSize: '1rem', color: '#0A0A0A', fontWeight: 500, lineHeight: 1.65 }}>
                The gap is not ideas. The gap is operational infrastructure that connects all of it. That is what 4PLANET is built to be.
              </p>
            </div>
          </div>
        </ContentWrap>
      </section>

      {/* What the founder builds */}
      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px' }}>
            <div><SectionLabel>Approach</SectionLabel></div>
            <div>
              <h2 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)', fontWeight: 500, letterSpacing: '-0.02em', marginBottom: '20px' }}>
                Trust, design, culture and systems.
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  { label: 'Trust', desc: 'Ecological work only works if the people funding it believe the reporting. Every decision in 4PLANET is made with that in mind.' },
                  { label: 'Design', desc: 'How a system looks and works affects whether people believe in it and use it. Premium design is not aesthetics — it is credibility.' },
                  { label: 'Culture', desc: 'Nature becomes politically and financially important when it becomes culturally relevant. 4PLANET takes that seriously.' },
                  { label: 'Systems', desc: 'Good intentions without operational infrastructure achieve little at scale. 4PLANET is built to work as a system, not as a series of projects.' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: '20px 0', borderBottom: '1px solid #E4E4E0', display: 'grid', gridTemplateColumns: '100px 1fr', gap: '24px' }}>
                    <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#2E2EFF' }}>{item.label}</div>
                    <p style={{ fontSize: '0.9375rem', color: '#4A4A46', lineHeight: 1.65 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
