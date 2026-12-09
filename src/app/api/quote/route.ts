import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // Validate required fields
    if (!data.name || !data.email || !data.service || !data.budget) {
      return NextResponse.json(
        { error: 'Name, email, service, and budget are required fields.' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    // Process the quote request (e.g., send email, save to database)
    console.log('Quote request received:', data);

    // Return success
    return NextResponse.json({ 
      success: true, 
      message: 'Your quote request has been received. Our team will review your requirements and contact you within 24 hours.' 
    });
  } catch (error) {
    console.error('Quote request error:', error);
    return NextResponse.json(
      { error: 'Failed to submit quote request. Please try again later.' },
      { status: 500 }
    );
  }
}
