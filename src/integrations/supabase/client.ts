import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://firhltxcchkknsaazjeo.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZpcmhsdHhjY2hra25zYWF6amVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MDEzNjMsImV4cCI6MjA4ODM3NzM2M30.Vyb-18sMdeLwQ2pduxgn1Be-fTb0UhBheSz4qJv3SDw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
