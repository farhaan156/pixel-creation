# Pixel Creation South Africa – Website

React + TypeScript + Vite + Tailwind CSS v4. Two pages: **Home** and **Projects**.

## Run it in VS Code

1. Install [Node.js 20+](https://nodejs.org) (LTS is fine).
2. Open this folder in VS Code (**File → Open Folder**).
3. Open the terminal (**Ctrl+`**) and run:

```bash
npm install     # first time only
npm run dev     # starts the site at http://localhost:5173
```

Edits show up instantly in the browser.

## Where things live

| What you want to change | File |
| --- | --- |
| **All text content:** services, founders, projects, Business Pal, Service /24 | `src/data/content.ts` |
| Home page layout | `src/pages/Home.tsx` |
| Projects page layout | `src/pages/Projects.tsx` |
| Menu, footer, contact form | `src/components/` |
| Fonts, animations, global styles | `src/index.css` |
| Page title / description / social preview | `index.html` |
| Images and videos | `public/projects/`, `public/assets/` |

## Adding a project (the portfolio)

1. Put the screenshot in `public/projects/` (e.g. `my-client.jpg`) and, optionally, a video (e.g. `my-client.mp4`).
2. Open `src/data/content.ts` and add an object to the `projects` list:

```ts
{
  id: "my-client",
  name: "My Client",
  kind: "website",            // "website" or "app"
  tagline: "One line about it.",
  description: "A couple of sentences about what you built.",
  tags: ["Website", "E-commerce"],
  highlights: ["Thing one", "Thing two", "Thing three"],
  image: "/projects/my-client.jpg",
  video: "/projects/my-client.mp4",   // optional – plays muted on a loop; the image is its poster
  link: "https://clientsite.co.za",   // optional – adds a "Visit live site" button
},
```

It appears on the Projects page (with the right filter) automatically. For the Pedal Torque, Wedding Cam and Business Pal
entries, uncomment or add the `video:` line the same way once you have the clip.

**Tips for videos:** keep them short (10–30 s), `.mp4` (H.264), ideally under ~8 MB each so the site stays fast.

## Contact form

Messages are emailed to **PixelCreation@gmail.com** through [FormSubmit](https://formsubmit.co) (free, no account).

**One-time activation:** after deploying, submit the form once yourself. FormSubmit emails PixelCreation@gmail.com an
activation link; click it, and every later message arrives in that inbox (check Spam the first time).

To change the address, edit `CONTACT_EMAIL` in `src/data/content.ts`. To use another service such as Formspree,
copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT`.

## Build for production

```bash
npm run build     # outputs to dist/
npm run preview   # test the production build locally
```

Upload/deploy the `dist/` folder (Netlify, Vercel, Cloudflare Pages, any web host).
