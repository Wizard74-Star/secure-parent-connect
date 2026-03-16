import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://ixrjdwzlcrzdntyqxxro.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ijk1NzA2ZGEyLWE4MDktNDdkNi05MTE1LTZlYzhlMWRkZmEyMiJ9.eyJwcm9qZWN0SWQiOiJpeHJqZHd6bGNyemRudHlxeHhybyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzczNjc1NDI4LCJleHAiOjIwODkwMzU0MjgsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.ydxJjPVVTGC1jaifEajd25ELAf0tZYAbW5HgkO1AKnc';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };