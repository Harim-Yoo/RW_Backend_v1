import 'dotenv/config'
import { createClient } from "@supabase/supabase-js"
import type { Database } from './database.types.ts'
const supabaseUrl = process.env.API_URL!
const ANON_KEY = process.env.SUPABASE_ANON_KEY!
export const supabase = createClient<Database>(supabaseUrl,ANON_KEY)

