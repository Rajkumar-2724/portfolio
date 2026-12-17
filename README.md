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
In production the form POSTs to **`api/contact.ts`**, a Vercel serverless function that sends mail through **your SMTP account** with Nodemailer. Visitors never see your credentials.

Required environment variables (copy `.env.example` → `.env.local` for local dev, and add the same keys in **Vercel → Project → Settings → Environment Variables**):
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO=you@gmail.com
```
- Gmail needs a 16-character **App Password** (https://myaccount.google.com/apppasswords), not your normal password.
- Use port `587` with `SMTP_SECURE=false`, or `465` with `SMTP_SECURE=true`.
- `CONTACT_TO` is the inbox that receives messages; omit it to use `SMTP_USER`.
- During `npm run dev` there's no serverless function, so the form falls back to FormSubmit.co (no setup needed). Locally you can test the real function with `npx vercel dev`.

Optional: set `VITE_FORMSPREE_ENDPOINT` to use Formspree instead of SMTP everywhere.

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
