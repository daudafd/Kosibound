# KOSIBOUND — Website Redesign (static, GitHub-ready, FTP-deployable)

A complete redesign of **kosibound.com**: a founder-led IT consultancy and digital studio covering websites, web applications, mobile apps, business analysis / IT consulting, cloud & DevOps, and digital marketing.

- **No build step, no Node, no Composer, no SSH required** — plain HTML, CSS, and vanilla JavaScript.
- Works on standard **cPanel shared hosting with FTP only**.
- Kept in Git so you can commit locally, push to GitHub, and deploy by FTP (automated GitHub Action or manual FileZilla).

---

## 1. What is in this folder

```
kosibound.com/
├── index.html                  Home
├── about.html                  Founder, skills, career timeline, principles
├── services.html               Six detailed services, engagement models, FAQ
├── work.html                   Filterable portfolio grid
├── contact.html                Enquiry form + direct contact details
├── assets/
│   ├── css/styles.css          Full design system (colours, type, components, responsive rules)
│   ├── js/main.js              Mobile menu, scroll reveal, FAQ accordion, portfolio filter, form note
│   └── (logos and favicon are inlined as SVG/data-URI — no image files to upload)
├── wireframe/index.html        Grayscale clickable wireframe (structure review only; excluded from production deploy)
├── .github/workflows/deploy.yml Automated FTP deploy on push to main
├── ftp-config.example.json     Example config for VS Code FTP-S extension / similar
├── CONTENT.md                  All written copy in one place for review and editing
└── .gitignore                  Keeps secrets and OS noise out of Git
```

## 2. Preview locally

No server needed to review the pages:

1. Open `index.html` in any browser (double-click works).
2. Use the top navigation to move between pages.
3. Optional local server (some browsers restrict file fetches):
   ```bash
   cd kosibound.com
   python -m http.server 8000
   # open http://localhost:8000
   ```

## 3. Push to GitHub

```bash
cd kosibound.com
git init
git add .
git commit -m "Redesign: static site for KOSIBOUND"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Never commit real FTP passwords. The `.gitignore` already excludes `ftp-config.json` and `.env`.

## 4. Deploy to your cPanel hosting (FTP only)

### Option A — Automated GitHub Actions (recommended)

The workflow `.github/workflows/deploy.yml` uploads the public files to your hosting whenever you push to `main`.

1. In cPanel → **Files → FTP Accounts**, create (or reuse) an FTP user with access to `public_html`.
2. In your GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**, add:

   | Secret name | Value example |
   |---|---|
   | `FTP_SERVER` | `yourdomain.com` (or the server IP, e.g. `123.45.67.89`) |
   | `FTP_USERNAME` | `ftpuser@yourdomain.com` |
   | `FTP_PASSWORD` | the FTP account password |
   | `FTP_PORT` | `21` (only add if your host uses a non-standard port) |

3. Push to `main` (or run the workflow manually via **Actions → Deploy site to hosting via FTP → Run workflow**).
4. First deploy goes to `/public_html/`. The workflow excludes `.github`, `README.md`, `CONTENT.md`, `wireframe/`, and the example config from the upload.

> cPanel FTP usually requires **passive mode** — this action uses passive connections by default. If your host uses FTPS/TLS, change `protocol: ftp` to `protocol: ftps` in the workflow.

### Option B — Manual upload with FileZilla (no Action needed)

1. Install FileZilla → enter host, username, password, port `21`.
2. In the remote site, open `public_html/`.
3. Drag across, from your local folder:
   - `index.html`, `about.html`, `services.html`, `work.html`, `contact.html`
   - the whole `assets/` folder
4. **Do not upload** `.github/`, `wireframe/`, `README.md`, `CONTENT.md`, `ftp-config.example.json`, or `.git/`.
5. Repeat after each local change; overwrite the changed files.

## 5. Contact form setup (required before go-live)

The form on `contact.html` currently uses a placeholder endpoint and shows a setup note instead of sending. Choose one free/static-friendly option:

**Option 1 — Formspree (simplest, no code backend)**
1. Sign up at formspree.io → create a form → copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. In `contact.html`, replace `action="https://formspree.io/f/YOUR_FORM_ID"` with your endpoint.
3. Push/upload. Submissions arrive in your Formspree inbox and can forward to `dfemid@gmail.com`.

**Option 2 — EmailJS (client-side, JS-based)** — follow their quick start, replace the placeholder submit logic in `assets/js/main.js`.

**Option 3 — cPanel PHP mailer** — add a small `send.php` in `public_html` and point the form action to it (cPanel runs PHP even without Composer); ask your developer for the short script, or use a generic free PHP mailer template.

## 6. Before you go live checklist

- [ ] **Stats on Home** (150+ projects, 100+ clients, 5+ years) — verify and edit in `index.html` / `CONTENT.md` so all numbers are true.
- [ ] **Testimonials** on Home are clearly marked samples — replace with real client quotes and names.
- [ ] **Work page screenshots** — replace the SVG placeholder thumbnails with real project screenshots saved in `assets/img/work/`, then update the `<img>`/markup.
- [ ] **Contact details** — confirm email `dfemid@gmail.com` and phone; update `contact.html` and the footer on every page if they change.
- [ ] **Form connected** (section 5) and tested end to end.
- [ ] **Domain + HTTPS** — in cPanel, make sure the domain points to `public_html` and run **SSL/TLS Status → AutoSSL** (or Let's Encrypt) so the site serves `https://`.
- [ ] Optional: add Google Analytics or Plausible snippet just before `</body>` on each page.
- [ ] Optional: remove `wireframe/` from local production copies (it is already excluded from the FTP Action).

## 7. Editing content

All copy is collected in **`CONTENT.md`** with section headings matching the pages. Make wording changes directly in the HTML (the live page) and keep `CONTENT.md` in sync as your editorial source of truth.

## 8. Maintenance notes

- **Styling:** all colours and fonts live as variables at the top of `assets/css/styles.css` (`:root`). Change the blue/amber/navy there once and every page follows.
- **Adding a page:** copy `contact.html`, rename, update the `<title>`, the `active` nav link, and the footer links.
- **Images:** keep them under `assets/img/` and reference relative paths (e.g. `assets/img/work/project1.jpg`) so FTP moves them together.
- **Cache:** after deploying changes, hard-refresh (Ctrl/Cmd + Shift + R); add a version query to the CSS link if visitors see old styles, e.g. `styles.css?v=2`.
