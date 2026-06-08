import { createClient } from "@supabase/supabase-js";
import type {Database} from '../types/database.types';


const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string

if(!supabaseAnonKey || !supabaseUrl)throw new Error('Missing supabase env variables')

export const supabase = createClient<Database>(supabaseUrl,supabaseAnonKey)