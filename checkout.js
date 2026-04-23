import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-04-10",
});

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { priceId } = req.body;
  if (!priceId) return res.status(400).json({ error: "Missing priceId" });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.APP_URL}/?checkout=success`,
      cancel_url:  `${process.env.APP_URL}/#pricing`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
    });
    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
}
