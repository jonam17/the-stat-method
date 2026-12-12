# Security policy

The Stat Method (thestatmethod.com) is a static site. It has no accounts, no logins, no database and no
payments, and the calculators run in your browser: nothing you type into them is sent to us. That keeps
the attack surface small, but problems can still happen, and reports are welcome.

## How to report a vulnerability

Please report security problems privately, not in a public GitHub issue:

- **Email:** hello@thestatmethod.com, with "Security" in the subject line.
- **GitHub:** if private vulnerability reporting is turned on for this repository, you can also use
  **Security → Report a vulnerability**.

Include what you found, the page or file it affects, and the steps to reproduce it. A screenshot or a
short proof of concept helps. Please don't access or change data that isn't yours, run automated scans
heavy enough to slow the site down, or test against other people's browsers.

## What to expect

The site is run by one person, so there is no paid security team or bug bounty. You can expect:

- an acknowledgement within 7 days;
- an honest assessment of whether it's a real problem and how serious it is;
- a fix as soon as practical for anything real, with the change noted in the public changelog;
- credit in the changelog if you'd like it (say how you want to be named).

## In scope

- thestatmethod.com and its pages, including the embeddable calculators under `/embed/`.
- The code in this repository: the calculators, the build and the security headers in `public/_headers`.
- A calculator that gives dangerously wrong guidance (for example, a refusal or age limit that can be
  bypassed) — treat it as a security report, or use the site's Report a problem page.

## Out of scope

- Third-party services the site links to or uses (Cloudflare, Umami, GitHub, the social platforms):
  report those to the service itself.
- Missing headers or settings with no practical impact, such as an HSTS preload entry.
- Reports produced only by automated scanners without a working example.
- Denial-of-service or volume testing.

## Supported versions

Only the live site and the `main` branch are supported. There are no older releases to patch.
