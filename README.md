# J Karthik: developer portfolio

A responsive portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run it locally (VS Code)

1. Install **Node.js 22 LTS** (20.19 or newer also works) from nodejs.org.
2. Unzip the project and open the `portfolio` folder in VS Code (File > Open Folder).
3. Open a terminal (Terminal > New Terminal) and run:

```bash
npm install
npm run dev
```

4. Open the address shown, usually http://localhost:5173.

Production build: `npm run build`, then `npm run preview` to check it.

## Folder structure

```
portfolio/
├── public/                  files copied as they are
│   ├── images/profile.svg   photo placeholder
│   ├── favicon.svg
│   └── resume.pdf           add your resume here
├── src/
│   ├── components/          Navbar, Footer, Section, ResumeButton, ProjectModal, Toast, ...
│   ├── sections/            Hero, About, Education, Skills, Projects, Internship,
│   │                        Certifications, Achievements, Contact
│   ├── data/portfolio.js    all your editable content
│   ├── hooks/               useTheme, useActiveSection
│   ├── styles/              base.css (colours and fonts), components.css, sections.css
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
├── index.html               page title and description
├── vite.config.js
└── package.json
```

## Customise your details

Edit `src/data/portfolio.js`.

| To change | Edit |
|---|---|
| Name, headline, intro, roles, objective | `profile` |
| GitHub, LinkedIn, email | `links` |
| About text and interests | `about` |
| Marks and colleges | `education` |
| Skills | `skillGroups` |
| CRM project and its GitHub link | `featuredProject` |
| Future projects | `upcomingProjects` |
| Internship company and dates | `internship.organization`, `internship.duration` |
| Certificates | `certifications` (add `title`, `issuer`, `year`, `link`) |
| Events, hackathons, workshops | `achievements` (add text to `items`) |

Also:

- **Check the wording.** The About text, internship highlights and project descriptions were written from your brief. Change anything that doesn't match what you actually did; interviewers will ask about it.
- **Hide placeholders** before sharing: set `showPlaceholders = false`.
- **Code window on the home page**: edit `src/sections/Hero.jsx` if your year or CGPA changes.
- **Page title and search description**: edit `index.html`.
- **Colours**: the variables at the top of `src/styles/base.css`.
- **Photo**: put `profile.jpg` in `public/images/` and set `profile.photo` to `'images/profile.jpg'`. A portrait around 800 × 960 works best.

## Add your resume

Save your PDF as `public/resume.pdf` (exact name, lowercase). The Download Resume button then downloads it as `J_Karthik_Resume.pdf`. Until the file exists, the button says the resume isn't available yet.

## Contact form

The form validates every field. It has no server of its own:

- With `links.email` set, **Send Message** opens the visitor's email app with a filled-in draft. The visitor still has to press send there.
- To receive messages directly, create a free form at a service such as formspree.io and paste its URL into `contactForm.endpoint`. Send yourself a test message after deploying.

## Upload to GitHub

Create an empty repository on github.com (no README), then run this in the project folder:

```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

`node_modules` and `dist` are already ignored.

## Deploy for free

**Vercel:** sign in at vercel.com with GitHub, choose *Add New > Project*, import the repository and click *Deploy*. It detects Vite automatically (build `npm run build`, output `dist`).

**Netlify:** sign in at netlify.com, choose *Add new site > Import an existing project*, pick the repository, set build command `npm run build` and publish directory `dist`, then deploy.

After either one, every `git push` redeploys the site.
