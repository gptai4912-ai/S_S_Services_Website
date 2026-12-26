
# S_S_Services — Abdul Siyar Azizi

A responsive multi-page portfolio website built with HTML5, CSS3, and vanilla JavaScript.

## Run locally
1. Extract the project ZIP.
2. Open the `S_S_Services` folder.
3. Double-click `index.html`, or use a local development server such as VS Code Live Server.

## Pages
- `index.html` — Home
- `about.html` — About
- `skills.html` — Skills
- `services.html` — Services
- `portfolio.html` — Portfolio
- `testimonials.html` — Testimonials
- `pricing.html` — Pricing
- `contact.html` — Contact

## Customize
- Colors and layout: `css/style.css`
- Page text: edit the relevant `.html` file.
- Services: `services.html` and `index.html`
- Skill percentages: `skills.html`
- Pricing: `pricing.html` (replace each `؋ [PRICE]`)
- Social profile URLs: social links in the footer of each HTML page (currently shared footer markup was copied into each page).
- CV: replace `assets/Abdul-Siyar-Azizi-CV.pdf` with your real PDF, keeping the same filename.
- Portfolio: edit project cards in `portfolio.html`; replace sample concepts with real work.

## Contact form
The included contact form validates fields and opens the visitor's default email application using a `mailto:` link. This is a simple fallback, not automatic server-side delivery.

For automatic email delivery:
1. Choose a trusted email provider or serverless backend.
2. Create a server-side endpoint that accepts and validates the form data.
3. Store API keys as server-side environment variables; never put private keys in frontend JavaScript.
4. Update `js/contact.js` to send the form data to your endpoint using `fetch()`.
5. Add spam protection, rate limiting, and server-side validation.

## WhatsApp
The current WhatsApp link uses the international format `+93792687693`.

## Notes
- Social links other than YouTube are placeholders (`#`) and should be replaced with real profile URLs.
- Project cards and testimonials are sample placeholders, not claims of completed work or real client reviews.
- Pricing values are placeholders and must be edited.
- The CV PDF is a placeholder file; replace it with your own CV.
- Google Fonts are loaded from Google Fonts when internet access is available. System fallbacks are provided.
