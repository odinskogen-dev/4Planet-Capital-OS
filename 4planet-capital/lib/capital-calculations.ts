import type { Lead, BudgetItem, BudgetScenario, Mission } from '@/data/types'

export function calculateWeightedPipeline(leads: Lead[]): number {
  return leads.reduce((sum, lead) => sum + (lead.askAmount * lead.probability) / 100, 0)
}

export function calculateTotalPipeline(leads: Lead[]): number {
  return leads
    .filter(l => !['closed-lost', 'research'].includes(l.status))
    .reduce((sum, lead) => sum + lead.askAmount, 0)
}

export function calculateClosedAmount(leads: Lead[]): number {
  return leads
    .filter(l => l.status === 'closed-won')
    .reduce((sum, lead) => sum + lead.askAmount, 0)
}

export function calculateGapToTarget(target: number, closed: number): number {
  return Math.max(0, target - closed)
}

export function calculateRunway(availableBudget: number, monthlyBurn: number): number {
  if (monthlyBurn === 0) return 0
  return Math.floor(availableBudget / monthlyBurn)
}

export function calculateBudgetPercentages(items: BudgetItem[]): Array<BudgetItem & { percentage: number }> {
  const total = items.reduce((sum, item) => sum + item.amount, 0)
  return items.map(item => ({
    ...item,
    percentage: total > 0 ? Math.round((item.amount / total) * 100) : 0,
  }))
}

export function calculateMissionFundingGap(mission: Mission): number {
  return Math.max(0, mission.fundingNeed - mission.securedFunding)
}

export function calculateMissionFundingProgress(mission: Mission): number {
  if (mission.fundingNeed === 0) return 0
  return Math.min(100, Math.round((mission.securedFunding / mission.fundingNeed) * 100))
}

export function calculateScenarioRange(scenario: { min: number; max: number }): string {
  return `${formatMNOK(scenario.min)}–${formatMNOK(scenario.max)}`
}

export function formatNOK(amount: number): string {
  if (amount === 0) return '0 NOK'
  if (amount >= 1000000) {
    const m = amount / 1000000
    return `${m % 1 === 0 ? m : m.toFixed(1)} MNOK`
  }
  if (amount >= 1000) {
    const k = amount / 1000
    return `${k % 1 === 0 ? k : k.toFixed(0)}k NOK`
  }
  return `${amount.toLocaleString('no-NO')} NOK`
}

export function formatMNOK(amountInNOK: number): string {
  const m = amountInNOK / 1000000
  if (m < 1) return `${Math.round(amountInNOK / 1000)}k`
  return `${m % 1 === 0 ? m : m.toFixed(0)}M`
}

export function calculatePipelineSummary(leads: Lead[], target: number) {
  const total = calculateTotalPipeline(leads)
  const weighted = calculateWeightedPipeline(leads)
  const closed = calculateClosedAmount(leads)
  const gap = calculateGapToTarget(target, closed)
  const activeLeads = leads.filter(l => !['research', 'closed-lost', 'closed-won'].includes(l.status))
  const warmLeads = leads.filter(l => ['meeting-booked', 'proposal-sent', 'negotiation'].includes(l.status))

  return { total, weighted, closed, gap, activeLeads: activeLeads.length, warmLeads: warmLeads.length }
}

export function getLeadsByStatus(leads: Lead[]) {
  const stages = [
    'research',
    'warm-intro-needed',
    'ready-to-contact',
    'contacted',
    'meeting-booked',
    'proposal-sent',
    'negotiation',
    'closed-won',
    'closed-lost',
  ] as const

  return stages.map(stage => ({
    stage,
    leads: leads.filter(l => l.status === stage),
  }))
}

export function calculateScenarioRunway(scenario: BudgetScenario): number {
  return calculateRunway(scenario.totalAmount, scenario.monthlyBurn)
}
