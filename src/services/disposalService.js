import { supabase } from '../utils/supabaseClient';

export async function addDisposalHistory(userId, wasteType, binId) {
  try {
    const { data, error } = await supabase
      .from('disposal_history')
      .insert([
        {
          user_id: userId,
          waste_type: wasteType,
          bin_id: binId,
          date_disposed: new Date().toISOString(),
        }
      ])
      .select();

    if (error) {
      throw error;
    }

    return data;
  } catch (err) {
    console.error('Error adding disposal history:', err);
    throw err;
  }
}

export async function getUserDisposalHistory(userId) {
  try {
    const { data, error } = await supabase
      .from('disposal_history')
      .select('*')
      .eq('user_id', userId)
      .order('date_disposed', { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching disposal history:', err);
    return [];
  }
}

export function formatHistoryForDisplay(historyRecords) {
  if (!historyRecords || historyRecords.length === 0) return [];
  
  return historyRecords.map(record => ({
    date: new Date(record.date_disposed).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    type: record.waste_type,
    binId: record.bin_id,
    timestamp: record.date_disposed,
  }));
}
