import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, phone, classLevel, message } = body;

    if (!name || !phone || !classLevel) {
      return NextResponse.json(
        { error: 'Name, phone, and class are required.' },
        { status: 400 }
      );
    }

    const inquiry = await Inquiry.create({ name, phone, classLevel, message });
    return NextResponse.json(
      { success: true, id: inquiry._id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
