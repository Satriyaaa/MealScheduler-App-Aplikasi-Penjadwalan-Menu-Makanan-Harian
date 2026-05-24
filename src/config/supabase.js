import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mexeagummanzweboyynw.supabase.co';
const supabaseKey = 'sb_publishable_RGbZByAcWjL0VwohuAbFtA_Ji2ueOLr';

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);