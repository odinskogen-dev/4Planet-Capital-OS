import { PageHeader, SectionLabel, ContentWrap } from '@/components/capital/UI'

const scenarios = [
  { name: 'Conservative', y1: '0.5–1.5M', y3: '3–8M', y5: '8–20M', y10: '25–75M' },
  { name: 'Base', y1: '2–5M', y3: '10–25M', y5: '35–100M', y10: '150–500M' },
  { name: 'Upside', y1: '6–12M', y3: '40–80M', y5: '150–350M', y10: '750M–2BN+' },
]

const revenueEngines = [
  {
    name: 'Founding Partners / Patrons',
    desc: 'Core early capital from individuals, family offices and foundations.',
    early: '0.5–3 MNOK', five: '2–10 MNOK/yr', ten: '5–20 MNOK/yr',
    risk: 'medium', build: 'Capital Room, founder relationships, governance stack.',
  },
  {
    name: 'Mission Sponsors',
    desc: 'Corporate and institutional sponsors funding named ecological missions.',
    early: '0.5–2 MNOK', five: '10–40 MNOK/yr', ten: '30–100 MNOK/yr',
    risk: 'medium', build: 'Mission pages, sponsor reporting, impact verification.',
  },
  {
    name: 'Grants / Foundations',
    desc: 'Public and private grants across culture, nature, science and technology.',
    early: '0.3–1.5 MNOK', five: '5–20 MNOK/yr', ten: '10–40 MNOK/yr',
    risk: 'low', build: 'Grant pipeline, eligible legal structure, project documentation.',
  },
  {
    name: 'Impact Marketplace',
    desc: 'Transaction fees and platform revenue from verified ecological actions.',
    early: 'Minimal', five: '5–25 MNOK/yr', ten: '30–150 MNOK/yr',
    risk: 'high', build: 'Impact marketplace platform, verification engine, payment layer.',
  },
  {
    name: 'Memberships',
    desc: 'Individual and institutional memberships. Direct public connection to 4PLANET.',
    early: '0.1–0.5 MNOK', five: '2–10 MNOK/yr', ten: '10–50 MNOK/yr',
    risk: 'medium', build: 'Member portal, benefits framework, community platform.',
  },
  {
    name: 'Living Systems Intelligence Licenses',
    desc: 'API and platform licensing for research institutions, finance, insurance and government.',
    early: 'Minimal', five: '5–30 MNOK/yr', ten: '25–150 MNOK/yr',
    risk: 'high', build: 'LSI v2, API documentation, institutional partnerships, data governance.',
  },
  {
    name: '4PLANET OS / Dashboards',
    desc: 'SaaS revenue from organisations using 4PLANET OS for their own ecological reporting.',
    early: 'Minimal', five: '3–15 MNOK/yr', ten: '15–80 MNOK/yr',
    risk: 'high', build: 'Multi-tenant OS, onboarding, support infrastructure.',
  },
  {
    name: 'M4GAZINE',
    desc: 'Editorial platform revenue: subscriptions, advertising, commissions, licensing.',
    early: '0.1–0.5 MNOK', five: '2–8 MNOK/yr', ten: '5–25 MNOK/yr',
    risk: 'medium', build: 'Editorial team, production capacity, distribution.',
  },
  {
    name: '4FILM / WH4LES',
    desc: 'Film production and distribution revenue, licensing, streaming deals.',
    early: 'Minimal', five: '5–30 MNOK/yr', ten: '15–100 MNOK/yr',
    risk: 'high', build: 'WH4LES production budget, festival strategy, distribution partner.',
  },
  {
    name: 'F4SHION / Mission Merch',
    desc: 'Mission-branded products where a share of proceeds funds verified ecological action.',
    early: '0.1–0.3 MNOK', five: '1–5 MNOK/yr', ten: '5–20 MNOK/yr',
    risk: 'medium', build: 'Merch infrastructure, brand partnerships, supply chain transparency.',
  },
  {
    name: 'P4NTHER / Cultural IP',
    desc: 'Revenue from cultural events, music, art and creative IP under the P4NTHER collective.',
    early: '0.1–0.5 MNOK', five: '2–10 MNOK/yr', ten: '5–40 MNOK/yr',
    risk: 'high', build: 'Cultural programme, IP framework, event infrastructure.',
  },
]

const riskColor = (r: string) => r === 'low' ? '#1a7040' : r === 'medium' ? '#8a6000' : '#8C8C88'
const riskBg = (r: string) => r === 'low' ? 'rgba(58,232,111,0.08)' : r === 'medium' ? 'rgba(255,200,50,0.08)' : '#F2F2F0'

export default function PotentialPage() {
  return (
    <div>
      <PageHeader
        label="4PLANET_ / Potential"
        title="1, 3, 5 and 10 year scenarios."
        subtitle="Scenario modelling. Not projections. Not promises. A map of what is possible if the system is built and funded."
      />

      {/* Scenario table */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '24px' }}>
            <SectionLabel>Annual system volume scenarios (NOK)</SectionLabel>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #0A0A0A' }}>
                  {['Scenario', '1 year', '3 years', '5 years', '10 years'].map(h => (
                    <th key={h} style={{
                      padding: '12px 16px', textAlign: 'left',
                      fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em',
                      textTransform: 'uppercase', color: '#8C8C88',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #E4E4E0' }}>
                    <td style={{ padding: '16px', fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A' }}>{s.name}</td>
                    <td style={{ padding: '16px', fontSize: '0.9375rem', color: '#4A4A46', fontVariantNumeric: 'tabular-nums' }}>{s.y1}</td>
                    <td style={{ padding: '16px', fontSize: '0.9375rem', color: '#4A4A46', fontVariantNumeric: 'tabular-nums' }}>{s.y3}</td>
                    <td style={{ padding: '16px', fontSize: '0.9375rem', color: '#4A4A46', fontVariantNumeric: 'tabular-nums' }}>{s.y5}</td>
                    <td style={{ padding: '16px', fontSize: '1rem', fontWeight: 500, color: '#2E2EFF', fontVariantNumeric: 'tabular-nums' }}>{s.y10}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.8125rem', color: '#8C8C88', marginTop: '16px', lineHeight: 1.6, maxWidth: '680px' }}>
            The upside scenario refers to annual system volume, not unrestricted profit.
            Restricted impact capital, marketplace volume and operating revenue must be tracked separately.
            All figures are scenario estimates. Not financial projections.
          </p>
        </ContentWrap>
      </section>

      {/* Revenue engines */}
      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>Revenue engines</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>
              {revenueEngines.length} revenue streams. Built over time.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: '#E4E4E0' }}>
            {revenueEngines.map((eng) => (
              <div key={eng.name} style={{
                background: '#ffffff', padding: '28px 32px',
                display: 'grid', gridTemplateColumns: '260px 1fr 100px 130px 130px',
                gap: '32px', alignItems: 'start',
              }}>
                <div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A', marginBottom: '4px' }}>{eng.name}</div>
                  <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.5 }}>{eng.desc}</p>
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>Build requirement</div>
                  <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.5 }}>{eng.build}</p>
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>Risk</div>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                    padding: '3px 8px', borderRadius: '2px',
                    background: riskBg(eng.risk), color: riskColor(eng.risk),
                  }}>{eng.risk}</span>
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>Early</div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#0A0A0A' }}>{eng.early}</div>
                  <div style={{ fontSize: '10px', color: '#8C8C88', marginTop: '8px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>5 yr</div>
                  <div style={{ fontSize: '0.875rem', color: '#4A4A46' }}>{eng.five}</div>
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>10 yr</div>
                  <div style={{ fontSize: '1rem', fontWeight: 500, color: '#2E2EFF' }}>{eng.ten}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '48px', padding: '32px', border: '1px solid #E4E4E0', background: '#F8F8F6' }}>
            <p style={{ fontSize: '1.0625rem', fontWeight: 500, color: '#0A0A0A', lineHeight: 1.65, maxWidth: '680px' }}>
              4PLANET is fundable because it combines trust, culture, intelligence, measurable impact and operational infrastructure into one repeatable system.
            </p>
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
