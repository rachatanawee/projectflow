import { createClient } from '@/lib/supabase/server'

export async function getCRMSummary() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('v_crm_prediction')
    .select('win_probability_percent, "Customer Name", "Solution Name", Owner')

  if (error) {
    console.error('Error fetching CRM summary:', error)
    return {
      winLost: { win: 0, lost: 0 },
      winProbabilityDistribution: [],
      topCustomers: [],
      topSolutions: [],
      topOwners: []
    }
  }

  const winLost = data.reduce((acc, row) => {
    if (row.win_probability_percent >= 50) acc.win++
    else acc.lost++
    return acc
  }, { win: 0, lost: 0 })

  // Calculate win probability distribution
  const probabilityRanges = [
    { range: '0-20%', min: 0, max: 20, count: 0 },
    { range: '21-40%', min: 21, max: 40, count: 0 },
    { range: '41-60%', min: 41, max: 60, count: 0 },
    { range: '61-80%', min: 61, max: 80, count: 0 },
    { range: '81-100%', min: 81, max: 100, count: 0 }
  ]

  data.forEach(row => {
    const percent = row.win_probability_percent
    const range = probabilityRanges.find(r => percent >= r.min && percent <= r.max)
    if (range) range.count++
  })

  const winProbabilityDistribution = probabilityRanges.map(r => ({
    range: r.range,
    count: r.count
  }))

  const customerCounts = data.reduce((acc: Record<string, number>, row) => {
    const customer = row['Customer Name']
    if (customer) acc[customer] = (acc[customer] || 0) + 1
    return acc
  }, {})
  const topCustomers = Object.entries(customerCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }))

  const solutionCounts = data.reduce((acc: Record<string, number>, row) => {
    const solution = row['Solution Name']
    if (solution) acc[solution] = (acc[solution] || 0) + 1
    return acc
  }, {})
  const topSolutions = Object.entries(solutionCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }))

  const ownerCounts = data.reduce((acc: Record<string, number>, row) => {
    const owner = row.Owner
    if (owner) acc[owner] = (acc[owner] || 0) + 1
    return acc
  }, {})
  const topOwners = Object.entries(ownerCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }))

  return {
    winLost,
    winProbabilityDistribution,
    topCustomers,
    topSolutions,
    topOwners
  }
}
