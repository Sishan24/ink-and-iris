# Through the Golden Glades

Author website for Jaya Roy Chowdhury. Animated surreal home page, simple pages for books, story and education, and a contact form that emails her at roychoudhuryjaya7@gmail.com.

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion. **Backend:** Node.js, Express, Nodemailer (Gmail).

## Structure
```
golden-glades/
  server.js            Express: serves the built site, POST /api/contact sends the email
  package.json         Root scripts (build, start)
  render.yaml          One-click hosting config for Render
  .env.example         Settings template
  data/                Each letter is also saved to data/messages.jsonl
  client/              The React app
    src/App.jsx          Hash routing and page transitions
    src/pages/           Home (animated scene), Books, About, Education, Letter
    src/components/      Nav, Footer, Island, Layer (parallax), BookDialog, Page
    src/data/books.js    Her books and social links: edit here
    tailwind.config.js   Palette and fonts
```

## Run it
1. Install Node.js 18 or newer.
2. `npm install` (in this folder), then `npm run build` (installs and builds the client).
3. Copy `.env.example` to `.env` and set `SMTP_PASS` (below).
4. `npm start`, then open http://localhost:3000

To work on the design with live reload, run `npm start` in one terminal and `npm run dev:client` in another, then open http://localhost:5173

## Make the email work (Gmail)
Mail is sent from roychoudhuryjaya7@gmail.com to the same inbox, with Reply-To set to the visitor.
1. Sign in to that Google account and turn on 2-Step Verification.
2. Create an app password at https://myaccount.google.com/apppasswords
3. Put the 16 characters in `SMTP_PASS` in `.env` (no spaces).
Check http://localhost:3000/api/health. `"mail": true` means it is configured.

## Put it online (Render, free)
1. Push this folder to a GitHub repository.
2. On render.com choose New, Blueprint, select the repository. It reads `render.yaml`.
3. Enter `SMTP_PASS` when asked, then deploy.
Free instances sleep when idle, so the first visit after a pause can take about a minute. Saved letters on free hosting are temporary, so rely on the email.

## Built-in protection
Five letters per hour per visitor, a hidden spam-trap field, input checks and length limits, security headers, and HTML escaping in emails.
