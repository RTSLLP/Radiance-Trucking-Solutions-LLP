# Radiance Trucking Solutions LLP

Public dispatch and back-office services website for US and Canadian carriers.

Use Node.js 22.18+ and npm. Run `npm ci`, then `npm run dev`.
Set MAILTRAP_API_TOKEN in the hosting environment for enquiries. EMAIL_FROM
and EMAIL_TO override the default sender and inbox. Keep credentials out of Git.

## Release checks

Run `npm run lint`, `node tests/contact.mjs` (mocked delivery), and `npm run build`.
Start the production build with `npm start`, then run `node tests/seo.mjs`
in a second terminal. Set PORT in both terminals if using a different port.

Page titles, descriptions and share URLs live in lib/metadata.ts.
The share route builds PNG cards from the current hero and white RTS mark.
The About page constructs filenames dynamically for the brand downloads.
Keep those originals and their WebP previews together.
