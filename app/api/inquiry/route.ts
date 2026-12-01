import { NextRequest, NextResponse } from 'next/server';
import { getSupabase, TABLES, type SaikiwebInquiry } from '@/lib/supabase';
import { sendVisitorConfirmation, sendAdminNotification } from '@/lib/email';
import { isInquiryCategory } from '@/lib/inquiry-categories';
import { normalizePhoneToWA } from '@/lib/phone';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Input validation
    if (typeof body?.name !== 'string' || !body.name.trim()) {
      return NextResponse.json({ success: false, error: 'Name is required' }, { status: 400 });
    }
    if (typeof body.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json({ success: false, error: 'Valid email is required' }, { status: 400 });
    }
    if (typeof body.message !== 'string' || body.message.trim().length < 10) {
      return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 });
    }

    if (!isInquiryCategory(body.category)) {
      return NextResponse.json({ success: false, error: 'Invalid category' }, { status: 400 });
    }
    if (body.locale !== undefined && body.locale !== 'id' && body.locale !== 'en') {
      return NextResponse.json({ success: false, error: 'Invalid locale' }, { status: 400 });
    }
    // Reject malformed optional fields without changing the existing inquiry schema.
    for (const field of ['phone', 'company', 'budget', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'referrer', 'landing_page', 'current_page', 'visitor_id']) {
      if (body[field] != null && typeof body[field] !== 'string') {
        return NextResponse.json({ success: false, error: 'Invalid inquiry field' }, { status: 400 });
      }
    }
    const inquiry: SaikiwebInquiry = {
      saikiweb_name: body.name,
      saikiweb_email: body.email,
      saikiweb_phone: body.phone ? normalizePhoneToWA(body.phone) || body.phone : null,
      saikiweb_company: body.company || null,
      saikiweb_category: body.category,
      saikiweb_message: body.message,
      saikiweb_budget: body.budget || null,
      saikiweb_locale: body.locale || 'id',
      saikiweb_utm_source: body.utm_source || null,
      saikiweb_utm_medium: body.utm_medium || null,
      saikiweb_utm_campaign: body.utm_campaign || null,
      saikiweb_utm_content: body.utm_content || null,
      saikiweb_utm_term: body.utm_term || null,
      saikiweb_gclid: body.gclid || null,
      saikiweb_fbclid: body.fbclid || null,
      saikiweb_referrer: body.referrer || null,
      saikiweb_landing_page: body.landing_page || null,
      saikiweb_current_page: body.current_page || null,
      saikiweb_visitor_id: body.visitor_id || null,
    };

    const supabase = getSupabase();
    if (!supabase) {
      console.warn('Supabase not configured. Inquiry not stored.');
      return NextResponse.json({ success: false, error: 'Inquiry service unavailable' }, { status: 503 });
    }

    const { error } = await supabase
      .from(TABLES.INQUIRIES)
      .insert([inquiry]);

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to submit inquiry' },
        { status: 500 }
      );
    }

    // Wait for notification attempts; failures do not invalidate a stored inquiry.
    const emailData = {
      name: body.name,
      email: body.email,
      phone: body.phone || null,
      company: body.company || null,
      category: body.category,
      message: body.message,
      budget: body.budget || null,
      locale: body.locale || 'id',
    };

    await Promise.allSettled([
      sendVisitorConfirmation(emailData),
      sendAdminNotification(emailData),
    ]).then((results) => {
      results.forEach((result, i) => {
        if (result.status === 'rejected') {
          const label = i === 0 ? 'visitor confirmation' : 'admin notification';
          console.error(`Failed to send ${label} email:`, result.reason);
        }
      });
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('API error:', err);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
