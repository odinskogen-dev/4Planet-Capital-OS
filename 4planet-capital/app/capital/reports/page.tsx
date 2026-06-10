import { PageHeader, SectionLabel, ContentWrap, StatusBadge, DemoNotice } from '@/components/capital/UI'

export default function ReportsPage() {
  return (
    <div>
      <PageHeader
        label="4PLANET_ / Reports"
        title="Sponsor reporting."
        subtitle="Transparent, structured reporting is a core part of every funding relationship."
      />

      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <DemoNotice message="Demo report. Final reports require verified partner data, accounting records and approved impact methodology." />

          <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '64px' }}>
            {/* Report sidebar */}
            <div>
              <div style={{ marginBottom: '24px' }}><SectionLabel>Report details</SectionLabel></div>
              <div style={{ border: '1px solid #E4E4E0', borderRadius: '4px', overflow: 'hidden' }}>
                {[
                  { label: 'Partner', value: 'Founding Partner Demo' },
                  { label: 'Period', value: 'Q1 2026' },
                  { label: 'Capital received', value: '1,500,000 NOK' },
                  { label: 'Report type', value: 'Quarterly' },
                  { label: 'Status', value: 'Demo' },
                  { label: 'Data confidence', value: 'Demo / illustrative' },
                ].map((row, i) => (
                  <div key={i} style={{
                    padding: '14px 20px', display: 'flex', justifyContent: 'space-between',
                    borderBottom: '1px solid #E4E4E0', gap: '16px',
                  }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8C8C88' }}>{row.label}</span>
                    <span style={{ fontSize: '0.875rem', color: '#0A0A0A', fontWeight: 500, textAlign: 'right' }}>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Report content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Partner summary */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '12px' }}>01 — Partner summary</div>
                <div style={{ padding: '24px', border: '1px solid #E4E4E0', borderRadius: '4px' }}>
                  <p style={{ fontSize: '0.9375rem', color: '#0A0A0A', lineHeight: 1.65 }}>
                    Founding Partner Demo is acknowledged as a Founding Partner of 4PLANET for the period Q1 2026. This report documents the use of capital, mission progress, milestones delivered and impact units funded during this period.
                  </p>
                </div>
              </div>

              {/* Use of funds */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '12px' }}>02 — Use of funds</div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #E4E4E0' }}>
                      {['Category', 'Q1 allocation', 'Status'].map(h => (
                        <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Founder / project lead', '175,000 NOK', 'deployed'],
                      ['Development / OS / LSI', '187,500 NOK', 'deployed'],
                      ['Design / content', '112,500 NOK', 'deployed'],
                      ['Impact partner pilots', '100,000 NOK', 'in progress'],
                      ['Legal / governance', '43,750 NOK', 'deployed'],
                      ['Outreach / meetings', '31,250 NOK', 'deployed'],
                      ['Reporting', '37,500 NOK', 'deployed'],
                      ['Buffer (held)', '62,500 NOK', 'held'],
                    ].map(([cat, amt, st], i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #E4E4E0' }}>
                        <td style={{ padding: '12px', fontSize: '0.875rem', color: '#0A0A0A' }}>{cat}</td>
                        <td style={{ padding: '12px', fontSize: '0.875rem', color: '#0A0A0A', fontVariantNumeric: 'tabular-nums' }}>{amt}</td>
                        <td style={{ padding: '12px' }}>
                          <StatusBadge status={st} type={st === 'deployed' ? 'green' : st === 'in progress' ? 'blue' : 'grey'} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mission progress */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '12px' }}>03 — Mission progress</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { mission: 'CLIM4TE', progress: 'Capital Room published. Mission page live. First intelligence layer draft complete.', status: 'in-progress' },
                    { mission: 'SPECIES', progress: 'Mission brief published. Partner outreach initiated. Impact unit framework drafted.', status: 'in-progress' },
                    { mission: 'WH4LES', progress: 'Film treatment in development. Initial science partner conversations begun.', status: 'in-progress' },
                  ].map((row, i) => (
                    <div key={i} style={{ padding: '16px 20px', border: '1px solid #E4E4E0', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0A0A0A', marginBottom: '4px' }}>{row.mission}</div>
                        <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.5 }}>{row.progress}</p>
                      </div>
                      <StatusBadge status={row.status} type="blue" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '12px' }}>04 — Milestones delivered</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {[
                    'Capital Room v1 live at /capital',
                    'Founding Partner package document complete',
                    '4 flagship mission pages published',
                    '12-month budget scenarios published',
                    'Governance draft framework complete',
                    'First 5 warm leads contacted',
                  ].map((m, i) => (
                    <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #E4E4E0', display: 'flex', gap: '10px' }}>
                      <span style={{ color: '#2E2EFF', fontWeight: 700, fontSize: '12px', flexShrink: 0 }}>✓</span>
                      <span style={{ fontSize: '0.875rem', color: '#0A0A0A' }}>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documentation */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '12px' }}>05 — Visual documentation</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {['Capital Room screenshot', 'Mission pages', 'Governance documents', 'Budget model', 'Partner briefing', 'Outreach log'].map((label, i) => (
                    <div key={i} style={{
                      padding: '24px', border: '1px solid #E4E4E0', borderRadius: '4px',
                      textAlign: 'center', background: '#F8F8F6',
                    }}>
                      <div style={{ fontSize: '11px', color: '#8C8C88', lineHeight: 1.4 }}>{label}</div>
                      <div style={{ fontSize: '10px', color: '#C8C8C4', marginTop: '4px' }}>[Attachment]</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next steps */}
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '12px' }}>06 — Next steps / Q2</div>
                <div style={{ padding: '20px', border: '1px solid #E4E4E0', borderRadius: '4px' }}>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      'Impact MVP prototype live',
                      'First grant applications submitted',
                      'Minimum 3 partner conversations in progress',
                      'M4GAZINE issue 01 published',
                      'LSI public UX improved',
                    ].map((s, i) => (
                      <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '0.875rem', color: '#0A0A0A' }}>
                        <span style={{ color: '#2E2EFF', flexShrink: 0 }}>→</span>{s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
