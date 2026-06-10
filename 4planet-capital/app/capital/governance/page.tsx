import { PageHeader, SectionLabel, StatusBadge, ContentWrap } from '@/components/capital/UI'

const documents = [
  { name: 'Foundation / company structure note', desc: 'Explains the legal vehicle, jurisdiction and structural approach for 4PLANET.', status: 'draft', cat: 'legal' },
  { name: 'Board approval logic', desc: 'How decisions are approved, what requires board sign-off, and quorum rules.', status: 'draft', cat: 'governance' },
  { name: 'Related party policy', desc: 'Rules governing transactions between 4PLANET and related individuals or entities.', status: 'draft', cat: 'governance' },
  { name: 'Procurement policy', desc: 'Standards for how suppliers and contractors are selected and approved.', status: 'draft', cat: 'governance' },
  { name: 'Service agreement template', desc: 'Standard form for formalising work with contractors, partners and suppliers.', status: 'draft', cat: 'legal' },
  { name: 'Delivery brief template', desc: 'Standard brief format for all commissioned work. Defines scope, budget, deliverables and timeline.', status: 'draft', cat: 'operations' },
  { name: 'Board approval template', desc: 'Formal document for requesting and recording board approvals.', status: 'draft', cat: 'governance' },
  { name: 'Sponsor report template', desc: 'Structured quarterly and annual report format for all funding partners.', status: 'draft', cat: 'reporting' },
  { name: 'Annual impact report template', desc: 'Comprehensive annual reporting format covering all missions, impact units and financial use.', status: 'draft', cat: 'reporting' },
  { name: 'Data / source / confidence policy', desc: 'Standards for how 4PLANET sources, validates and communicates ecological data.', status: 'draft', cat: 'data' },
]

const principles = [
  { title: 'Financial transparency', desc: 'All capital received is reported with use of funds documented. No undisclosed related party transactions.' },
  { title: 'Source / confidence principle', desc: 'Every claim of ecological impact is tagged with its source and a confidence level. We do not overclaim.' },
  { title: 'Delivery accountability', desc: 'All funded work is governed by a delivery brief and reported against milestones.' },
  { title: 'Independent review', desc: 'Material decisions are subject to board approval. Financial statements reviewed by external accountant.' },
  { title: 'Open documentation', desc: 'Core governance documents are available to all partners and, where appropriate, to the public.' },
]

const catColor: Record<string, string> = {
  legal: '#2E2EFF',
  governance: '#3AE86F',
  operations: '#3CD6CE',
  reporting: '#C8FF6B',
  data: '#FF5023',
}

export default function GovernancePage() {
  return (
    <div>
      <PageHeader
        label="4PLANET_ / Governance"
        title="Trust and accountability structure."
        subtitle="Governance is how 4PLANET earns the right to hold and deploy ecological capital responsibly."
      />

      <div style={{ background: '#F8F8F6', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ padding: '20px 0' }}>
            <p style={{ fontSize: '0.875rem', color: '#8a6000', fontWeight: 500 }}>
              Draft governance framework for review and formal approval. Not legally complete. Does not constitute legal advice.
            </p>
          </div>
        </ContentWrap>
      </div>

      {/* Principles */}
      <section style={{ padding: '64px 0', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>Core principles</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>What 4PLANET commits to.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1px', background: '#E4E4E0' }}>
            {principles.map((p, i) => (
              <div key={i} style={{ padding: '28px 24px', background: '#ffffff' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2E2EFF', marginBottom: '12px' }}>{String(i + 1).padStart(2, '0')}</div>
                <div style={{ fontSize: '0.9375rem', fontWeight: 600, marginBottom: '8px', color: '#0A0A0A' }}>{p.title}</div>
                <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </ContentWrap>
      </section>

      {/* Documents */}
      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel>Governance documents</SectionLabel></div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 500, letterSpacing: '-0.025em' }}>Document stack.</h2>
          </div>

          {/* Table header */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px 100px 80px', gap: '24px', padding: '0 0 12px', borderBottom: '2px solid #0A0A0A' }}>
            {['Document', 'Description', 'Category', 'Status'].map(h => (
              <div key={h} style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88' }}>{h}</div>
            ))}
          </div>
          {documents.map((doc, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 300px 100px 80px', gap: '24px', padding: '16px 0', borderBottom: '1px solid #E4E4E0', alignItems: 'center' }}>
              <div style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#0A0A0A' }}>{doc.name}</div>
              <div style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.5 }}>{doc.desc}</div>
              <div>
                <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: '2px', background: 'rgba(46,46,255,0.06)', color: catColor[doc.cat] || '#4A4A46' }}>{doc.cat}</span>
              </div>
              <StatusBadge status={doc.status} type="yellow" />
            </div>
          ))}
        </ContentWrap>
      </section>
    </div>
  )
}
