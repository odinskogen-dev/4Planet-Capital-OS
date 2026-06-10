import { PageHeaderDark, ContentWrap, SectionLabel, StatusBadge } from '@/components/capital/UI'
import type { ReportTemplate } from '@/data/types'

const reportTemplates: ReportTemplate[] = [
  {
    id: 'rt001',
    name: 'Sponsor Report',
    purpose: 'Quarterly report delivered to all active sponsors and funding partners. Shows use of funds, mission progress and milestones.',
    audience: 'Founding partners, mission sponsors, patrons',
    frequency: 'Quarterly',
    linkedData: ['leads', 'missions', 'budget', 'milestones', 'impact_units'],
    readiness: 'ready',
    exportStatus: 'template-only',
  },
  {
    id: 'rt002',
    name: 'Mission Report',
    purpose: 'Per-mission progress report. Documents verified activities, partner performance and impact data for one specific mission.',
    audience: 'Mission sponsor, linked partner, internal team',
    frequency: 'Per milestone or bi-annually',
    linkedData: ['missions', 'impact_units', 'partners'],
    readiness: 'draft',
    exportStatus: 'not-ready',
  },
  {
    id: 'rt003',
    name: 'Annual Impact Report',
    purpose: 'Full year review. Public document covering all missions, capital use, verified impact, governance summary and future plan.',
    audience: 'All stakeholders, public, media, potential funders',
    frequency: 'Annual',
    linkedData: ['missions', 'budget', 'leads', 'impact_units', 'governance', 'milestones'],
    readiness: 'draft',
    exportStatus: 'not-ready',
  },
  {
    id: 'rt004',
    name: 'Grant Report',
    purpose: 'Formal report to grant-making organisations. Structured per grant requirements. Covers activities, budget, outputs.',
    audience: 'Kulturdirektoratet, Innovasjon Norge, EU programme managers',
    frequency: 'Per grant period',
    linkedData: ['grants', 'budget', 'missions'],
    readiness: 'draft',
    exportStatus: 'not-ready',
  },
  {
    id: 'rt005',
    name: 'Internal Board Report',
    purpose: 'Governance summary for board or advisory body. Capital pipeline status, financial position, key decisions.',
    audience: 'Board, advisory group, founder',
    frequency: 'Quarterly',
    linkedData: ['leads', 'grants', 'budget', 'tasks', 'milestones'],
    readiness: 'draft',
    exportStatus: 'not-ready',
  },
  {
    id: 'rt006',
    name: 'Partner Delivery Report',
    purpose: 'Confirms what has been delivered to a specific partner. Signed deliverables, content produced, mission outputs verified.',
    audience: 'Individual funding partner',
    frequency: 'Per delivery or upon request',
    linkedData: ['missions', 'documents', 'partners'],
    readiness: 'draft',
    exportStatus: 'not-ready',
  },
]

function readinessType(s: string): 'green' | 'blue' | 'yellow' | 'grey' {
  if (s === 'active') return 'green'
  if (s === 'ready' || s === 'approved') return 'blue'
  if (s === 'draft') return 'yellow'
  return 'grey'
}

function exportBadge(s: string) {
  if (s === 'exportable') return { bg: 'rgba(58,232,111,0.1)', color: '#1a7040', label: 'Exportable' }
  if (s === 'template-only') return { bg: 'rgba(46,46,255,0.08)', color: '#2E2EFF', label: 'Template only' }
  return { bg: 'rgba(255,80,35,0.08)', color: '#c02010', label: 'Not ready' }
}

const sectionMap: Record<string, string[]> = {
  'Sponsor Report': [
    'Sponsor summary and period overview',
    'Capital received and use of funds',
    'Mission progress by funded area',
    'Milestones completed this period',
    'Impact units: data and confidence level',
    'Visual and content deliverables',
    'Governance notes',
    'Next period preview',
  ],
  'Mission Report': [
    'Mission overview and context',
    'Activities and verified outputs',
    'Partner performance review',
    'Impact data and confidence level',
    'Challenges and adjustments',
    'Next milestone plan',
  ],
  'Annual Impact Report': [
    'Year in review — executive summary',
    'Capital raised and allocated',
    'All missions: progress and outcomes',
    'Verified impact units across domains',
    'Governance and accountability summary',
    'Financial transparency statement',
    'Partner and sponsor acknowledgements',
    'Outlook for next year',
  ],
  'Grant Report': [
    'Project summary for grant period',
    'Activities completed and outputs',
    'Budget: planned vs actual',
    'Indicators and results',
    'Challenges and learnings',
    'Appendices: documentation, partner confirmation',
  ],
  'Internal Board Report': [
    'Capital pipeline status',
    'Closed and weighted pipeline',
    'Financial position and runway',
    'Key decisions required',
    'Risks and mitigations',
    'Milestones: completed and upcoming',
  ],
  'Partner Delivery Report': [
    'Partner name and package summary',
    'Deliverables committed',
    'Deliverables completed (with evidence)',
    'Outstanding items and timeline',
    'Sign-off and confirmation',
  ],
}

export default function OSReportsPage() {
  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Reports"
        title="Report Templates"
        subtitle="Reporting infrastructure for sponsors, missions, governance and grants. Build trust through consistent, structured transparency."
      />

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {/* Summary strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '40px' }}>
            {[
              { label: 'Templates', value: String(reportTemplates.length) },
              { label: 'Ready', value: String(reportTemplates.filter(r => r.readiness === 'ready' || r.readiness === 'active').length) },
              { label: 'In draft', value: String(reportTemplates.filter(r => r.readiness === 'draft').length) },
              { label: 'Exportable', value: String(reportTemplates.filter(r => r.exportStatus === 'exportable').length) },
            ].map(m => (
              <div key={m.label} style={{ padding: '14px 18px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, color: '#ffffff', letterSpacing: '-0.03em' }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Quick table */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Report Overview</SectionLabel></div>
            <div style={{ border: '1px solid #1e1a32', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 100px 100px', padding: '10px 20px', background: '#100d24', borderBottom: '1px solid #1e1a32' }}>
                {['Report', 'Audience', 'Frequency', 'Readiness', 'Export'].map(h => (
                  <div key={h} style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070' }}>{h}</div>
                ))}
              </div>
              {reportTemplates.map((r, i) => {
                const eb = exportBadge(r.exportStatus)
                return (
                  <div key={r.id} style={{
                    display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 100px 100px',
                    padding: '14px 20px', borderBottom: i < reportTemplates.length - 1 ? '1px solid #1a172e' : 'none',
                    alignItems: 'center',
                  }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff' }}>{r.name}</div>
                    <div style={{ fontSize: '11px', color: '#8C8C88' }}>{r.audience}</div>
                    <div style={{ fontSize: '11px', color: '#8C8C88' }}>{r.frequency}</div>
                    <div><StatusBadge status={r.readiness} type={readinessType(r.readiness)} /></div>
                    <div>
                      <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '3px 7px', borderRadius: '2px', background: eb.bg, color: eb.color }}>{eb.label}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Full cards */}
          <div>
            <div style={{ marginBottom: '16px' }}><SectionLabel color="#C8FF6B">Report Detail + Structure</SectionLabel></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(480px, 1fr))', gap: '20px' }}>
              {reportTemplates.map(r => {
                const eb = exportBadge(r.exportStatus)
                const sections = sectionMap[r.name] || []
                return (
                  <div key={r.id} style={{ padding: '24px', border: '1px solid #1e1a32', borderRadius: '4px', background: '#100d24' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>{r.name}</div>
                      <div style={{ display: 'flex', gap: '6px', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <StatusBadge status={r.readiness} type={readinessType(r.readiness)} />
                        <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '3px 7px', borderRadius: '2px', background: eb.bg, color: eb.color }}>{eb.label}</span>
                      </div>
                    </div>

                    <div style={{ fontSize: '12px', color: '#8C8C88', lineHeight: 1.5, marginBottom: '16px' }}>{r.purpose}</div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                      <div>
                        <div style={{ fontSize: '9px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Audience</div>
                        <div style={{ fontSize: '11px', color: '#8C8C88' }}>{r.audience}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '9px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Frequency</div>
                        <div style={{ fontSize: '11px', color: '#8C8C88' }}>{r.frequency}</div>
                      </div>
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '9px', color: '#555070', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Linked data sources</div>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {r.linkedData.map(d => (
                          <span key={d} style={{ fontSize: '10px', color: '#8C8C88', padding: '2px 7px', border: '1px solid #1e1a32', borderRadius: '2px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.06em' }}>{d}</span>
                        ))}
                      </div>
                    </div>

                    {sections.length > 0 && (
                      <div style={{ padding: '14px', background: 'rgba(200,255,107,0.03)', border: '1px solid rgba(200,255,107,0.1)', borderRadius: '3px' }}>
                        <div style={{ fontSize: '9px', color: '#C8FF6B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Report structure</div>
                        {sections.map((s, i) => (
                          <div key={i} style={{
                            fontSize: '11px', color: '#6b6885', padding: '5px 0',
                            borderBottom: i < sections.length - 1 ? '1px solid rgba(200,255,107,0.06)' : 'none',
                            display: 'flex', gap: '10px',
                          }}>
                            <span style={{ color: '#2a2540', flexShrink: 0, fontWeight: 700, minWidth: '20px' }}>{String(i + 1).padStart(2, '0')}</span>
                            {s}
                          </div>
                        ))}
                      </div>
                    )}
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
