import { PageHeaderDark, ContentWrap, SectionLabel, StatusBadge } from '@/components/capital/UI'

interface ProposalTemplate {
  id: string
  name: string
  purpose: string
  targetRecipient: string
  amount: string
  linkedPackage: string
  sections: string[]
  status: 'draft' | 'ready' | 'needs-legal' | 'active'
  lastUpdated: string
  outline: string[]
}

const proposals: ProposalTemplate[] = [
  {
    id: 'p001',
    name: 'Founding Partner Proposal',
    purpose: 'Main ask for a 1–3 MNOK foundational partnership. Full system build.',
    targetRecipient: 'Nordic or international foundation, strategic family office',
    amount: '1,000,000 – 3,000,000 NOK',
    linkedPackage: 'founding-partner',
    status: 'ready',
    lastUpdated: '2026-06-01',
    sections: ['Executive summary', 'What 4PLANET is', 'Why now', 'The system', 'What capital builds', '12-month budget', 'Deliverables', 'Reporting', 'Governance', 'Founder background', 'Next steps'],
    outline: [
      '01 — Executive summary (1 page)',
      '02 — What 4PLANET is building and why it matters',
      '03 — The 4PLANET system: four layers',
      '04 — Flagship missions: CLIM4TE, SPECIES, AM4ZONIA, WH4LES',
      '05 — What this funding builds in 12 months',
      '06 — Budget breakdown by scenario',
      '07 — Deliverables and milestones',
      '08 — Reporting, transparency and governance',
      '09 — Founder credibility and background',
      '10 — Next step and contact',
    ],
  },
  {
    id: 'p002',
    name: 'Mission Partner Proposal',
    purpose: 'Targeted mission sponsorship. One mission, full impact story.',
    targetRecipient: 'Corporate sponsor, foundation, industry association',
    amount: '500,000 – 1,500,000 NOK',
    linkedPackage: 'mission-partner',
    status: 'ready',
    lastUpdated: '2026-06-01',
    sections: ['Mission overview', 'The problem', 'What we fund', 'Impact unit', 'Partner benefits', 'Reporting', 'Budget', 'Timeline'],
    outline: [
      '01 — Mission overview and ecological context',
      '02 — The problem this mission addresses',
      '03 — What sponsor capital funds specifically',
      '04 — Impact unit: how results are measured',
      '05 — Partner benefits and brand association',
      '06 — Reporting cadence and sponsor dashboard',
      '07 — Mission budget and timeline',
      '08 — Next step',
    ],
  },
  {
    id: 'p003',
    name: 'Living Systems Intelligence Proposal',
    purpose: 'LSI product/platform partnership for institutional use.',
    targetRecipient: 'University, research institution, knowledge company',
    amount: '750,000 – 3,000,000 NOK',
    linkedPackage: 'lsi-partner',
    status: 'draft',
    lastUpdated: '2026-05-15',
    sections: ['Platform overview', 'Use cases', 'Technical architecture', 'Licensing model', 'Partnership structure', 'Data governance'],
    outline: [
      '01 — What Living Systems Intelligence is',
      '02 — Platform capabilities and use cases',
      '03 — Technical overview (non-technical summary)',
      '04 — Institutional licensing and access model',
      '05 — Partnership structure and governance',
      '06 — Data confidence and source principles',
      '07 — Pilot programme proposal',
    ],
  },
  {
    id: 'p004',
    name: 'Impact Made Easy Partner Proposal',
    purpose: 'For companies wanting verified ecological impact for reporting or CSR.',
    targetRecipient: 'Corporate sustainability team, ESG office',
    amount: '500,000 – 2,500,000 NOK',
    linkedPackage: 'impact-easy-partner',
    status: 'draft',
    lastUpdated: '2026-05-20',
    sections: ['The gap in corporate impact', 'What Impact Made Easy delivers', 'Verification', 'Reporting output', 'ESG alignment', 'Case study preview'],
    outline: [
      '01 — The corporate impact credibility problem',
      '02 — What 4PLANET delivers differently',
      '03 — Verified partner network and methodology',
      '04 — Reporting output for annual reporting and ESG',
      '05 — Alignment with GRI, TNFD, CSRD standards (reference only)',
      '06 — Pricing and package options',
      '07 — Next steps',
    ],
  },
  {
    id: 'p005',
    name: 'WH4LES Film Partner Proposal',
    purpose: 'Co-financing and cultural partnership for WH4LES documentary series.',
    targetRecipient: 'Film fund, broadcaster, ocean foundation, Nordic cultural institution',
    amount: '500,000 – 5,000,000 NOK',
    linkedPackage: 'film-partner',
    status: 'draft',
    lastUpdated: '2026-05-10',
    sections: ['Film concept', 'Director and team', 'Production plan', 'Co-financing structure', 'Distribution strategy', 'Mission integration'],
    outline: [
      '01 — WH4LES: the concept and why now',
      '02 — Scientific foundation and partners',
      '03 — Director, team and production approach',
      '04 — Production schedule and budget',
      '05 — Co-financing structure and partner credits',
      '06 — Distribution and audience strategy',
      '07 — Link to 4PLANET mission and ecological impact',
    ],
  },
  {
    id: 'p006',
    name: 'Foundation Grant Proposal',
    purpose: 'Formal application template for Norwegian and Nordic foundations.',
    targetRecipient: 'Norsk kulturråd, Sparebankstiftelsen, Grieg Foundation, Miljødirektoratet',
    amount: 'Variable — 200k to 5 MNOK',
    linkedPackage: 'grant',
    status: 'needs-legal',
    lastUpdated: '2026-05-25',
    sections: ['Project summary', 'Organisation', 'Budget', 'Activity plan', 'Goals and indicators', 'Reporting plan', 'Appendices'],
    outline: [
      '01 — Project summary (Norwegian)',
      '02 — Organisation background and registration',
      '03 — Project goals and specific activities',
      '04 — Indicators and success criteria',
      '05 — Detailed budget and co-financing',
      '06 — Timeline and milestones',
      '07 — Reporting plan',
      '08 — Team CVs and partner documentation',
    ],
  },
  {
    id: 'p007',
    name: 'Corporate Sponsor Proposal',
    purpose: 'Branded sponsorship for a company wanting mission association.',
    targetRecipient: 'Norwegian and Nordic corporates, CSR budget holders',
    amount: '250,000 – 2,000,000 NOK',
    linkedPackage: 'culture-partner',
    status: 'draft',
    lastUpdated: '2026-06-01',
    sections: ['Sponsor rationale', 'Mission alignment', 'Brand association', 'Media value', 'Reporting', 'Terms'],
    outline: [
      '01 — Why sponsor 4PLANET',
      '02 — Your mission alignment options',
      '03 — Brand association and public positioning',
      '04 — Media, platform and report visibility',
      '05 — What you receive: deliverable list',
      '06 — Reporting and transparency',
      '07 — Sponsorship terms and timeline',
    ],
  },
]

function statusType(s: string): 'green' | 'blue' | 'yellow' | 'grey' {
  if (s === 'active') return 'green'
  if (s === 'ready') return 'blue'
  if (s === 'needs-legal') return 'yellow'
  return 'grey'
}

export default function ProposalsPage() {
  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Proposals"
        title="Proposal Builder"
        subtitle="Templates and outlines for all funding proposal types. Adapt to specific recipients."
      />

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px', marginBottom: '40px' }}>
            {[
              { label: 'Total templates', value: String(proposals.length) },
              { label: 'Ready', value: String(proposals.filter(p => p.status === 'ready').length) },
              { label: 'In draft', value: String(proposals.filter(p => p.status === 'draft').length) },
              { label: 'Needs review', value: String(proposals.filter(p => p.status === 'needs-legal').length) },
            ].map(m => (
              <div key={m.label} style={{ padding: '14px 18px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Proposal cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(520px, 1fr))', gap: '20px' }}>
            {proposals.map(p => (
              <div key={p.id} style={{ padding: '28px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>{p.name}</div>
                    <div style={{ fontSize: '12px', color: '#C8FF6B', fontWeight: 600 }}>{p.amount}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <StatusBadge status={p.status} type={statusType(p.status)} />
                    <div style={{ fontSize: '9px', color: '#555070' }}>Updated: {p.lastUpdated}</div>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Purpose</div>
                  <div style={{ fontSize: '12px', color: '#8C8C88', lineHeight: 1.5 }}>{p.purpose}</div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Target recipient</div>
                  <div style={{ fontSize: '12px', color: '#8C8C88' }}>{p.targetRecipient}</div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '10px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Sections included</div>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {p.sections.map(s => (
                      <span key={s} style={{ fontSize: '10px', color: '#8C8C88', padding: '2px 7px', border: '1px solid #1e1a32', borderRadius: '2px' }}>{s}</span>
                    ))}
                  </div>
                </div>

                {/* Outline panel */}
                <div style={{ padding: '16px', background: 'rgba(200,255,107,0.03)', border: '1px solid rgba(200,255,107,0.1)', borderRadius: '3px' }}>
                  <div style={{ fontSize: '10px', color: '#C8FF6B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Document outline</div>
                  {p.outline.map((line, i) => (
                    <div key={i} style={{
                      fontSize: '11px', color: '#6b6885', padding: '6px 0',
                      borderBottom: i < p.outline.length - 1 ? '1px solid rgba(200,255,107,0.06)' : 'none',
                      display: 'flex', gap: '10px',
                    }}>
                      <span style={{ color: '#2a2540', flexShrink: 0, fontWeight: 700 }}>{String(i + 1).padStart(2, '0')}</span>
                      {line.replace(/^\d+ — /, '')}
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '16px', padding: '10px 12px', background: 'rgba(46,46,255,0.05)', border: '1px solid rgba(46,46,255,0.15)', borderRadius: '3px' }}>
                  <div style={{ fontSize: '10px', color: '#6060ff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Linked package</div>
                  <div style={{ fontSize: '11px', color: '#8C8C88' }}>{p.linkedPackage.replace(/-/g, ' ').toUpperCase()}</div>
                </div>
              </div>
            ))}
          </div>

        </ContentWrap>
      </div>
    </div>
  )
}
