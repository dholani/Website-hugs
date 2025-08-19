import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 8080;

const DEMO_LISTINGS = [
  { id: 1, name: 'Community Park Meetup', city: 'Ahmedabad', distance: '1.2 km' },
  { id: 2, name: 'Cafe Corner Group Hug', city: 'Mumbai', distance: '2.8 km' },
  { id: 3, name: 'College Wellness Club', city: 'Delhi', distance: '0.9 km' },
];

app.get('/api/health', (_, res) => res.json({ ok: true }));

app.get('/api/listings', (req, res) => {
  const city = (req.query.city || '').toString().toLowerCase();
  const list = city ? DEMO_LISTINGS.filter(x => x.city.toLowerCase().includes(city)) : DEMO_LISTINGS;
  res.json({ listings: list });
});

app.post('/api/fraud-report', async (req, res) => {
  const { issue } = req.body || {};
  try {
    if (process.env.NOTIFY_EMAIL) {
      const transporter = nodemailer.createTransport({ sendmail: true });
      await transporter.sendMail({
        from: 'no-reply@hugplatform.local',
        to: process.env.NOTIFY_EMAIL,
        subject: 'New Fraud Trace Request (₹8)',
        text: issue || 'No issue text',
      });
    }
  } catch(e) {}
  res.json({ ok: true, message: 'Fraud trace request received. Our advocate panel will reach out.' });
});

app.post('/api/advocate', (req, res) => {
  const { summary } = req.body || {};
  res.json({ ok: true, message: 'Advocate request submitted', ticket: Math.random().toString(36).slice(2,8) });
});

app.listen(PORT, () => console.log(`API running on :${PORT}`));
