import nodemailer from 'nodemailer';
import ContactMessage from '../models/ContactMessage.js';
import { getDbStatus } from '../config/db.js';

// In-memory recent submission cache (key -> timestamp) to prevent rapid duplicate submissions
const recentSubmissions = new Map();
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

function cleanupRecentSubmissions(now) {
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

function buildSubmissionKey({ email, subject, message }) {
  return `${email.toLowerCase()}::${subject.trim().toLowerCase()}::${message.trim().toLowerCase()}`;
}

async function sendNotificationEmail({ name, email, subject, message }) {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || user;

  if (!user || !pass || !recipient) {
    return { sent: false, reason: 'SMTP credentials not configured' };
  }

  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to: recipient,
    replyTo: email,
    subject: `[SAJITHA.M] ${subject}`,
    text: `New portfolio contact message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; background:#0A0612; color:#FFFFFF; padding:24px; border-radius:12px; border:1px solid #493451;">
        <h2 style="margin:0 0 16px; color:#DB2777;">New Portfolio Contact Message</h2>
        <p style="margin:6px 0; color:#C4B5FD;"><strong style="color:#FFFFFF;">Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:6px 0; color:#C4B5FD;"><strong style="color:#FFFFFF;">Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin:6px 0; color:#C4B5FD;"><strong style="color:#FFFFFF;">Subject:</strong> ${escapeHtml(subject)}</p>
        <div style="margin-top:16px; padding:16px; background:#190D24; border-radius:8px; border:1px solid #493451; white-space:pre-wrap; color:#FFFFFF;">${escapeHtml(message)}</div>
      </div>
    `,
  });

  return { sent: true };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * POST /api/contact
 * Validates, deduplicates, persists contact submission to MongoDB,
 * and sends a notification email via Nodemailer when configured.
 */
export async function submitContact(req, res, next) {
  try {
    const now = Date.now();
    cleanupRecentSubmissions(now);

    const payload = req.validatedContact;
    const dedupKey = buildSubmissionKey(payload);
    const lastSubmittedAt = recentSubmissions.get(dedupKey);

    if (lastSubmittedAt && now - lastSubmittedAt < DUPLICATE_WINDOW_MS) {
      return res.status(429).json({
        success: false,
        code: 'DUPLICATE_SUBMISSION',
        message: 'This message was already submitted recently. Please wait a few minutes before sending again.',
      });
    }

    if (!getDbStatus()) {
      return res.status(503).json({
        success: false,
        code: 'SERVICE_NOT_CONFIGURED',
        message:
          'Contact service is not configured yet (database connection unavailable). Please configure MONGO_URI or reach out directly via LinkedIn or GitHub.',
      });
    }

    const fiveMinutesAgo = new Date(now - DUPLICATE_WINDOW_MS);
    const existingRecent = await ContactMessage.findOne({
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      createdAt: { $gte: fiveMinutesAgo },
    }).lean();

    if (existingRecent) {
      recentSubmissions.set(dedupKey, now);
      return res.status(429).json({
        success: false,
        code: 'DUPLICATE_SUBMISSION',
        message: 'This message was already submitted recently. Please wait a few minutes before sending again.',
      });
    }

    const savedMessage = await ContactMessage.create(payload);
    recentSubmissions.set(dedupKey, now);

    let emailStatus = { sent: false };
    try {
      emailStatus = await sendNotificationEmail(payload);
    } catch (mailError) {
      console.warn(`[Mail] Notification email failed: ${mailError.message}`);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: {
        id: savedMessage._id,
        createdAt: savedMessage.createdAt,
        emailNotificationSent: emailStatus.sent,
      },
    });
  } catch (error) {
    return next(error);
  }
}
