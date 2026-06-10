// 4PLANET Capital System — Core Types
// Future: replace static data with Supabase tables.

export type Domain = 'OCE4N_' | 'E4RTH_' | 'S4PIENS_' | '4CULTURE_'

export type MissionStatus = 'concept' | 'planning' | 'active' | 'funded' | 'complete'
export type Priority = 'flagship' | 'high' | 'medium' | 'pipeline'

export interface Mission {
  id: string
  name: string
  domain: Domain
  tagline: string
  statement: string
  whatItFunds: string
  sponsorFit: string
  impactUnit?: string
  status: MissionStatus
  fundingNeed: number
  securedFunding: number
  priority: Priority
  flagship: boolean
}

export type PackageReadiness = 'draft' | 'ready' | 'needs-legal' | 'live' | 'archived'

export interface FundingPackage {
  id: string
  name: string
  amountMin: number
  amountMax: number
  targetFunder: string
  whatItFunds: string
  partnerReceives: string[]
  reportingOutput: string
  strategicValue: string
  relevantMissions: string[]
  suggestedNextStep: string
  readiness: PackageReadiness
  isPublic: boolean
  notes?: string
}

export type LeadStatus =
  | 'research'
  | 'warm-intro-needed'
  | 'ready-to-contact'
  | 'contacted'
  | 'meeting-booked'
  | 'proposal-sent'
  | 'negotiation'
  | 'closed-won'
  | 'closed-lost'

export type LeadType =
  | 'patron'
  | 'sponsor'
  | 'foundation'
  | 'grantmaker'
  | 'strategic-partner'
  | 'corporate-partner'
  | 'cultural-partner'
  | 'public-institution'

export type RelationshipStrength = 'none' | 'cold' | 'warm' | 'strong' | 'trusted'

export interface Lead {
  id: string
  name: string
  organisation: string
  type: LeadType
  relationshipStrength: RelationshipStrength
  warmIntro: boolean
  packageFit: string
  askAmount: number
  probability: number
  status: LeadStatus
  nextAction: string
  deadline?: string
  notes: string
  isDemo: true
}

export type GrantStatus =
  | 'research'
  | 'eligible'
  | 'needs-review'
  | 'draft'
  | 'submitted'
  | 'follow-up'
  | 'won'
  | 'rejected'

export interface GrantOpportunity {
  id: string
  name: string
  organisation: string
  category: string
  fit: 'strong' | 'medium' | 'weak'
  amountMin: number
  amountMax: number
  deadline?: string
  status: GrantStatus
  requiredDocuments: string[]
  linkedMission: string
  nextTask: string
  probability: number
  notes: string
  isDemo: true
}

export interface BudgetItem {
  id: string
  category: string
  description: string
  amount: number
  isPublic: boolean
  notes?: string
}

export interface BudgetScenario {
  id: string
  name: string
  totalAmount: number
  monthlyBurn: number
  items: BudgetItem[]
  unlocks: string[]
}

export interface Milestone {
  id: string
  phase: '0-30' | '30-90' | '90-180' | '180-365'
  title: string
  description: string
  category: string
  status: 'pending' | 'in-progress' | 'complete'
}

export interface ImpactUnit {
  id: string
  missionId: string
  metric: string
  unit: string
  currentValue: number
  targetValue: number
  methodology: string
  confidence: 'high' | 'medium' | 'low' | 'estimated'
}

export interface ReportTemplate {
  id: string
  name: string
  purpose: string
  audience: string
  frequency: string
  linkedData: string[]
  readiness: 'draft' | 'ready' | 'approved' | 'active'
  exportStatus: 'not-ready' | 'template-only' | 'exportable'
}

export interface GovernanceDocument {
  id: string
  name: string
  description: string
  status: 'draft' | 'needs-legal' | 'approved' | 'active'
  lastUpdated: string
  category: string
}

export interface Task {
  id: string
  title: string
  category: string
  owner: string
  dueDate?: string
  linkedLead?: string
  linkedGrant?: string
  linkedPackage?: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  status: 'todo' | 'in-progress' | 'done' | 'blocked'
}

export interface CapitalScenario {
  name: string
  year1Min: number
  year1Max: number
  year3Min: number
  year3Max: number
  year5Min: number
  year5Max: number
  year10Min: number
  year10Max: number
}

export interface RevenueEngine {
  id: string
  name: string
  description: string
  earlyPotential: string
  fiveYearPotential: string
  tenYearPotential: string
  riskLevel: 'low' | 'medium' | 'high'
  buildRequirement: string
}
