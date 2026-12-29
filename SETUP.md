# Foresight Associates — Website Setup & Maintenance Guide

A complete static HTML5, CSS3, and vanilla JavaScript portfolio website for **Foresight Associates** (Vadodara, Gujarat, India).

## 1. File Structure

- `index.html` — Homepage (Hero, Studio Intro, Featured Projects, Philosophy Preview, Services Overview, Selected Gallery, Instagram Grid, CTA, Footer)
- `about.html` — Studio history, Founders (Kunal Patel, Shivali Agrawal Patel, Azaz Saleh), Philosophy, and Practice Expertise
- `projects.html` — Filterable architectural portfolio (`All`, `Residential Architecture`, `Interior Design`)
- `projects/` — Individual project pages:
  - `projects/vairaag.html`
  - `projects/shayonam.html`
  - `projects/pramukh-villa.html`
  - `projects/the-stria-house.html`
  - `projects/sopan-55.html`
  - `projects/darshnam-ocean.html`
- `services.html` — Six studio service disciplines
- `philosophy.html` — Design philosophy ("Designing Spaces Beyond Boundaries.")
- `journal.html` — Verified publications on Volume Zero and The Architects Diary
- `contact.html` — Studio contact details, enquiry form, WhatsApp integration, and Google Maps embed
- `assets/css/` — Modular design tokens (`tokens.css`), base typography (`base.css`), components (`components.css`), and page layouts (`pages.css`)
- `assets/js/` — Configuration (`site-config.js`), global interactions & lightbox (`main.js`), project filter (`projects.js`), and contact form submission (`contact.js`)

## 2. Adding Authentic Project Photography

Until authentic, studio-approved photographs are added, every image container displays a clearly labeled architectural placeholder (`STUDIO PHOTOGRAPHY PLACEHOLDER`) rather than unrelated stock or synthetic imagery.

To activate authentic photographs:
1. Export high-resolution `.jpg` or `.webp` images and place them into the matching directories under `assets/images/` (see `assets/images/README.md`).
2. Open `assets/js/site-config.js` and replace `null` for each key with the relative path, for example:
   ```js
   'vairaag-hero': 'assets/images/projects/vairaag/hero.jpg',
   ```
3. All placeholders for configured keys are automatically replaced with responsive `<img>` elements and enabled in the editorial Lightbox viewer on project detail pages.

## 3. Contact Form Configuration (Real Submission)

The enquiry form in `contact.html` uses `assets/js/contact.js` and submits via `POST` to `window.FORESIGHT_CONFIG.contactForm.endpoint` in `assets/js/site-config.js` (defaulting to `https://formsubmit.co/ajax/foresightassociates19@gmail.com`).

- **Activation:** When deployed on an `http://` or `https://` domain, submit one test enquiry from `contact.html`. FormSubmit will send a one-time confirmation email to `foresightassociates19@gmail.com`. Click the activation link in that email to enable live forwarding for all future enquiries.
- **Alternative Backend:** To use Formspree, Web3Forms, or a custom studio API endpoint, update `window.FORESIGHT_CONFIG.contactForm.endpoint` in `assets/js/site-config.js`.

## 4. Google Maps Embed

`contact.html` embeds Google Maps centered on `Foresight Associates, At-Bazaar, Bill, Vadodara, Gujarat 391410, India`. To lock to an exact Google Business Profile pin, replace the `src` of `.map-frame` in `contact.html` with the official "Embed a map" `iframe` URL from Google Maps.

## 5. Local Preview

Serve the folder using any static HTTP server (recommended so contact form requests and relative paths behave identically to production):

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.
