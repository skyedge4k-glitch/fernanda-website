import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST() {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: 'Missing Stripe key' }, { status: 500 });
  }

  void stripe;

  return NextResponse.json({
    message: 'Stripe checkout session placeholder',
    nextStep: 'Create checkout session with order payload'
  });
}
