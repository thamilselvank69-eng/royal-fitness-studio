// Supabase Edge Function: send-email
// Securely sends transactional emails via Resend API with idempotency & logging.
// Required secrets: RESEND_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type EmailTemplate =
  | 'welcome'
  | 'password_changed'
  | 'membership_notification'
  | 'workout_plan_published'
  | 'diet_plan_updated';

interface EmailRequest {
  userId?: string;
  to: string;
  template: EmailTemplate;
  idempotencyKey?: string;
  variables?: Record<string, string>;
}

function renderTemplate(template: EmailTemplate, vars: Record<string, string> = {}) {
  const name = vars.name || 'Member';
  switch (template) {
    case 'welcome':
      return {
        subject: 'Welcome to Royal Gym — Your Transformation Starts Now',
        html: `<h2>Welcome to Royal Gym, ${name}!</h2><p>Your email is verified and your member portal is active.</p>`,
      };
    case 'password_changed':
      return {
        subject: 'Royal Gym — Your Password Was Changed',
        html: `<p>Hi ${name}, your Royal Gym account password was recently updated. If this wasn't you, contact support immediately.</p>`,
      };
    case 'membership_notification':
      return {
        subject: `Royal Gym Membership Update: ${vars.status || 'Active'}`,
        html: `<p>Hi ${name}, your membership (${vars.planName || 'Royal Plan'}) status is now <strong>${vars.status || 'Active'}</strong>.</p>`,
      };
    case 'workout_plan_published':
      return {
        subject: 'Royal Gym — New Workout Plan Published',
        html: `<p>Hi ${name}, your trainer has published a new workout plan: <strong>${vars.planTitle || 'Custom Plan'}</strong>. Log in to view your schedule.</p>`,
      };
    case 'diet_plan_updated':
      return {
        subject: 'Royal Gym — Your Nutrition Plan Was Updated',
        html: `<p>Hi ${name}, your nutrition plan has been updated. Log in to your Member Portal to review your daily targets.</p>`,
      };
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!resendApiKey || !supabaseUrl || !serviceRoleKey) {
      return new Response(JSON.stringify({ error: 'Server email configuration missing.' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = (await req.json()) as EmailRequest;
    if (!body.to || !body.template) {
      return new Response(JSON.stringify({ error: 'Missing required fields: to, template.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    // Duplicate prevention via idempotency_key
    if (body.idempotencyKey) {
      const { data: existing } = await supabaseAdmin
        .from('email_logs')
        .select('id, status')
        .eq('idempotency_key', body.idempotencyKey)
        .maybeSingle();

      if (existing) {
        return new Response(JSON.stringify({ ok: true, skipped: true, reason: 'duplicate_idempotency_key' }), {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    const { subject, html } = renderTemplate(body.template, body.variables);

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Royal Gym <noreply@royalgym.in>',
        to: [body.to],
        subject,
        html,
      }),
    });

    const resendData = await resendRes.json();
    const status = resendRes.ok ? 'sent' : 'failed';

    await supabaseAdmin.from('email_logs').insert({
      user_id: body.userId || null,
      recipient_email: body.to,
      template_name: body.template,
      idempotency_key: body.idempotencyKey || null,
      status,
      provider_message_id: resendData?.id || null,
      error_message: resendRes.ok ? null : JSON.stringify(resendData),
    });

    return new Response(JSON.stringify({ ok: resendRes.ok, status, id: resendData?.id }), {
      status: resendRes.ok ? 200 : 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
