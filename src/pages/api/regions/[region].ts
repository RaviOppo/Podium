import type { APIRoute } from 'astro';
import { supabase } from '../../../lib/supabase';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const region = params.region;
    const body = await request.json();
    const { winners } = body;

    // Get existing region record
    const { data: existing } = await supabase
      .from('regions')
      .select('id')
      .eq('region', region)
      .single();

    const regionData = { region, winners };

    if (existing) {
      const { error } = await supabase
        .from('regions')
        .update({ winners })
        .eq('id', existing.id);
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from('regions')
        .insert({ region, winners });
      if (error) throw error;
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};

export const GET: APIRoute = async ({ params }) => {
  try {
    const region = params.region;
    const { data, error } = await supabase
      .from('regions')
      .select('*')
      .eq('region', region)
      .single();
    if (error) throw error;
    return new Response(JSON.stringify(data), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};