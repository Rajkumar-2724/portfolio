# Rajkumar – Portfolio

React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide icons.
Palette: Midnight Black `#030407`, Electric Cobalt `#1558C9`, Acid Lime `#D4FF24`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the build
```
Requires Node.js 18+.

## Edit content (one file)
Everything lives in **`src/data/portfolio.ts`**: personal info, skills, projects, internships, certifications, achievements, education. Search for `TODO`. Remove `placeholder: true` on an entry once real details are added (this hides the "Placeholder" badge).

## Replace the profile photo
Put your photo at **`src/assets/profile.jpg`** (`.jpeg`, `.png`, `.webp` also work). It is detected automatically and cropped to 4:5. Use a portrait about 800×1000 px. Delete it to return to the placeholder.

## Add your resume
Replace **`public/resume/Rajkumar_Resume.pdf`** with your PDF, keeping the same file name (or change `resumePath` in `portfolio.ts`). The shipped file is only a placeholder page.

## Add projects
In `portfolio.ts` edit the `projects` array: `name`, `description`, `tech`, `github`, `live`, `image`.
Put images in `public/images/projects/` and reference them as `"/images/projects/my-app.png"` (16:10 works best). The first project (`featured: true`) is shown large; empty `github`/`live` values show a disabled "(add link)" button.

## Add internships and certificates
Edit `internships` and `certifications` in `portfolio.ts`. Certificate images go in `public/images/certificates/` (referenced as `"/images/certificates/cert1.png"`). Add or remove entries freely; `verifyUrl` and `certificate` are optional.

## Contact form (delivers to your inbox)
The form sends messages straight to `personal.email` in `src/data/portfolio.ts` using **FormSubmit.co** — no backend and no signup required.

> **One-time setup after deploying:** submit the form once from the live site. You'll receive a "Please confirm your email" message at that address — click the confirmation link. From then on, every submission is delivered to your inbox. (Skip this if you use Formspree below.)

Optional: to use **Formspree** instead, create a free form at https://formspree.io, copy its endpoint (`https://formspree.io/f/xxxx`), and set `VITE_FORMSPREE_ENDPOINT`:
   - Local: copy `.env.example` to `.env.local` and fill it in.
   - Vercel: Project → Settings → Environment Variables → add `VITE_FORMSPREE_ENDPOINT`, then redeploy.

## Deploy on Vercel
1. Create a GitHub repo and upload the project:
   ```bash
   git init && git add . && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Rajkumar-2724/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. Vercel detects Vite (`vercel.json` is included): build `npm run build`, output `dist`. Click **Deploy**.
4. (Optional) add the environment variable above, then redeploy.
5. After you have your URL, add a canonical link and `og:url` in `index.html`.

## Notes
- Animations respect the OS "reduce motion" setting.
- Fonts (Bricolage Grotesque, Figtree) load from Google Fonts with system fallbacks.
