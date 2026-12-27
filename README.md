# Trans Lighthouses

A guide to colleges where trans students can feel safe, included and supported. It started as one family's college-tour planner and is growing into a resource for other trans kids and their families.

Live at [translighthouses.com](https://translighthouses.com).

## What's on the site

- **State-by-state:** legal protections and shield laws in each state with listed schools.
- **Affirming care:** what each school's health service does for trans students (hormones on campus, refills, referrals) and whether the student health plan covers it, plus questions to ask on a tour.
- **Open doors:** every school, with its town vibe, social fit and transit. Our own tour list comes first; the rest of the guide follows. Filters for state, social fit, our tour only, and car-free.
- **Charted path:** a shortlist and field notes. These save only in your own browser (localStorage) and are never sent anywhere.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page structure and copy |
| `script.js` | All the data (states and colleges) at the top, then the page logic |
| `style.css` | Design: type, colors, spacing, pill tags |
| `favicon.svg` | Lighthouse browser tab icon |
| `images/` | Campus photos (`<school id>.jpg`); schools without one get a drawn building |
| `.cpanel.yml` | Deploy steps for the HostGator/cPanel host |

## Adding or updating a school

Edit `COLLEGES_DATA` near the top of `script.js`. Each entry looks like this:

```js
{
  id: "mit", name: "MIT", state: "MA", city: "Cambridge, MA",
  color: "#A31F34", accent: "#8A8B8C",      // card colors
  size: "~4,500", accept: "~5%",            // approximate; check the Common Data Set
  carFree: true, transit: "MBTA Red Line",
  vibe: "One-line description.",
  tour: "tour",        // "tour" (on our tour) | "maybe" (possible stop) | "guide" (in the guide)
  focus: "hands-on",   // "hands-on" (High practicum) | "mixed" (Some practicum) | "theory" (Theory-heavy)
  focusNote: "Why it gets that learning-style tag.",
  womens: true,        // only for women's colleges
  fit: "nerdy",        // "activist" | "debate" | "nerdy" | "mixed"
  fitNote: "What the social scene is like.",
  town: { name: "Cambridge", size: "City, ~118,000", vibe: "What the town around campus feels like." },
  transNote: "Housing, name systems, LGBTQ+ center.",
  hrt: "on-campus",    // "on-campus" | "continue" (refills on campus, start elsewhere) | "referral" | "ask"
  ship: true,          // true if the student health plan covers hormones; null if not confirmed
  careNote: "Details behind the care marks.",
  svg: "dome",         // fallback drawing: "dome" | "tower" | "hall" | "chapel" | "arch"
  image: "images/mit.jpg"   // optional
}
```

A new state also needs an entry in `STATES_DATA`.

## The tagging system

Each school card carries pastel pill tags in four families:

| Family | Tags | Meaning |
| --- | --- | --- |
| Learning style | High practicum · Some practicum · Theory-heavy | How much students *do* hands-on/security work: hacking teams, security majors, co-ops, labs |
| Social fit | Left, activist · Debate-everything · Nerdy · Mixed crowd | What the student culture feels like |
| Trans care | HRT on campus · HRT refills on campus · HRT by referral · ask on tour; SHIP covers HRT · SHIP: ask | What the health service and student plan do |
| Status | On our tour · Maybe · In the guide; Women's college | Where a school sits for our trips, plus school type |

Open doors can filter by learning style and social fit, show our tour only, and hide women's colleges.

## How the care marks are checked

Care marks come from each school's own health-service and student-insurance pages. When a page doesn't say, the mark reads "ask on tour" rather than guessing. Policies change, so `DATA_CHECKED` at the top of `script.js` records when the marks were last checked (December 2026). Please confirm with each school before relying on them.

## Design

- **Type:** Newsreader for headings; Atkinson Hyperlegible Next for body text, chosen for readability.
- **Color:** a soft sky-white base, deep plum ink, and pastel pill tags. All text meets WCAG contrast, most at AAA.
- **Accessibility:** visible keyboard focus, and motion turns off when "reduce motion" is set.

## Deploying

Push to `main`. cPanel's Git deployment runs `.cpanel.yml`, which copies `index.html`, `style.css`, `script.js` and `images/` to the live folder. There's no build step.
