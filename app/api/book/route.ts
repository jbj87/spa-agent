import { NextRequest, NextResponse } from 'next/server';
import { createCalendarEvent } from '@/lib/google-calendar';
import { BookingPayload } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: BookingPayload = await request.json();

    // Validate required fields
    if (!body.clientName || !body.clientEmail || !body.clientPhone || !body.treatment || !body.date || !body.time) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create Google Calendar event
    const result = await createCalendarEvent(body);

    if (result.success) {
      return NextResponse.json({
        success: true,
        eventLink: result.eventLink,
      });
    } else {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process booking' },
      { status: 500 }
    );
  }
}
