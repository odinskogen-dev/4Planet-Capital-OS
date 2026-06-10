import { PageHeader, SectionLabel, ContentWrap, StatusBadge } from '@/components/capital/UI'

const milestones = [
  {
    phase: '0–30 days',
    label: 'Foundation',
    color: '#2E2EFF',
    items: [
      { title: 'Capital Room v1', desc: 'Public-facing capital room live. All external routes functional.', cat: 'development' },
      { title: 'Founding Partner package', desc: 'Package document, proposal template and briefing ready.', cat: 'funding' },
      { title: '4 flagship mission pages', desc: 'CLIM4TE, AM4ZONIA, SPECIES, WH4LES — full briefs published.', cat: 'content' },
      { title: 'ODIN founder story', desc: 'Founder page live with context, lineage and vision.', cat: 'content' },
      { title: '12-month budget', desc: 'All five scenarios documented. Public version published.', cat: 'finance' },
      { title: 'Governance stack draft', desc: 'Governance framework document, related party and procurement policies — draft.', cat: 'legal' },
      { title: 'Warm outreach list', desc: 'Top 15 leads identified, research complete, intro paths mapped.', cat: 'funding' },
    ],
  },
  {
    phase: '30–90 days',
    label: 'Outreach + proof',
    color: '#3AE86F',
    items: [
      { title: 'Impact MVP preview', desc: 'First version of impact metrics framework with 2 demo missions.', cat: 'development' },
      { title: 'Sponsor report template', desc: 'Full reporting template tested and ready for delivery.', cat: 'reporting' },
      { title: 'LSI public UX', desc: 'Living Systems Intelligence public interface improvement — better onboarding.', cat: 'development' },
      { title: 'WH4LES concept package', desc: 'Film treatment, production brief and funding proposal ready.', cat: 'content' },
      { title: 'Grant pipeline', desc: '8+ grant opportunities researched, prioritised, with draft applications in progress.', cat: 'funding' },
      { title: 'First partner conversations', desc: 'Minimum 5 formal conversations with foundations or sponsors underway.', cat: 'funding' },
    ],
  },
  {
    phase: '90–180 days',
    label: 'First close',
    color: '#3CD6CE',
    items: [
      { title: 'First funding closed', desc: 'Minimum 750k NOK secured from one founding partner or grant.', cat: 'funding' },
      { title: 'First mission sponsor', desc: 'One mission partner relationship confirmed and documented.', cat: 'funding' },
      { title: 'First impact partners', desc: 'Two verified on-the-ground partners onboarded and active.', cat: 'partner' },
      { title: 'Sponsor dashboard prototype', desc: 'First working sponsor portal for progress reporting.', cat: 'development' },
      { title: 'M4GAZINE starter issue', desc: 'First editorial issue published, online and physical.', cat: 'content' },
      { title: '4PLANET OS internal backend', desc: 'Capital OS, grant pipeline and task tracking operational.', cat: 'development' },
    ],
  },
  {
    phase: '180–365 days',
    label: 'First year',
    color: '#C8FF6B',
    items: [
      { title: 'First annual impact report', desc: 'Complete, verified annual impact report delivered to all partners.', cat: 'reporting' },
      { title: '4 impact units live', desc: 'Four missions with live, verifiable impact units and data.', cat: 'impact' },
      { title: '500–2,500 members', desc: 'Membership programme live with first cohort of 4PLANET members.', cat: 'growth' },
      { title: 'Institutional LSI pilot', desc: 'First university or research institution using LSI platform.', cat: 'development' },
      { title: 'Sponsor portfolio', desc: 'Three or more active sponsors with live reporting.', cat: 'funding' },
      { title: 'Public launch campaign', desc: 'Coordinated launch campaign with M4GAZINE, social, events and press.', cat: 'campaign' },
    ],
  },
]

const catColor = (cat: string) => {
  const map: Record<string, string> = {
    development: '#2E2EFF',
    funding: '#3AE86F',
    content: '#C8FF6B',
    legal: '#FF5023',
    finance: '#3CD6CE',
    reporting: '#8C8C88',
    partner: '#3AE86F',
    impact: '#3CD6CE',
    growth: '#C8FF6B',
    campaign: '#FF7D50',
  }
  return map[cat] || '#8C8C88'
}

export default function RoadmapPage() {
  return (
    <div>
      <PageHeader
        label="4PLANET_ / Roadmap"
        title="30 / 90 / 180 / 365 days."
        subtitle="What gets built, in what order, and what it enables."
      />

      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            {milestones.map((phase) => (
              <div key={phase.phase}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '32px' }}>
                  <div style={{ width: '4px', height: '28px', background: phase.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '4px' }}>
                      Phase — {phase.phase}
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.02em', color: '#0A0A0A' }}>{phase.label}</h2>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#E4E4E0', marginLeft: '20px' }}>
                  {phase.items.map((item, i) => (
                    <div key={i} style={{ padding: '24px 24px', background: '#ffffff' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: catColor(item.cat), flexShrink: 0 }} />
                        <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88' }}>{item.cat}</span>
                      </div>
                      <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#0A0A0A', marginBottom: '6px', lineHeight: 1.3 }}>{item.title}</div>
                      <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
