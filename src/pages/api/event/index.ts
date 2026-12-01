import type { APIRoute } from 'astro';
import { supabase } from '../../../lib/supabase';

export const PUT: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, subtitle, location, year } = body;

    const { error } = await supabase
      .from('event_info')
      .upsert({ id: 'main', name, subtitle, location, year }, { onConflict: 'id' });

    if (error) throw error;

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};

export const GET: APIRoute = async () => {
  try {
    const { data, error } = await supabase.from('event_info').select('*').single();
    if (error) throw error;
    return new Response(JSON.stringify(data), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};