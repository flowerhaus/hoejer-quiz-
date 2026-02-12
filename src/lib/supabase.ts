import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { QuizResult } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Only create client if both values are present
let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export async function saveQuizResult(result: Omit<QuizResult, 'id' | 'created_at'>): Promise<{ success: boolean; error?: string }> {
  // Skip if Supabase is not configured
  if (!supabase) {
    console.log('Supabase ikke konfigureret - resultat blev ikke gemt');
    return { success: true };
  }

  try {
    const { error } = await supabase
      .from('quiz_results')
      .insert([{
        name: result.name,
        age: result.age,
        email: result.email,
        answers: result.answers,
        scores: result.scores,
        profile_id: result.profile_id,
        profile_name: result.profile_name
      }]);

    if (error) {
      console.error('Fejl ved gemning:', error);
      return { success: false, error: error.message };
    }

    console.log('Resultat gemt i database');
    return { success: true };
  } catch (err) {
    console.error('Fejl ved gemning:', err);
    return { success: false, error: 'Kunne ikke gemme resultatet' };
  }
}
