import { env } from '../../config/env.js';
import {
  buildCareerApplicationEmail,
  buildConsultationEmail,
  buildDemoRequestEmail,
  buildEducationEnrollmentEmail,
} from './emailTemplates.js';

const RESEND_API_URL = 'https://api.resend.com/emails';
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB safety cap for email attachments

function parseRecipients(rawValue) {
  return String(rawValue || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

async function sendViaResend({ toRecipients, subject, html, replyTo, attachments }) {
  const apiKey = String(env.resendApiKey || '').trim();
  const to = parseRecipients(toRecipients);

  if (!apiKey || to.length === 0) {
    return;
  }

  const payload = {
    from: env.resendFromEmail,
    to,
    subject,
    html,
  };

  if (replyTo) {
    payload.reply_to = replyTo;
  }

  if (Array.isArray(attachments) && attachments.length > 0) {
    payload.attachments = attachments;
  }

  const res = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }
}

/**
 * Schedules email delivery asynchronously via setImmediate so the HTTP API
 * responds immediately without waiting on external SMTP/HTTP mail latency.
 */
function dispatchAsync(label, taskFn) {
  setImmediate(() => {
    taskFn().catch((err) => {
      console.error(`[Email:${label}] Failed to send notification:`, err.message);
    });
  });
}

export const resendService = {
  /** Consultation / Contact Us leads -> MAIN_EMAIL_ID */
  notifyConsultationLead(lead) {
    dispatchAsync('consultation', async () => {
      const { subject, html } = buildConsultationEmail(lead);
      await sendViaResend({
        toRecipients: env.mainEmailId,
        subject,
        html,
        replyTo: lead.email,
      });
    });
  },

  /** Education course enrollments -> HR_EMAIL_ID; Product demos -> MAIN_EMAIL_ID */
  notifyDemoRequest(demo) {
    const isEducationEnrollment =
      String(demo.companyName || '').trim().toLowerCase() === 'course enrollment';

    dispatchAsync(isEducationEnrollment ? 'education-enrollment' : 'demo-request', async () => {
      const { subject, html } = isEducationEnrollment
        ? buildEducationEnrollmentEmail(demo)
        : buildDemoRequestEmail(demo);
      await sendViaResend({
        toRecipients: isEducationEnrollment ? env.hrEmailId : env.mainEmailId,
        subject,
        html,
        replyTo: demo.email,
      });
    });
  },

  /** Career applications & resumes -> HR_EMAIL_ID */
  notifyCareerApplication(application, resumeBuffer) {
    dispatchAsync('career-application', async () => {
      const { subject, html } = buildCareerApplicationEmail(application);
      const attachments =
        resumeBuffer && Buffer.isBuffer(resumeBuffer) && resumeBuffer.length <= MAX_ATTACHMENT_BYTES
          ? [
              {
                filename: application.resumeOriginalName || 'resume.pdf',
                content: resumeBuffer.toString('base64'),
              },
            ]
          : undefined;
      await sendViaResend({
        toRecipients: env.hrEmailId,
        subject,
        html,
        replyTo: application.email,
        attachments,
      });
    });
  },
};
