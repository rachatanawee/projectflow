import { createClient } from '@/lib/supabase/server'

export interface ComparePredict {
  id?: string
  'Prospect Category': string
  topic: string
  'Income Code': string
  win_probability_percent: number
  source_progress: string
  target_progress: string
  so_plan_amount: number
  created_timestamp: string
}

export async function getComparePredictions() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('v_compare_predict')
    .select('*')

  if (error) {
    console.error('Error fetching compare predictions:', error)
    return { data: [], error }
  }

  const dataWithIds = data?.map((row, index) => ({
    ...row,
    id: `${row.topic}-${row['Income Code']}-${index}`
  })) || []

  return { data: dataWithIds as ComparePredict[], error: null }
}
