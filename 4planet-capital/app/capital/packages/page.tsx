import { fundingPackages } from '@/data/packages'
import { PageHeader, SectionLabel, StatusBadge, ContentWrap } from '@/components/capital/UI'
import { formatNOK } from '@/lib/capital-calculations'

export default function PackagesPage() {
  return (
    <div>
      <PageHeader
        label="4PLANET_ / Funding Packages"
        title="Partner and funding packages."
        subtitle="Each package funds a defined scope of work and delivers named reporting, recognition and strategic value."
      />

      <div style={{ padding: '20px 0', background: '#F8F8F6', borderBottom: '1px solid #E4E4E0' }}>
        <ContentWrap>
          <p style={{ fontSize: '0.875rem', color: '#4A4A46', lineHeight: 1.6, maxWidth: '680px' }}>
            If capital goes through a foundation or non-profit structure, no equity or financial return is implied.
            Terms used: funding, partnership, sponsorship, grant, mission funding, patron. Impact return and strategic value, not investor ROI.
          </p>
        </ContentWrap>
      </div>

      <section style={{ padding: '64px 0' }}>
        <ContentWrap>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: '#E4E4E0' }}>
            {fundingPackages.map((pkg) => (
              <div key={pkg.id} style={{
                background: '#ffffff',
                padding: '40px 40px',
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '280px 1fr 1fr',
                  gap: '48px',
                  alignItems: 'start',
                }}>
                  {/* Left: name + amount */}
                  <div>
                    <div style={{ marginBottom: '16px' }}>
                      <StatusBadge
                        status={pkg.readiness}
                        type={pkg.readiness === 'live' || pkg.readiness === 'ready' ? 'green' : pkg.readiness === 'draft' ? 'grey' : 'yellow'}
                      />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '8px', color: '#0A0A0A' }}>
                      {pkg.name}
                    </h3>
                    <div style={{
                      fontSize: '1.5rem', fontWeight: 500, letterSpacing: '-0.03em',
                      color: '#2E2EFF', marginBottom: '8px',
                    }}>
                      {formatNOK(pkg.amountMin)}–{formatNOK(pkg.amountMax)}
                    </div>
                    <div style={{ fontSize: '0.8125rem', color: '#8C8C88', lineHeight: 1.5 }}>
                      {pkg.targetFunder}
                    </div>
                  </div>

                  {/* Middle: what it funds + receives */}
                  <div>
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '8px' }}>What it funds</div>
                      <p style={{ fontSize: '0.875rem', color: '#0A0A0A', lineHeight: 1.6 }}>{pkg.whatItFunds}</p>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '8px' }}>Partner receives</div>
                      <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {pkg.partnerReceives.map((item, i) => (
                          <li key={i} style={{ fontSize: '0.8125rem', color: '#4A4A46', padding: '4px 0', display: 'flex', gap: '8px' }}>
                            <span style={{ color: '#2E2EFF', flexShrink: 0 }}>—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right: strategic value + next step */}
                  <div>
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '8px' }}>Strategic value</div>
                      <p style={{ fontSize: '0.875rem', color: '#4A4A46', lineHeight: 1.6 }}>{pkg.strategicValue}</p>
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '8px' }}>Reporting</div>
                      <p style={{ fontSize: '0.8125rem', color: '#4A4A46', lineHeight: 1.5 }}>{pkg.reportingOutput}</p>
                    </div>
                    <div style={{
                      padding: '16px', background: '#F8F8F6', borderLeft: '2px solid #2E2EFF',
                    }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8C8C88', marginBottom: '6px' }}>Suggested next step</div>
                      <p style={{ fontSize: '0.8125rem', color: '#0A0A0A', lineHeight: 1.5 }}>{pkg.suggestedNextStep}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </section>
    </div>
  )
}
