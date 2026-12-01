import { createClient } from '@supabase/supabase-js';
import { regionsData, eventInfo } from '../src/data/winners';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing env vars. Create .env.local with PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seed() {
  console.log('Seeding Supabase...');

  const { error: eventError } = await supabase
    .from('event_info')
    .upsert({ id: 'main', ...eventInfo }, { onConflict: 'id' });

  if (eventError) {
    console.error('Event info error:', eventError);
  } else {
    console.log('✓ Event info seeded');
  }

  for (const region of regionsData) {
    const { error } = await supabase
      .from('regions')
      .upsert({ region: region.region, winners: region.winners }, { onConflict: 'region' });

    if (error) {
      console.error(`Region ${region.region} error:`, error);
    } else {
      console.log(`✓ Region ${region.region} seeded`);
    }
  }

  console.log('Seeding complete!');
}

seed().catch(console.error);