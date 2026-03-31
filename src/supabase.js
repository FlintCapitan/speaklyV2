import { createClient } from "@supabase/supabase-js";

const projectUrl = "https://bbmbwlmpnofznycpimrw.supabase.co";
const secretKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJibWJ3bG1wbm9mem55Y3BpbXJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2NzAyMTUsImV4cCI6MjA4MjI0NjIxNX0.iGVvbzyq1XEw5rSe0idWBKWdL0G_ByDpyqjgN1GDvRU";

export const supabase = createClient(projectUrl, secretKey);
