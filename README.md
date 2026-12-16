# Akram Anou — Portfolio

Personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.
Live: [akram-anou-portfolio.vercel.app](https://akram-anou-portfolio.vercel.app)

## Run locally

```bash
npm install
npm run dev
```

## Contact form (EmailJS)

The contact form sends messages with [EmailJS](https://www.emailjs.com). It needs three keys:

1. In the EmailJS dashboard, create an **Email Service** (Gmail, for example) and copy its **Service ID**.
2. Create an **Email Template** and copy its **Template ID**. The template can use these variables:
   `{{user_name}}`, `{{user_email}}`, `{{user_phone}}`, `{{subject}}`, `{{message}}`.
   Set **Reply To** to `{{user_email}}` so you can answer directly.
3. In **Account → General**, copy your **Public Key**.
4. Copy `.env.example` to `.env.local` and fill in the three values.
5. On Vercel: **Project → Settings → Environment Variables**, add the same three variables, then **redeploy**.

If the keys are missing, the form opens the visitor's email app with the message already written, so no message is lost.

## Structure

```
src/
├── components/        shared components (Navbar, TiltCard, CvModal…)
│   └── projects/      featured 3D showcase, project cards, project modal
├── data/              projects, certifications, timeline, skills
├── hooks/             motion preferences (touch / reduced motion)
└── pages/             one file per section
```

To add a project, add an entry to `src/data/projectsdata.js`. Filters are built from each project's `categories`.
