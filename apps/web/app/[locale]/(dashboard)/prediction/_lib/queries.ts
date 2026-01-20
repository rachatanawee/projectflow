import { createClient } from '@/lib/supabase/server'

export interface CRMPrediction {
  id?: string
  win_probability_percent: number
  topic: string
  'Customer Name': string
  'Income Code': string
  'Solution Name': string
  'Prospect Category': string
  'Created Date': string
  'Biz Sec Name': string
  'BANTI Score (Total)': number
  Owner: string
  progress: string
  'Opportunity Number': string
  activities_total: number
  so_plan_amount: number
  'So Plan Date': string
}

export async function getCRMPredictions() {
  const supabase = await createClient()
  
  // Try accessing the view directly without schema specification
  // If the view is in a different schema, you need to:
  // 1. Create a view in public schema that references crmpredit_svr.v_crm_prediction
  // 2. Or expose the crmpredit_svr schema in Supabase settings
  const { data, error } = await supabase
    .from('v_crm_prediction')
    .select('*')

  console.log('Fetched data:', data)
  console.log('Error:', error)
  console.log('Data length:', data?.length)

  if (error) {
    console.error('Error fetching CRM predictions:', error)
    return { data: [], error }
  }

  // Add unique id to each row to handle duplicate Opportunity Numbers
  const dataWithIds = data?.map((row, index) => ({
    ...row,
    id: `${row['Opportunity Number']}-${index}`
  })) || []

  return { data: dataWithIds as CRMPrediction[], error: null }
}
