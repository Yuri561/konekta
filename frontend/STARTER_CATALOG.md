# KONEKTA — Catalog starter content

This package includes **6 fictional example storefronts and 12 illustrative listings** across the six requested categories. They are clearly marked **Egzanp** and use generated photography. **None is a real merchant or offer.** All phone numbers are empty so WhatsApp and calling are disabled.

## Switching to real businesses

When you onboard the first real business, open the Seller page, add the business profile, its verified WhatsApp number (+509...), and actual product photos/prices. Local edits remain on that browser until you connect the backend.

To remove ALL example listings before a public launch:

1. Create `.env` in the project root with `VITE_SHOW_EXAMPLE_LISTINGS=false`.
2. Restart Vite / redeploy with that environment variable in Vercel.
3. This project filters out stored `example-*` records too, while preserving your real local browser listings.

Photos are illustrative placeholders and must be replaced with photos provided by the real vendor. Do not advertise illustrative prices as valid offers.
