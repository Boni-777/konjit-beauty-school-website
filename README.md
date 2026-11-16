# Konjit Beauty & Makeup School

A responsive, multi-page website concept for a beauty and makeup school in Bole, Addis Ababa. It uses the reference site for broad information architecture (home, about, courses, showcase, shop, contact, and a separate registration page) while keeping Konjit’s words, colors, and visual identity distinct.

## Run the website

1. Install Node.js 20 or later.
2. Open a terminal in this folder and run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.
4. The public pages run without database credentials. The enquiry and registration forms need the Supabase setup below to save messages.

## Supabase setup for enquiries

1. Create a Supabase project.
2. Run `supabase/schema.sql` in its SQL Editor.
3. Copy `.env.example` to `.env.local`.
4. Add the project URL and service-role key to `.env.local`. Keep the service-role key server side and private. Never prefix it with `NEXT_PUBLIC_` or share it.
5. Restart the development server.

The form route validates required fields and inserts the message in Supabase. Add rate limiting, spam prevention, monitoring, and a privacy notice before launch.

## Pages and interactions

- Home, About, Courses, Showcase, Shop, Contact, Register.
- Six registration paths: professional makeup, skincare and beauty therapy, hair styling and hairdressing, nail technology and nail art, eyelash and eyebrow artistry, and beauty business development.
- Mobile navigation, direct page links, calls to action, responsive galleries, contact/map link, and distinct admission form page.

