# Resume4Naukri

A responsive resume-builder front-end prototype with an original ink, lime, coral, and lilac visual system.

## Run it

Open `index.html` in a current browser. For the best browser behavior, serve this folder with a local static server, for example VS Code Live Server.

## Included

- Responsive landing page and resume editor
- Live preview with three original visual styles
- Editable, paragraph-style role-based English summary drafts for common job titles
- Optional user-entered years of experience, included only when provided
- Optional profile photo shown in the resume preview and print view; no photo area appears when none is selected
- General skill and work-history examples for users across different kinds of jobs
- Separate optional field for the user's own achievements or details
- Basic ₹1 and Premium ₹49 one-time plan selection UI
- Local browser draft saving
- Print preview using the browser's Save as PDF option
- Razorpay Test Mode order and payment-verification endpoints in `functions/api`

## Important prototype limit

The Razorpay integration is for Test Mode. To deploy it on Cloudflare Pages, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` as environment secrets for both Preview and Production, then redeploy. Never put the secret in `app.js`, `index.html`, or a public repository. Test Mode uses simulated payments and does not collect real money.

The current post-payment browser print flow is only for integration testing; it is not a tamper-proof paid download because the resume preview is rendered in the user's browser. Before accepting live payments, move PDF generation and delivery behind a verified server-side purchase flow. Live payments also require Razorpay account activation.

Role summaries are locally generated from editable starter text for common job families; they are not AI-generated and do not claim work history or credentials. Users should review the paragraph and keep only details that are true for them.

Resume details are saved in the current browser's local storage and are not sent to the payment functions. When checkout opens, name, email, and phone may be shared with Razorpay to process the payment. Anyone using the same browser profile on the same device could see that local draft, so use a personal device and clear the browser's site data when needed.
