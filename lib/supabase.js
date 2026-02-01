import { createClient } from '@supabase/supabase-js'

// Sử dụng mã anon key bạn vừa thấy trong ảnh
const supabaseUrl = 'https://dabdnuaubpaghagatarn.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhYmRudWF1YnBhZ2hhZ2F0YXJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5MjA0NjQsImV4cCI6MjA4NTQ5NjQ2NH0.xKGQ0YClYEa2oS8S2wdWFTIVeaZknJ4TedOdVb8pRfU'

export const supabase = createClient(supabaseUrl, supabaseKey)