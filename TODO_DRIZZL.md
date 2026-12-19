# Drizzl mockup: what is placeholder

Everything on this site is mockup content. This file lists what must be replaced or confirmed before a real launch.

## Brand and legal

- **Name clearance.** "Drizzl" has only had a quick web search. Run a USPTO search for clothing (Class 25) and check domain and social handles.
- **Logo.** The wordmark is the display typeface plus a drawn raindrop (`components/drizzl/Wordmark.js`). Replace with a real logo and add a favicon.
- **Contact details.** Email, Instagram and TikTok in `lib/drizzl/brand.js` are dummies.
- **Legal pages.** No privacy policy, terms, shipping or returns pages exist yet.

## Photography

**Every photo on the site is AI-generated** (made with ChatGPT image generation). The people are not real, the garments are not our product, and nothing was photographed. They are stand-ins to judge layout and mood only. Do not launch, advertise or post with them: showing generated garments as the product would misrepresent what the customer receives.

Files are in `public/drizzl/images/`, one per product (named by product slug) plus `hero.jpg`. Each product photo shows only the first colour in that product's swatch list; the other colours have no image.

Replace with a real shoot:

- **Direction: rain is a mood, not a use case.** The hoodies are not waterproof, so nobody is shown wearing one out in the rain. Rain stays outside the window; the photos show bundling up indoors.
- Campaign banner: couple or group at home on a rainy day (sofa, blanket, rain on the window). Wide crop with room for text on the left.
- Home hero: one model indoors by a rain-streaked window, portrait 4:5.
- Product shots: every piece in every colour, on model, plain fog-grey background, 4:5 crop. Mix of women and men, with height and size worn in the caption.
- Lifestyle: at home by a window in the rain (used beside the brand statement).
- Detail shots: fabric face, brushed interior, rib cuff, seam, zipper.

## Product data (`lib/drizzl/products.js`)

- **Prices** are placeholders set in the same range as the main competitor. Set real prices from landed cost.
- **Fabric weights and blends** come from the factory's published stock styles. Confirm each against our own approved samples.
- **Construction claims** (double-needle seams, metal zipper, reinforced pockets, tear-away label) need confirming per piece.
- **Fit.** Copy says "relaxed" and "size up once" for an oversized look. The factory's stock cut is a regular fit; confirm the final pattern and rewrite the fit copy to match.
- **Colours** are invented names and hex values. Match to real lab dips.
- **Size range** (XS to 3XL) is assumed.
- **The line is now 24 pieces.** The oversized, cropped, half-zip and wide-leg styles are invented for the mockup; the factory's stock catalogue does not list them, so each would be a custom cut.
- **Do not add** factory certifications, "pre-shrunk", or sustainability claims until there is paperwork for our own production runs.

## Copy

- The "One price" section is a promise about how we will run pricing. Only keep it if that is the real plan.
- **The product page is all invented** (`lib/drizzl/detail.js`): model names and heights in the photo captions, the star breakdown, the "98% would recommend" figure, the review summary, the six reviews and their "Verified buyer" labels, and the sold-out XS size.
- The announcement bar's shipping and returns offer ($75 free shipping, 30-day returns) is made up. Set real policy.
- The email section promises a couple of emails a month. Wire up the form first.
- **Reviews and ratings are invented.** The three homepage reviews, the reviewer names, the star rating and review count on every product card, and the overall average are all made up for the mockup (`lib/drizzl/products.js`). Remove or replace every one with genuine customer data before the site goes public; publishing invented reviews is illegal under the FTC's fake-reviews rule.

## Not built

- Cart, checkout, accounts. The "+ Add" button on each card is a stub.
- Email capture stores nothing.
- Product detail pages for 23 of the 24 products. The template (`app/(drizzl)/drizzl/products/[slug]/page.js`) builds a page for any product that has an entry in `lib/drizzl/detail.js`; only the Downpour Hoodie has one.
- A size guide. The link on the product page jumps to the Fit notes.
