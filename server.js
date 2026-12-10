require("dotenv").config();
const path = require("path");
const fs = require("fs");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;
const MAIL_TO = process.env.MAIL_TO || "roychoudhuryjaya7@gmail.com";
const LOG = path.join(__dirname, "data", "messages.jsonl");
const TOPICS = ["A note to the author", "A school or institution invitation", "Media", "Something else"];

app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'"],
      frameAncestors: ["'none'"],
      objectSrc: ["'none'"]
    }
  }
}));
app.use(express.json({ limit: "20kb" }));

const transporter = process.env.SMTP_USER && process.env.SMTP_PASS
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: (Number(process.env.SMTP_PORT) || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    })
  : null;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (s, max) => String(s || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, max: 5, standardHeaders: true, legacyHeaders: false,
  message: { ok: false, error: "Too many letters from this connection. Please try again in an hour." }
});

app.get("/api/health", (_req, res) => res.json({ ok: true, mail: Boolean(transporter), to: MAIL_TO }));

app.post("/api/contact", limiter, async (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot: bots fill this, humans never see it
  const name = clean(b.name, 100), email = clean(b.email, 160), message = clean(b.message, 4000);
  const topic = TOPICS.includes(b.topic) ? b.topic : TOPICS[0];
  if (!name || !message) return res.status(400).json({ ok: false, error: "Please add your name and a message." });
  if (!emailOk(email)) return res.status(400).json({ ok: false, error: "Please enter a valid email so she can reply." });
  if (message.length < 10) return res.status(400).json({ ok: false, error: "Your message is a little short. Please add a few more words." });

  const record = { at: new Date().toISOString(), name, email, topic, message };
  try { fs.appendFileSync(LOG, JSON.stringify(record) + "\n"); } catch (e) { console.error("log failed", e.message); }

  if (!transporter) {
    console.warn("SMTP not configured: letter saved to data/messages.jsonl only.");
    return res.status(503).json({ ok: false, error: "Mail is not set up on the server yet. Your letter was saved." });
  }
  try {
    await transporter.sendMail({
      from: `"Through the Golden Glades" <${process.env.SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Golden Glades] ${topic} from ${name}`,
      text: `${message}\n\n-- \n${name} <${email}>\nTopic: ${topic}\nSent via the website on ${record.at}`,
      html: `<div style="font:16px/1.6 Georgia,serif;color:#10303F"><p style="white-space:pre-wrap">${esc(message)}</p><hr><p style="font:14px sans-serif;color:#555"><b>${esc(name)}</b> &lt;${esc(email)}&gt;<br>Topic: ${esc(topic)}<br>Sent via the website. Reply to this email to answer them.</p></div>`
    });
    res.json({ ok: true });
  } catch (e) {
    console.error("mail failed", e.message);
    res.status(502).json({ ok: false, error: "Your letter could not be delivered just now. Please try again soon." });
  }
});

app.use(express.static(path.join(__dirname, "client", "dist"), { maxAge: "1h" }));
app.use((_req, res) => res.status(404).sendFile(path.join(__dirname, "client", "dist", "index.html")));

app.listen(PORT, () => console.log(`Through the Golden Glades running on http://localhost:${PORT}`));
