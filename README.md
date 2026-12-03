# RC Growvia website – launch checklist

Files: index.html, services.html, pricing.html, about.html, partners.html, faq.html, contact.html, privacy.html, terms.html, 404.html, robots.txt, sitemap.xml, supabase.sql, netlify/functions/contact.js

Before going live, replace: yourdomain.com, hello@yourdomain.com, [Your name] (index.html About section and about.html), [Your state or country] (terms.html). Have a lawyer review privacy.html and terms.html.

1. GitHub: create repo `rc-growvia-site`, upload these files (keep the netlify/functions folder).
2. Replace `yourdomain.com` in index.html, robots.txt and sitemap.xml with your real domain.
3. Supabase: new project (US East) -> SQL Editor -> paste supabase.sql -> Run. Copy Project URL and secret key.
4. Resend: create an API key.
5. Netlify: Add new site -> Import from GitHub -> pick the repo -> Deploy.
6. Netlify -> Site configuration -> Environment variables: SUPABASE_URL, SUPABASE_KEY, RESEND_API_KEY, OWNER_EMAIL. Then redeploy.
7. Buy a .com domain, add it in Netlify -> Domain management.
8. Umami Cloud: add site, paste the script into index.html (see comment in <head>).
9. Google Search Console: add domain, verify, submit sitemap.xml, request indexing.
10. Test: send the form, check Supabase table, email, and Umami.

Never put secret keys in GitHub or in chat.

Booking button: paste your Cal.com or Calendly link into BOOKING_URL in index.html and contact.html (leave empty to use the contact form).
