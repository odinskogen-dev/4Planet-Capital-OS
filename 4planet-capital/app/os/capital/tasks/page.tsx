import { PageHeaderDark, ContentWrap, SectionLabel } from '@/components/capital/UI'
import type { Task } from '@/data/types'

const tasks: Task[] = [
  // Critical
  { id: 't001', title: 'Finalise Brønnøysund organisation registration', category: 'legal', owner: 'Odin', dueDate: '2026-06-20', priority: 'critical', status: 'in-progress' },
  { id: 't002', title: 'Complete draft governance policy', category: 'legal', owner: 'Odin', dueDate: '2026-06-25', priority: 'critical', status: 'in-progress' },
  { id: 't003', title: 'Warm intro research — Grieg Foundation contact path', category: 'outreach', owner: 'Odin', dueDate: '2026-06-30', linkedLead: 'l002', priority: 'critical', status: 'todo' },
  { id: 't004', title: 'Kulturdirektoratet application — final draft', category: 'grant', owner: 'Odin', dueDate: '2026-07-01', linkedGrant: 'g003', priority: 'critical', status: 'in-progress' },
  // High
  { id: 't005', title: 'Capital Room: final copy review and QA', category: 'content', owner: 'Odin', dueDate: '2026-06-22', priority: 'high', status: 'in-progress' },
  { id: 't006', title: 'Deploy 4PLANET Capital System to Cloudflare Pages', category: 'development', owner: 'Odin', dueDate: '2026-06-22', priority: 'high', status: 'todo' },
  { id: 't007', title: 'Founding Partner proposal v1 — Odin review', category: 'content', owner: 'Odin', dueDate: '2026-06-28', linkedPackage: 'founding-partner', priority: 'high', status: 'todo' },
  { id: 't008', title: 'WH4LES concept brief — 2-page version', category: 'content', owner: 'Odin', dueDate: '2026-07-05', priority: 'high', status: 'todo' },
  { id: 't009', title: 'Oslo Bylivstilskudd — confirm eligibility and submit', category: 'grant', owner: 'Odin', dueDate: '2026-07-15', linkedGrant: 'g001', priority: 'high', status: 'todo' },
  { id: 't010', title: 'Book skatteattest from Skatteetaten', category: 'legal', owner: 'Odin', dueDate: '2026-06-30', priority: 'high', status: 'todo' },
  // Medium
  { id: 't011', title: 'Sparebankstiftelsen DNB — research giving history and criteria', category: 'outreach', owner: 'Odin', dueDate: '2026-07-10', linkedLead: 'l003', priority: 'medium', status: 'todo' },
  { id: 't012', title: 'Draft Founding Partner one-pager (PDF-ready)', category: 'content', owner: 'Odin', dueDate: '2026-07-15', priority: 'medium', status: 'todo' },
  { id: 't013', title: 'Identify tree-planting partner for 4PLAY programme', category: 'partner', owner: 'Odin', dueDate: '2026-07-20', priority: 'medium', status: 'todo' },
  { id: 't014', title: 'LSI platform: public UX review and improvement notes', category: 'development', owner: 'Odin', dueDate: '2026-07-20', priority: 'medium', status: 'todo' },
  { id: 't015', title: 'Sponsor report template — first complete version', category: 'report', owner: 'Odin', dueDate: '2026-07-25', priority: 'medium', status: 'todo' },
  { id: 't016', title: 'Research Grønn Plattform consortium partners', category: 'grant', owner: 'Odin', linkedGrant: 'g004', dueDate: '2026-08-01', priority: 'medium', status: 'todo' },
  { id: 't017', title: 'M4GAZINE issue 01 — content plan and editorial', category: 'content', owner: 'Odin', dueDate: '2026-08-15', priority: 'medium', status: 'todo' },
  { id: 't018', title: 'DNB corporate partner — identify CSR contact', category: 'outreach', owner: 'Odin', linkedLead: 'l007', dueDate: '2026-07-30', priority: 'medium', status: 'todo' },
  // Low
  { id: 't019', title: 'Research EU LIFE programme consortium criteria', category: 'grant', owner: 'Odin', linkedGrant: 'g007', dueDate: '2026-09-01', priority: 'low', status: 'todo' },
  { id: 't020', title: 'Annual impact report template — first structure draft', category: 'report', owner: 'Odin', dueDate: '2026-09-15', priority: 'low', status: 'todo' },
  { id: 't021', title: 'Ferd / Storebrand — research ocean/sustainability portfolio', category: 'outreach', owner: 'Odin', dueDate: '2026-09-01', priority: 'low', status: 'todo' },
  { id: 't022', title: '4PLANET OS: Supabase migration prep — data model review', category: 'development', owner: 'Odin', dueDate: '2026-09-30', priority: 'low', status: 'todo' },
  // Done
  { id: 't023', title: 'Capital Room v1 build complete', category: 'development', owner: 'Odin', dueDate: '2026-06-10', priority: 'critical', status: 'done' },
  { id: 't024', title: 'Capital OS dashboard and leads CRM complete', category: 'development', owner: 'Odin', dueDate: '2026-06-10', priority: 'critical', status: 'done' },
  { id: 't025', title: 'Demo data set: 25 leads and 8 grants', category: 'content', owner: 'Odin', dueDate: '2026-06-10', priority: 'high', status: 'done' },
]

const priorityOrder = ['critical', 'high', 'medium', 'low']
const statusOrder = ['todo', 'in-progress', 'blocked', 'done']

const priorityColor: Record<string, { bg: string; color: string; border: string }> = {
  critical: { bg: 'rgba(255,80,35,0.08)', color: '#c02010', border: 'rgba(255,80,35,0.2)' },
  high: { bg: 'rgba(255,180,0,0.08)', color: '#8a5000', border: 'rgba(255,180,0,0.2)' },
  medium: { bg: 'rgba(200,255,107,0.08)', color: '#4a6010', border: 'rgba(200,255,107,0.2)' },
  low: { bg: '#1e1a32', color: '#555070', border: '#2a2540' },
}

const categoryLabels: Record<string, string> = {
  outreach: 'Outreach', grant: 'Grant', legal: 'Legal', budget: 'Budget',
  content: 'Content', development: 'Dev', report: 'Report',
  meeting: 'Meeting', partner: 'Partner', founder: 'Founder',
}

function statusDot(s: string) {
  if (s === 'done') return '#3AE86F'
  if (s === 'in-progress') return '#2E2EFF'
  if (s === 'blocked') return '#FF5023'
  return '#2a2540'
}

export default function TasksPage() {
  const done = tasks.filter(t => t.status === 'done').length
  const inProgress = tasks.filter(t => t.status === 'in-progress').length
  const critical = tasks.filter(t => t.priority === 'critical' && t.status !== 'done').length
  const overdue = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done').length

  return (
    <div style={{ background: '#0D0A1E', minHeight: '100vh' }}>
      <PageHeaderDark
        label="Capital OS — Tasks"
        title="Task Board"
        subtitle="All capital, outreach, legal, grant and development tasks. Sorted by priority."
      />

      {/* Metrics */}
      <div style={{ borderBottom: '1px solid #1e1a32', padding: '20px 0', background: '#0D0A1E' }}>
        <ContentWrap>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            {[
              { label: 'Total tasks', value: String(tasks.length) },
              { label: 'In progress', value: String(inProgress), accent: true },
              { label: 'Done', value: String(done) },
              { label: 'Critical open', value: String(critical), warn: critical > 0 },
              { label: 'Overdue', value: String(overdue), warn: overdue > 0 },
            ].map(m => (
              <div key={m.label} style={{
                padding: '14px 18px',
                border: `1px solid ${(m as any).warn && (m as any).warn !== false ? 'rgba(255,80,35,0.2)' : m.accent ? 'rgba(46,46,255,0.2)' : '#1e1a32'}`,
                borderRadius: '4px',
                background: (m as any).warn && (m as any).warn !== false ? 'rgba(255,80,35,0.04)' : m.accent ? 'rgba(46,46,255,0.05)' : '#100d24',
              }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555070', marginBottom: '6px' }}>{m.label}</div>
                <div style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-0.03em', color: (m as any).warn && (m as any).warn !== false ? '#ff6b50' : m.accent ? '#6060ff' : '#ffffff' }}>{m.value}</div>
              </div>
            ))}
          </div>
        </ContentWrap>
      </div>

      <div style={{ padding: '32px 0 80px', background: '#0D0A1E' }}>
        <ContentWrap>

          {priorityOrder.map(priority => {
            const priorityTasks = tasks
              .filter(t => t.priority === priority)
              .sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status))

            const pc = priorityColor[priority]
            const openCount = priorityTasks.filter(t => t.status !== 'done').length

            return (
              <div key={priority} style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #1e1a32' }}>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                    padding: '3px 9px', borderRadius: '2px', background: pc.bg, color: pc.color, border: `1px solid ${pc.border}`,
                  }}>{priority}</span>
                  <span style={{ fontSize: '10px', color: '#555070' }}>{openCount} open · {priorityTasks.filter(t => t.status === 'done').length} done</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                  {priorityTasks.map(task => {
                    const isDone = task.status === 'done'
                    return (
                      <div key={task.id} style={{
                        display: 'grid', gridTemplateColumns: '20px 1fr 100px 80px 120px 100px',
                        gap: '16px', padding: '12px 16px', borderRadius: '3px',
                        background: isDone ? 'rgba(255,255,255,0.01)' : '#100d24',
                        border: '1px solid #1a172e',
                        alignItems: 'center',
                        opacity: isDone ? 0.5 : 1,
                      }}>
                        {/* Status dot */}
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: statusDot(task.status), flexShrink: 0 }} />

                        {/* Title */}
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 500, color: isDone ? '#555070' : '#ffffff', lineHeight: 1.3, textDecoration: isDone ? 'line-through' : 'none' }}>
                            {task.title}
                          </div>
                          {(task.linkedLead || task.linkedGrant || task.linkedPackage) && (
                            <div style={{ fontSize: '10px', color: '#2a2540', marginTop: '2px' }}>
                              {task.linkedLead && `Lead: ${task.linkedLead}`}
                              {task.linkedGrant && `Grant: ${task.linkedGrant}`}
                              {task.linkedPackage && `Package: ${task.linkedPackage}`}
                            </div>
                          )}
                        </div>

                        {/* Category */}
                        <div>
                          <span style={{ fontSize: '10px', color: '#8C8C88', padding: '2px 7px', border: '1px solid #1e1a32', borderRadius: '2px', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.06em' }}>
                            {categoryLabels[task.category] || task.category}
                          </span>
                        </div>

                        {/* Owner */}
                        <div style={{ fontSize: '11px', color: '#555070' }}>{task.owner}</div>

                        {/* Due date */}
                        <div style={{ fontSize: '11px', color: task.dueDate && new Date(task.dueDate) < new Date() && !isDone ? '#ff6b50' : '#555070' }}>
                          {task.dueDate || '—'}
                        </div>

                        {/* Status */}
                        <div>
                          <span style={{
                            fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
                            padding: '3px 7px', borderRadius: '2px',
                            background: task.status === 'done' ? 'rgba(58,232,111,0.1)' : task.status === 'in-progress' ? 'rgba(46,46,255,0.08)' : task.status === 'blocked' ? 'rgba(255,80,35,0.08)' : 'transparent',
                            color: task.status === 'done' ? '#1a7040' : task.status === 'in-progress' ? '#2E2EFF' : task.status === 'blocked' ? '#c02010' : '#555070',
                            border: `1px solid ${task.status === 'done' ? 'rgba(58,232,111,0.2)' : task.status === 'in-progress' ? 'rgba(46,46,255,0.2)' : task.status === 'blocked' ? 'rgba(255,80,35,0.2)' : '#1e1a32'}`,
                          }}>{task.status.replace('-', ' ')}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}

        </ContentWrap>
      </div>
    </div>
  )
}
