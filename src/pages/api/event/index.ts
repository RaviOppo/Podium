import type { APIRoute } from 'astro';
import { supabaseAdmin } from '../../../lib/supabase';

export const PUT: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, subtitle, location, year } = body;

    if (!supabaseAdmin) {
      return new Response(JSON.stringify({ error: 'Admin client not configured' }), { status: 500 });
    }

    const { error } = await supabaseAdmin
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
    if (!supabaseAdmin) {
      return new Response(JSON.stringify({ error: 'Admin client not configured' }), { status: 500 });
    }
    const { data, error } = await supabaseAdmin.from('event_info').select('*').single();
    if (error) throw error;
    return new Response(JSON.stringify(data), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};