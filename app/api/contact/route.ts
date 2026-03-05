import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const payload = await request.formData();

  return NextResponse.json({
    success: true,
    received: {
      name: payload.get('name'),
      email: payload.get('email')
    }
  });
}
