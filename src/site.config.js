/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  FILL THESE IN BEFORE DEPLOYING.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Every value below was previously hardcoded, and several were shipped as
 * template placeholders: `YOUR_NAME` appeared in the byline of all 18 article
 * pages, `YOUR_HANDLE` 102 times, and the site URL was flagged provisional in
 * robots.txt while feeding all 42 sitemap entries (audit F-019, F-021).
 *
 * They now live here, once. `npm run check:placeholders` fails the build while
 * any FILL_ME remains, so this file cannot be forgotten.
 */

const SITE_NAME = 'The Stat Method';

export const SITE = {
  /**
   * Production origin, no trailing slash. Feeds canonicals, sitemap, OG URLs.
   *
   * Left as a working placeholder so the site still builds and runs locally.
   * `npm run check:placeholders` FAILS while this remains unchanged, so it
   * cannot reach production unnoticed — but it will not block `npm run dev`.
   */
  url: process.env.PUBLIC_SITE_URL || 'https://thestatmethod.com',

  name: SITE_NAME,
  tagline: 'Evidence-based health, fitness & nutrition tools',
  description:
    'Evidence-based health, fitness and nutrition tools that show their working — every ' +
    'formula sourced, every limitation stated.',
  locale: 'en_US',
};

/**
 * Visit statistics (release v2.64.0): Umami Cloud, free Hobby plan. No cookies, nothing written to
 * the device. The website ID is public by design (it is in every page's source), so it lives here
 * rather than in an environment variable that could be forgotten at release time.
 * `domains` limits the tracker to the real site: local previews, CI and the Playwright audits run
 * on localhost, which the script ignores, so they never add to the counts.
 * Not loaded on /embed/ pages (they have their own <head>).
 */
export const ANALYTICS = {
  scriptSrc: 'https://cloud.umami.is/script.js',
  websiteId: '43534e0c-50f9-4b53-968d-72348a75d154',
  domains: 'thestatmethod.com',
};

export const AUTHOR = {
  /**
   * Attribution type. 'organization' credits the site itself; 'person' credits a
   * named individual.
   *
   * This drives the schema.org `author` type in the JSON-LD, so it must match
   * reality: emitting a Person for content no individual is named on would
   * assert someone who does not exist.
   */
  type: 'organization',

  /** Rendered as "Written by ___". For 'organization', the site's own name. */
  name: SITE_NAME,

  /**
   * Credentials, if a named person is credited. Leave empty for organizational
   * attribution — and do NOT invent any on a health site. An honest byline with
   * no letters after it is worth more than an implied qualification.
   */
  credentials: '',

  /** Public source repository. The site claims "every calculator on GitHub";
   *  that claim should land on the code, not on a profile page. */
  repo: 'the-stat-method',

  /** GitHub handle, without the @. Used for the repository and sponsors links only —
   *  never as a social handle; social accounts are in SOCIAL below. */
  handle: process.env.STATMETHOD_GITHUB_HANDLE || 'jonam17',

  url: '',                          // optional personal site
};

/**
 * The site's own social accounts, as handles without the @. Leave a value empty
 * until the account exists: an empty handle emits nothing, so no page can credit
 * or link to an account someone else owns. Reddit is deliberately absent: it is a
 * personal-style username, not the brand account.
 */
export const SOCIAL = {
  instagram: 'thestatmethod',
  youtube: 'TheStatMethod',
  tiktok: 'thestatmethod',
  pinterest: 'thestatmethod',
  threads: 'thestatmethod',
  x: 'thestatmethod',   // also emitted as twitter:creator on every page
};

/**
 * Whether the visible "Follow" links (footer, About) and the Privacy sentence about them are
 * shown. The structured data (sameAs, twitter:creator) does not depend on this. Switched on 12/9
 * (v2.76.0) at the maintainer's request, ahead of the 12/31 launch; set false to hide them again.
 */
export const SOCIAL_LINKS_SHOWN = true;

/** Order and display names of the visible links; the address is built from the handle. */
const SOCIAL_PLATFORMS = [
  ['instagram', 'Instagram', h => `https://www.instagram.com/${h}/`],
  ['youtube',   'YouTube',   h => `https://www.youtube.com/@${h}`],
  ['tiktok',    'TikTok',    h => `https://www.tiktok.com/@${h}`],
  ['pinterest', 'Pinterest', h => `https://www.pinterest.com/${h}/`],
  ['threads',   'Threads',   h => `https://www.threads.com/@${h}`],
  ['x',         'X',         h => `https://x.com/${h}`],
];

/** Accounts that have a handle, as [{ key, label, url }], in display order. */
export function socialLinks() {
  return SOCIAL_PLATFORMS
    .filter(([key]) => SOCIAL[key])
    .map(([key, label, url]) => ({ key, label, url: url(SOCIAL[key]) }));
}

/**
 * Legal / jurisdiction details used by the policy pages.
 * These are FACTUAL inputs to those pages — if they are wrong, the pages are wrong.
 */
export const LEGAL = {
  /** Where the site operates. Drives governing-law language on the terms page. */
  country: 'the United States',

  /** Your state, for the governing-law clause. */
  state: process.env.STATMETHOD_LEGAL_STATE || 'California',           // e.g. 'California'

  /**
   * Contact address for privacy and correction requests. The privacy page tells
   * people to contact you; without this that instruction goes nowhere.
   */
  contactEmail: process.env.STATMETHOD_CONTACT_EMAIL || 'hello@thestatmethod.com',    // e.g. 'hello@yourdomain.com'

  /** Problem reports — the /report/ page. Routed to the same inbox as
   *  contactEmail, kept separate so reports never bury privacy or legal mail. */
  supportEmail: 'support@thestatmethod.com',

  /** Host, named explicitly in the privacy page. */
  host: 'Cloudflare Pages',
};


export const MONETIZATION = {
  /**
   * Amazon storefront slug. Set to null to remove the affiliate block entirely
   * — the component renders nothing when this is null.
   */
  amazonStorefront: null,           // e.g. 'groundtruth' or null

  adsEnabled: false,

  /**
   * Stripe Payment Link for donations. Create it in the Stripe dashboard
   * (Payment links -> New), enable "Let customers choose what they pay", and
   * paste the resulting https://buy.stripe.com/... URL here or set
   * STRIPE_PAYMENT_LINK in the environment.
   *
   * WHY A PAYMENT LINK RATHER THAN A CHECKOUT INTEGRATION. Stripe hosts the
   * entire flow, so this site never receives a name, email, card, or message.
   * That keeps four published claims true — "nothing stored, no signup", "your
   * numbers never leave your device", "no database", and the CCPA statement
   * that we hold no personal information to disclose or delete. A server-side
   * integration with a donations table would falsify all four, which is a
   * bigger cost than the convenience is worth at this stage.
   *
   * Treat it exactly like an affiliate link: outbound, disclosed, no data back.
   */
  donationUrl: process.env.STRIPE_PAYMENT_LINK
    || 'https://donate.stripe.com/4gMfZi2Pa17a8wm1e2bo400',
};

/**
 * Where the Support button goes.
 *
 * Falls back to GitHub Sponsors until a Stripe link exists, so the button is
 * never broken and never points nowhere.
 */
/** Canonical link to the public source repository. */
export const repoUrl = () => `https://github.com/${AUTHOR.handle}/${AUTHOR.repo}`;

export const supportUrl = () =>
  MONETIZATION.donationUrl || `https://github.com/sponsors/${AUTHOR.handle}`;

/** Convenience: "Name, Credentials" or just "Name". */
export const authorLine = () =>
  AUTHOR.credentials ? `${AUTHOR.name}, ${AUTHOR.credentials}` : AUTHOR.name;

/** Absolute URL for a site-relative path. */
export const abs = (path = '/') =>
  `${SITE.url.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
