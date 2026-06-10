import { PageHeaderDark, ContentWrap, SectionLabel, StatusBadge } from '@/components/capital/UI'
import type { GovernanceDocument } from '@/data/types'

const documents: GovernanceDocument[] = [
  {
    id: 'doc001',
    name: 'Articles of Association / Vedtekter',
    description: 'Core constitutional document for the 4PLANET legal entity. Defines purpose, structure, decision-making and dissolution terms.',
    status: 'draft',
    lastUpdated: '2026-05-01',
    category: 'legal',
  },
  {
    id: 'doc002',
    name: 'Governance Policy',
    description: 'Overall governance framework. Board structure, roles, accountability, amendment procedures.',
    status: 'draft',
    lastUpdated: '2026-05-15',
    category: 'governance',
  },
  {
    id: 'doc003',
    name: 'Related Party Policy',
    description: 'Rules for transactions, agreements and decisions involving the founder, team members, board or connected parties.',
    status: 'draft',
    lastUpdated: '2026-05-15',
    category: 'governance',
  },
  {
    id: 'doc004',
    name: 'Procurement Policy',
    description: 'Rules for how 4PLANET selects, contracts and pays suppliers, contractors and impact partners.',
    status: 'draft',
    lastUpdated: '2026-05-15',
    category: 'governance',
  },
  {
    id: 'doc005',
    name: 'Service Agreement Template',
    description: 'Standard template for agreements with contractors, consultants and service providers. Covers scope, delivery, IP and payment.',
    status: 'needs-legal',
    lastUpdated: '2026-05-20',
    category: 'contracts',
  },
  {
    id: 'doc006',
    name: 'Delivery Brief Template',
    description: 'Template for briefing internal and external delivery partners on project scope, expectations and reporting requirements.',
    status: 'draft',
    lastUpdated: '2026-05-20',
    category: 'operations',
  },
  {
    id: 'doc007',
    name: 'Board Approval Template',
    description: 'Structured decision record for matters requiring board or advisory approval. Tracks rationale, discussion and outcome.',
    status: 'draft',
    lastUpdated: '2026-05-20',
    category: 'governance',
  },
  {
    id: 'doc008',
    name: 'Sponsor Report Template',
    description: 'Standard template for quarterly and annual sponsor reports. Structured to work across all funding package types.',
    status: 'approved',
    lastUpdated: '2026-06-01',
    category: 'reporting',
  },
  {
    id: 'doc009',
    name: 'Annual Impact Report Template',
    description: 'Full-year public impact report. Covers all missions, capital use, verified impact units, governance summary and future plan.',
    status: 'draft',
    lastUpdated: '2026-05-25',
    category: 'reporting',
  },
  {
    id: 'doc010',
    name: 'Data / Source / Confidence Policy',
    description: 'Defines how 4PLANET sources, rates and communicates ecological data. Confidence levels: high / medium / low / estimated.',
    status: 'draft',
    lastUpdated: '2026-05-25',
    category: 'impact',
  },
  {
    id: 'doc011',
    name: 'Impact Partner Agreement Template',
    description: 'Template for agreements with verified ecological partners who receive funding and deliver measurable impact.',
    status: 'draft',
    lastUpdated: '2026-05-20',
    category: 'contracts',
  },
  {
    id: 'doc012',
    name: 'Financial Transparency Statement',
    description: 'Annual statement of how funds are allocated, what is restricted, and how financial records are maintained.',
    status: 'draft',
    lastUpdated: '2026-06-01',
    category: 'reporting',
  },
]

function statusType(s: string): 'green' | 'blue' | 'yellow' | 'grey' {
  if (s === 'active') return 'green'
  if (s === 'approved' || s === 'ready') return 'blue'
  if (s === 'needs-legal') return 'yellow'
  return 'grey'
}

const categoryColors: Record<string, { bg: string; color: string }> = {
  legal: { bg: 'rgba(46,46,255,0.08)', color: '#2E2EFF' },
  governance: { bg: 'rgba(60,214,206,0.1)', color: '#0a6e6a' },
  contracts: { bg: 'rgba(200,255,107,0.1)', color: '#4a6010' },
  operations: { bg: '#1e1a32', color: '#8C8C88' },
  reporting: { bg: 'rgba(58,232,111,0.08)', color: '#1a7040' },
  impact: { bg: 'rgba(255,200,50,0.1)', color: '#7a5000' },
}

const categories = ['legal', 'governance', 'contracts', 'operations', 'reporting', 'impact']

export default function DocumentsPage() {
  const approved = documents.filter(d => d.status === 'approved' || d.status === 'active').length
  const needsReview = documents.filter(d => d.status === 'needs-legal').length
  const inDraft = documents.filter(d => d.status === 'draft').length

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Documents"
        title="Governance Document Stack"
        subtitle="Foundation documents, policy framework, templates. All marked as draft framework pending legal review and formal approval."
      />

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '32px' }}>
            {[
              { label: 'Documents', value: String(documents.length) },
              { label: 'Approved', value: String(approved) },
              { label: 'In draft', value: String(inDraft) },
              { label: 'Needs review', value: String(needsReview) },
            ].map(m => (
              <div key={m.label} style={{ padding: '14px 18px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Notice */}
          <div style={{ padding: '12px 16px', background: 'rgba(255,200,50,0.06)', border: '1px solid rgba(255,200,50,0.2)', borderRadius: '4px', marginBottom: '32px' }}>
            <div style={{ fontSize: '11px', color: '#8a6000', fontWeight: 500, lineHeight: 1.5 }}>
              ⚠ Draft governance framework. All documents require formal legal review and board approval before use. Do not treat as finalised legal instruments.
            </div>
          </div>

          {/* By category */}
          {categories.map(cat => {
            const catDocs = documents.filter(d => d.category === cat)
            if (catDocs.length === 0) return null
            const cc = categoryColors[cat] || { bg: '#1e1a32', color: '#8C8C88' }
            return (
              <div key={cat} style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #1e1a32' }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 9px', borderRadius: '2px', background: cc.bg, color: cc.color }}>{cat}</span>
                  <span style={{ fontSize: '10px', color: '#555070' }}>{catDocs.length} documents</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '12px' }}>
                  {catDocs.map(doc => (
                    <div key={doc.id} style={{ padding: '20px 24px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                      <div style={{ flexGrow: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', marginBottom: '6px', lineHeight: 1.3 }}>{doc.name}</div>
                        <div style={{ fontSize: '11px', color: '#6b6885', lineHeight: 1.5, marginBottom: '12px' }}>{doc.description}</div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
                          <StatusBadge status={doc.status} type={statusType(doc.status)} />
                          <span style={{ fontSize: '10px', color: '#2a2540' }}>Updated: {doc.lastUpdated}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          {/* Master list */}
          <div>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Complete Document Index</SectionLabel></div>
            <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '3fr 100px 100px 120px', padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32' }}>
                {['Document', 'Category', 'Status', 'Last updated'].map(h => (
                  <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                ))}
              </div>
              {documents.map((doc, i) => {
                const cc = categoryColors[doc.category] || { bg: '#1e1a32', color: '#8C8C88' }
                return (
                  <div key={doc.id} style={{
                    display: 'grid', gridTemplateColumns: '3fr 100px 100px 120px',
                    padding: '12px 20px', borderBottom: i < documents.length - 1 ? '1px solid #1a172e' : 'none',
                    alignItems: 'center',
                  }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#ffffff' }}>{doc.name}</div>
                    <div><span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '2px 6px', borderRadius: '2px', background: cc.bg, color: cc.color }}>{doc.category}</span></div>
                    <div><StatusBadge status={doc.status} type={statusType(doc.status)} /></div>
                    <div style={{ fontSize: '11px', color: '#555070' }}>{doc.lastUpdated}</div>
                  </div>
                )
              })}
            </div>
          </div>

        </ContentWrap>
      </div>
    </div>
  )
}
