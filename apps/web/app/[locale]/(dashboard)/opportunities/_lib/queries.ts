import { createClient } from '@/lib/supabase/server'

export async function getOpportunities() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('v_crmdata_latest')
    .select('*')
    .order('created_timestamp', { ascending: false })

  return { data, error }
}
