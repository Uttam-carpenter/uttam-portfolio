# Uttam Carpenter — Personal Data Science Portfolio

A modern, dark-themed personal brand portfolio built for **Uttam Carpenter** (`Aspiring Data Scientist | Python Developer | AI/ML Enthusiast`) using **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## Project Structure

```text
uttam-portfolio/
├── design-references/        # Visual reference screenshots
├── public/
│   ├── images/               # Place profile & project preview images here
│   ├── favicon.svg           # Site favicon
│   └── resume.pdf            # Resume PDF placeholder (replace before publishing)
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── DataNetworkBackground.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Journey.tsx
│   │   ├── Learning.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Resume.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts      # Central editable data file for all content & links
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── tsconfig.json
```

---

## 1. Installing Dependencies

Make sure **Node.js** (v18+ recommended) and **npm** are installed, then run:

```bash
npm install
```

---

## 2. Running the Website Locally

Start the Vite development server:

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`).

To create and preview a production build locally:

```bash
npm run build
npm run preview
```

---

## 3. Editing Personal Information

All personal information, education details, skills, projects, timeline entries, and learning topics live in one central file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

Inside `profileData`, you can update:
- `fullName`, `headline`, `locationShort`, `locationFull`, `availabilityLabel`
- `profileImageSrc`: Add your photo to `public/images/` (for example `public/images/profile.jpg`) and set `profileImageSrc: '/images/profile.jpg'`
- `about.paragraphs` and `about.educationSummary`
- `journeyEntries`: Update graduation/enrollment dates for MCA (SGSITS) and BCA (SVIMS), and add details to the Machit Bangalore internship description

---

## 4. Configuring Social Links & Contact Email

In [`src/data/portfolio.ts`](src/data/portfolio.ts), update `profileData.socials`:

```ts
socials: {
  github: 'https://github.com/Uttam-carpenter',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  email: 'your-email@example.com',
},
```

### Contact Form Behavior
- Once `socials.email` is filled in, submitting the contact form validates all fields and opens the visitor's default email client via `mailto:` with a pre-filled subject and body.
- Until `socials.email` is configured, the form validates inputs and displays an honest notice (plus a copy-draft button) instead of showing a fake confirmation.
- If you later want serverless form delivery without opening an email client, connect a form endpoint (such as Formspree or Web3Forms) inside `src/components/Contact.tsx`.

---

## 5. Adding or Updating Projects

Projects are stored in the `projectsData` array inside [`src/data/portfolio.ts`](src/data/portfolio.ts).

To update an existing project:
1. Place its screenshot inside `public/images/` (for example `public/images/ipl-analysis.png`).
2. Set `imageSrc: '/images/ipl-analysis.png'` on that project object.
3. Add the real repository URL to `githubUrl`.
4. Add `liveDemoUrl` only if a live hosted demo exists (otherwise leave `''`).

To add a new Data Science or Machine Learning project, append a new object to `projectsData` following the `ProjectItem` TypeScript interface.

---

## 6. Replacing the Resume

1. Export your resume as a PDF file named `resume.pdf`.
2. Replace `public/resume.pdf` with your file.
3. In [`src/data/portfolio.ts`](src/data/portfolio.ts), set `profileData.resume.isPlaceholder` to `false` to hide the placeholder reminder banner in the Resume section.

---

## 7. Deploying the Website

Because this is a static Vite + React build (`dist/`), it can be deployed directly to any modern static host:

### Vercel
1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Keep the detected defaults (`Build Command`: `npm run build`, `Output Directory`: `dist`) and deploy.

### Netlify
1. Push the repository to GitHub.
2. Create a new site from Git in [Netlify](https://www.netlify.com).
3. Set `Build command` to `npm run build` and `Publish directory` to `dist`.

### GitHub Pages
1. Run `npm run build`.
2. If deploying to a project subpath (`https://<user>.github.io/<repo>/`), set `base: '/<repo>/'` in `vite.config.ts` before building, then publish the `dist/` directory.
