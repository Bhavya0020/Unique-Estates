# Unique Estates

Use Node.js 22 and run `npm ci` followed by `npm run dev`. Open http://localhost:3000. For production, run `npm run build` then `npm start`.

The eight App Router pages live under app/. Edit the home sections in app/page.tsx and the photo list in app/gallery/page.tsx. Shared navigation, footer, page headings, property cards and the WhatsApp enquiry form live in components/. The shadcn/ui primitives in components/ui use the reference styles in app/globals.css. Images are in public/img/.

The site uses Google Fonts and a Google Maps embed. The form opens WhatsApp with a draft and stores nothing. Check the phone number, address, links, legal text and rights to the original site content before publishing.
