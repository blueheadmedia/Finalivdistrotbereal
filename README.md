# IV Distribution — Landing Page

Single-file HTML landing page with Vercel serverless Stripe checkout.

---

## Files

```
├── index.html        ← The entire landing page
├── api/
│   └── checkout.js  ← Stripe checkout session (Vercel serverless function)
├── vercel.json       ← Routing config
├── package.json      ← Stripe dependency
└── .env.example      ← Copy to .env and fill in
```

---

## Step-by-step deployment

### 1. Add your Stripe publishable key to index.html

Open `index.html`, find this line near the bottom (inside `<script>`):

```js
const STRIPE_PK = 'pk_live_REPLACE_ME';
```

Replace with your real publishable key from https://dashboard.stripe.com/apikeys

Also update the four price ID placeholders:
```js
const PRICE_IDS = {
  basic:        { yearly: 'price_REPLACE_BASIC_YEARLY',  monthly: 'price_REPLACE_BASIC_MONTHLY' },
  professional: { yearly: 'price_REPLACE_PRO_YEARLY',    monthly: 'price_REPLACE_PRO_MONTHLY'   },
};
```

---

### 2. Set up Stripe products

1. Go to https://dashboard.stripe.com → enable **Test mode**
2. Products → **+ Add product**

**Basic Plan**
- Name: `IV Distribution Basic`
- Add price: Recurring · GBP · £30.00 · Yearly → copy `price_xxx`
- Add price: Recurring · GBP · £2.50 · Monthly → copy `price_xxx`

**Professional Plan**
- Name: `IV Distribution Professional`
- Add price: Recurring · GBP · £50.00 · Yearly → copy `price_xxx`
- Add price: Recurring · GBP · £4.17 · Monthly → copy `price_xxx`

---

### 3. Push to GitHub

```bash
git init
git add .
git commit -m "IV Distribution landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/iv-distribution.git
git push -u origin main
```

---

### 4. Deploy on Vercel

Go to https://vercel.com/new → **Import** your GitHub repo → **Deploy**

Vercel auto-detects the `api/` folder and serves `index.html` as the root.

---

### 5. Add environment variables in Vercel

Vercel dashboard → your project → **Settings** → **Environment Variables**

Add these:

| Key | Value |
|-----|-------|
| `STRIPE_SECRET_KEY` | `sk_live_...` |
| `APP_URL` | `https://ivdistro.com` |

Then **Redeploy** (Deployments → Redeploy).

---

### 6. Connect your domain

Vercel → Settings → Domains → add `ivdistro.com` → follow the DNS instructions.

---

### 7. Go live

When ready for real payments:
1. Toggle **Live mode** in Stripe dashboard
2. Re-create products in Live mode, copy new `price_` IDs
3. Update `index.html` with live publishable key and price IDs
4. Update `STRIPE_SECRET_KEY` in Vercel env vars with `sk_live_...`
5. Redeploy

---

### Test card
`4242 4242 4242 4242` · any future date · any CVC · any postcode
