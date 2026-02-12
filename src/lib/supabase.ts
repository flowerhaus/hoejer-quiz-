import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { QuizResult, Question, Profile } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Only create client if both values are present
let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

// Fetch questions from Supabase
export async function fetchQuestions(): Promise<Question[]> {
  if (!supabase) {
    console.log('Supabase ikke konfigureret - bruger fallback data');
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('Fejl ved hentning af spørgsmål:', error);
      return [];
    }

    // Transform database format to app format
    return data.map(q => ({
      id: q.sort_order,
      question: q.question,
      answers: typeof q.answers === 'string' ? JSON.parse(q.answers) : q.answers
    }));
  } catch (err) {
    console.error('Fejl ved hentning af spørgsmål:', err);
    return [];
  }
}

// Fetch profiles from Supabase
export async function fetchProfiles(): Promise<Profile[]> {
  if (!supabase) {
    console.log('Supabase ikke konfigureret - bruger fallback data');
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('quiz_profiles')
      .select('*');

    if (error) {
      console.error('Fejl ved hentning af profiler:', error);
      return [];
    }

    // Transform database format to app format
    return data.map(p => ({
      id: p.id,
      name: p.name,
      emoji: p.emoji,
      types: typeof p.types === 'string' ? JSON.parse(p.types) : p.types,
      tagline: p.tagline,
      description: typeof p.description === 'string' ? JSON.parse(p.description) : p.description,
      strengths: p.strengths,
      growth: p.growth,
      schoolFit: typeof p.school_fit === 'string' ? JSON.parse(p.school_fit) : p.school_fit,
      cta: p.cta
    }));
  } catch (err) {
    console.error('Fejl ved hentning af profiler:', err);
    return [];
  }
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
