# Lambda Robotics — FTC #36789

Two pages sharing one stylesheet and one script:

- **`index.html`** — hero, identity, the team, the timeline, sponsors, partner tiers. For visitors and sponsors.
- **`build.html`** — Behind the Build and community outreach, as four pinned chapters.

`styles.css` and `script.js` serve both. Every block in `script.js` guards its
own entry point, because an unguarded lookup throws and silently stops every
later block on whichever page lacks that element.

Cinematic, single-page, responsive Lambda website built as a **deployable static site**.

## Preview
Open `index.html` locally. For best results, serve the folder with a static HTTP server:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy to Vercel
1. Upload this folder to a GitHub repository, or import the folder using Vercel CLI.
2. On Vercel, choose **Other** framework (static site), and set the root to the folder holding `index.html`.
3. Leave the build command blank. Publish, then connect your existing domain under Project Settings → Domains.

## Homepage (WebGL)
The hero runs a machined gear train built in Three.js (`script.js`, bottom block): three meshing gears whose tooth profiles, bores and lightening holes are generated from maths, extruded with bevelled edges. They turn at the correct ratios, reverse direction mesh to mesh, snap in on load, spin faster when you fling them with a drag, and recede as you scroll.

Deliberately generic — it shows no part of the real robot, so nothing about the team's design can be copied from the site. Change `POP` at the top of the block to re-accent the anodised gear. Metal needs something to reflect, so the block builds a small studio environment from a canvas gradient; tone mapping is linear rather than ACES, which otherwise desaturates the anodised orange to cream. It degrades to a plain hero if WebGL is unavailable.

## The build page
Two galleries and nothing else: the workshop and outreach. Both are masonry
columns (`columns: 3 240px`), so photos keep their own proportions instead of
being cropped into a grid, and the set rebalances when you add or remove one.
A filled photo opens in a lightbox; an empty slot prints the filename it is
waiting for and is not clickable.

Photos go in `assets/build/` and `assets/outreach/` — see `assets/README.md`.

## Section mechanics
The page is four sections plus a dialog. Each presents itself differently on purpose: WebGL robot (hero), a manifesto whose words light up word-by-word as you scroll (about), a grid of generated ID plates, every member the same size (team), a compact timeline showing every milestone at once (the old stepper hid three of five behind a rail and two arrows, and ran 1881px tall),  and a cumulative funding ladder (sponsors) where picking a tier charges every rung beneath it and marks which benefits are inherited from the tiers below. Milestones come from `config.js` as before; `status: 'ACTIVE'` gives a milestone the dark pulsing pill.

## Member plates
Nobody has a portrait yet, so each member's tile draws a plate generated from their name — gear rings, bolt circles, traces and hatching, seeded by a hash so the same name always produces the same plate. Set `photo` on a member in `config.js` and the photo covers the plate instead; you can mix the two while photos trickle in. Every cell is identical in size on purpose — ten equals, no feature tile.

## Partner logos
Put files in `assets/` and point each sponsor's `logo` at them in `config.js`. SVG is best; otherwise a transparent PNG at least 600px wide. Logos render on a light plate (so dark marks stay legible) and scale to fit, up to 24px tall in the hero ticker. Until a `logo` is set the plate shows a dashed slot with the sponsor's name.

## Sponsorship tiers
Tiers come from the 2026 sponsorship packet: Bronze / Silver / Gold / Diamond, cumulative. `amount` holds the real figures ($500 / $1,000 / $2,000 / $4,000) but is deliberately not rendered — delete that rule in the carousel renderer if you want prices on the page. `tierFootnotes` and `extras` (Presenting Sponsor, Individual Contribution) render under the carousel.

NOTE: the packet's tier table flattens to a plain benefit list when extracted, so which benefit belongs to which tier is an inference, guided by the footnotes (video starts at Gold, appearances at Diamond). Check it against the packet before sending the link to a sponsor.

## Partnership levels
Tiers render as a selectable carousel: one card per level, the selected card lifting into a light treatment, the rest muted. Each card lists everything that level includes, with the benefits it adds over the level below marked in accent. No prices are shown — `amount` in `config.js` is not rendered. Clicking the CTA on the selected card opens the partner dialog with that tier filled in.

## Partner dialog
The contact form is a modal rather than a section. Anything pointing at `#contact` opens it — the nav button, the hero CTA, and each tier's "Talk about X", which also prefills the tier field. Escape, the close button and the backdrop all dismiss it; focus moves into the form on open, is trapped while it is up, and returns to whatever opened it. The newsletter signup moved to the footer.

## Customizing
Edit `config.js` to add team member names and photos, Instagram/TikTok URLs, events, sponsor tier amounts, and your email address. Photos should be stored in an `assets/` directory. Replace `robotImage` with the path to your robot photo when ready. A true interactive robot 3D asset can later replace the placeholder cube.

## Gallery and sponsor logos
`config.js` holds a `gallery` array and a `sponsors` array. Both render as auto-scrolling strips that pause on hover.

- Gallery: put photos in `assets/` and set `src` on each entry (`caption` is the overlay label). An empty `src` renders a styled placeholder tile, so the section looks finished before the photos exist.
- Sponsors: set `logo` to a path in `assets/` and `url` to the sponsor's site. An empty `logo` renders a placeholder wordmark. Three placeholders ship by default — the strip repeats itself to fill wide screens, so any number of sponsors loops seamlessly.

## Sponsor form
The form **does not pretend** to deliver messages without a backend. With `inquiryEndpoint: ''`, it opens an email draft. Set `email` in `config.js` first. To collect submissions directly, connect a verified HTTPS endpoint and set `inquiryEndpoint`. The endpoint should validate input, rate-limit requests, and securely store or email submissions. Never expose private API keys in `config.js`.

## Newsletter and multilingual support
Newsletter is a visible placeholder until a `newsletterEndpoint` is connected. English copy is fully included; Vietnamese localization is intentionally a second-phase feature and the language control transparently states that. Do not describe the incomplete features as live in sponsorship outreach.

## Accessibility
Includes keyboard navigation, reduced-motion CSS fallback, live form status, semantic sections, and responsive layouts. Run additional cross-browser and accessibility checks before launch.

The separate Robot showcase section and the hero cube were both removed. Page layout is full-bleed — sections center their own content, so there are no letterbox bars on ultra-wide displays.

## Full Extension (`/fullextension`)
The daily FRC and FTC trivia game, at lambdarobotics.org/fullextension. `fullextension/index.html` is the whole game; `fullextension/data/` holds the answer lists, the daily schedule (`frc-d*.json`, `ftc-d*.json`, day 1 is 24 December 2026) and the team tables. The data is generated, so don't edit it by hand. Team records come from The Blue Alliance and FTCScout.

`fullextension.lambdarobotics.org` forwards here through `vercel.json`. The subdomain also has to be added under Vercel > Project Settings > Domains, with an A record to 76.76.21.21 in the domain's DNS, the same as `scrimyard`.

## Search engines
The main address is `https://lambdarobotics.org`, with no `www`. `vercel.json` sends `www` and `lambda-robotics.vercel.app` there, so don't set the opposite redirect in Vercel's Domains settings or the site will loop. Every page has a canonical link to its main address.

When you add a page, give it a title, description and canonical link, and add it to `sitemap.xml`. The 32-character `.txt` file in the root is the IndexNow key, which lets us tell Bing and others about changes. It is meant to be public.
