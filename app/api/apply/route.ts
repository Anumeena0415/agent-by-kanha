import { NextRequest, NextResponse } from 'next/server';
import type { ApplicationPayload } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: ApplicationPayload = await request.json();

    // Validate required fields
    const requiredFields: (keyof ApplicationPayload)[] = [
      'firstName',
      'lastName',
      'email',
      'phone',
      'brokerage',
      'licenseNumber',
      'yearsExperience',
    ];

    for (const field of requiredFields) {
      if (!body[field] || !String(body[field]).trim()) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // In a real application, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Notify admin team
    // 4. Create partner account

    // For now, we'll just return success
    // The form already saves to localStorage on the client side

    return NextResponse.json(
      {
        success: true,
        message: 'Application submitted successfully',
        data: {
          id: `APP-${Date.now()}`,
          submittedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Application submission error:', error);
    return NextResponse.json(
      { error: 'Failed to process application' },
      { status: 500 }
    );
  }
}

