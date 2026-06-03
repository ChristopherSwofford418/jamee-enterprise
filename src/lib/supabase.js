import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://iymgjpdxcjdnrbcwrntj.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml5bWdqcGR4Y2pkbnJiY3dybnRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNTExNzYsImV4cCI6MjA5NTkyNzE3Nn0.0mgXws5u0l6CWgXsT4c9UsImPXLT7mojwM5Tz-_5uDU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
