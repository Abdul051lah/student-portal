import { supabase } from '../lib/supabase';

export async function getMyAssignments() {
  const { data, error } = await supabase
    .from('assignments')
    .select(`
      id,
      title,
      description,
      due_at,
      max_points,
      course:courses (
        code,
        title
      )
    `)
    .order('due_at', { ascending: true });

  if (error) {
    throw error;
  }

  return data;
}