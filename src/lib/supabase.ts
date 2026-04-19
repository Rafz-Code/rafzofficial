/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create a single supabase client for the entire app
// We handle missing keys gracefully to avoid crashing during dev
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Robust tracking helper to log clicks or visits without crashing the UI
 */
export const trackEvent = async (eventName: string, metadata: any = {}) => {
  if (!supabase) {
    console.warn(`[Supabase] Event "${eventName}" not tracked: Missing credentials.`);
    return;
  }

  try {
    const { error } = await supabase
      .from('events')
      .insert({ event_name: eventName, metadata, created_at: new Date().toISOString() });
    
    if (error) throw error;
  } catch (err) {
    console.error(`[Supabase Error] Failed to track ${eventName}:`, err);
  }
};
