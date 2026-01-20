import { createClient } from '@/lib/supabase/server'
import { CRMPrediction } from '../../prediction/_lib/queries'

export interface CustomerAnalysis {
  totalCustomers: number
  totalRevenue: number
  avgRevenuePerCustomer: number
  topCustomers: Array<{
    customerName: string
    totalRevenue: number
    opportunityCount: number
    avgPredictedOutcome: number
  }>
  revenueByBizSec: Array<{
    bizSecName: string
    totalRevenue: number
    customerCount: number
  }>
  predictionDistribution: Array<{
    range: string
    count: number
    percentage: number
  }>
  customerLifecycle: Array<{
    progress: string
    count: number
    totalRevenue: number
  }>
  ownerPerformance: Array<{
    owner: string
    totalRevenue: number
    opportunityCount: number
    avgPredictedOutcome: number
    customerCount: number
  }>
  prospectCategories: Array<{
    category: string
    count: number
    totalRevenue: number
    avgPredictedOutcome: number
  }>
}

export async function getCustomerAnalysis(): Promise<CustomerAnalysis> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('v_crm_prediction')
    .select('*')

  if (error) {
    console.error('Error fetching CRM predictions for analysis:', error)
    throw error
  }

  if (!data || data.length === 0) {
    return {
      totalCustomers: 0,
      totalRevenue: 0,
      avgRevenuePerCustomer: 0,
      topCustomers: [],
      revenueByBizSec: [],
      predictionDistribution: [],
      customerLifecycle: [],
      ownerPerformance: [],
      prospectCategories: []
    }
  }

  // Calculate total customers (unique customer names)
  const uniqueCustomers = new Set(data.map(row => row['Customer Name']).filter(Boolean))
  const totalCustomers = uniqueCustomers.size

  // Calculate total revenue
  const totalRevenue = data.reduce((sum, row) => sum + (row.so_plan_amount || 0), 0)

  // Calculate average revenue per customer
  const avgRevenuePerCustomer = totalCustomers > 0 ? totalRevenue / totalCustomers : 0

  // Top customers by revenue
  const customerRevenue = new Map<string, { revenue: number; opportunities: number[]; outcomes: number[] }>()
  data.forEach(row => {
    const customerName = row['Customer Name']
    if (customerName) {
      if (!customerRevenue.has(customerName)) {
        customerRevenue.set(customerName, { revenue: 0, opportunities: [], outcomes: [] })
      }
      const customer = customerRevenue.get(customerName)!
      customer.revenue += row.so_plan_amount || 0
      customer.opportunities.push(row['Opportunity Number'])
      customer.outcomes.push(row.predicted_outcome || 0)
    }
  })

  const topCustomers = Array.from(customerRevenue.entries())
    .map(([customerName, data]) => ({
      customerName,
      totalRevenue: data.revenue,
      opportunityCount: new Set(data.opportunities).size,
      avgPredictedOutcome: data.outcomes.reduce((sum, outcome) => sum + outcome, 0) / data.outcomes.length
    }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 10)

  // Revenue by Business Sector
  const bizSecRevenue = new Map<string, { revenue: number; customers: Set<string> }>()
  data.forEach(row => {
    const bizSec = row['Biz Sec Name'] || 'Unknown'
    const customer = row['Customer Name']

    if (!bizSecRevenue.has(bizSec)) {
      bizSecRevenue.set(bizSec, { revenue: 0, customers: new Set() })
    }

    const sector = bizSecRevenue.get(bizSec)!
    sector.revenue += row.so_plan_amount || 0
    if (customer) sector.customers.add(customer)
  })

  const revenueByBizSec = Array.from(bizSecRevenue.entries())
    .map(([bizSecName, data]) => ({
      bizSecName,
      totalRevenue: data.revenue,
      customerCount: data.customers.size
    }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue)

  // Prediction distribution
  const predictionRanges = [
    { min: 0, max: 25, label: '0-25%' },
    { min: 25, max: 50, label: '25-50%' },
    { min: 50, max: 75, label: '50-75%' },
    { min: 75, max: 100, label: '75-100%' }
  ]

  const predictionDistribution = predictionRanges.map(range => {
    const count = data.filter(row =>
      row.predicted_outcome >= range.min && row.predicted_outcome < range.max
    ).length
    return {
      range: range.label,
      count,
      percentage: data.length > 0 ? (count / data.length) * 100 : 0
    }
  })

  // Customer lifecycle by progress
  const progressStats = new Map<string, { count: number; revenue: number }>()
  data.forEach(row => {
    const progress = row.progress || 'Unknown'
    if (!progressStats.has(progress)) {
      progressStats.set(progress, { count: 0, revenue: 0 })
    }
    const stats = progressStats.get(progress)!
    stats.count++
    stats.revenue += row.so_plan_amount || 0
  })

  const customerLifecycle = Array.from(progressStats.entries())
    .map(([progress, stats]) => ({
      progress,
      count: stats.count,
      totalRevenue: stats.revenue
    }))
    .sort((a, b) => b.count - a.count)

  // Owner performance
  const ownerStats = new Map<string, { revenue: number; opportunities: Set<string>; outcomes: number[]; customers: Set<string> }>()
  data.forEach(row => {
    const owner = row.Owner || 'Unknown'
    const customer = row['Customer Name']

    if (!ownerStats.has(owner)) {
      ownerStats.set(owner, { revenue: 0, opportunities: new Set(), outcomes: [], customers: new Set() })
    }

    const stats = ownerStats.get(owner)!
    stats.revenue += row.so_plan_amount || 0
    stats.opportunities.add(row['Opportunity Number'])
    stats.outcomes.push(row.predicted_outcome || 0)
    if (customer) stats.customers.add(customer)
  })

  const ownerPerformance = Array.from(ownerStats.entries())
    .map(([owner, stats]) => ({
      owner,
      totalRevenue: stats.revenue,
      opportunityCount: stats.opportunities.size,
      avgPredictedOutcome: stats.outcomes.reduce((sum, outcome) => sum + outcome, 0) / stats.outcomes.length,
      customerCount: stats.customers.size
    }))
    .sort((a, b) => b.totalRevenue - a.totalRevenue)

  // Prospect categories
  const categoryStats = new Map<string, { count: number; revenue: number; outcomes: number[] }>()
  data.forEach(row => {
    const category = row['Prospect Category'] || 'Unknown'
    if (!categoryStats.has(category)) {
      categoryStats.set(category, { count: 0, revenue: 0, outcomes: [] })
    }
    const stats = categoryStats.get(category)!
    stats.count++
    stats.revenue += row.so_plan_amount || 0
    stats.outcomes.push(row.predicted_outcome || 0)
  })

  const prospectCategories = Array.from(categoryStats.entries())
    .map(([category, stats]) => ({
      category,
      count: stats.count,
      totalRevenue: stats.revenue,
      avgPredictedOutcome: stats.outcomes.reduce((sum, outcome) => sum + outcome, 0) / stats.outcomes.length
    }))
    .sort((a, b) => b.count - a.count)

  return {
    totalCustomers,
    totalRevenue,
    avgRevenuePerCustomer,
    topCustomers,
    revenueByBizSec,
    predictionDistribution,
    customerLifecycle,
    ownerPerformance,
    prospectCategories
  }
}
