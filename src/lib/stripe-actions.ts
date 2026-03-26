import { stripe } from './stripe';

export async function createCheckoutSession(userId: string, plan: 'monthly' | 'yearly', charityId: string) {
  const priceId = plan === 'monthly' ? process.env.STRIPE_MONTHLY_PRICE_ID : process.env.STRIPE_YEARLY_PRICE_ID;

  if (!priceId) {
    throw new Error('Stripe Price ID not configured');
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/signup`,
    metadata: {
      userId,
      charityId,
      plan,
    },
  });

  return session.url;
}
