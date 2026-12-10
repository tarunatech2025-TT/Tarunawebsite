import { env } from '../../config/env.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTimestamp(date = new Date()) {
  try {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return new Date().toISOString();
  }
}

function renderDetailRows(rows) {
  const validRows = rows.filter(
    (r) => r.value !== undefined && r.value !== null && String(r.value).trim() !== ''
  );

  return validRows
    .map((r, idx) => {
      const isLast = idx === validRows.length - 1;
      const borderStyle = isLast ? '' : 'border-bottom:1px solid #eef0f6;';
      return `
      <tr>
        <td style="padding:12px 16px;${borderStyle}vertical-align:top;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.7px;text-transform:uppercase;color:#64748b;margin-bottom:4px;">
            ${escapeHtml(r.label)}
          </div>
          <div style="font-size:14px;line-height:1.5;font-weight:600;color:#0f172a;word-break:break-word;overflow-wrap:anywhere;">
            ${r.html ? r.html : escapeHtml(r.value)}
          </div>
        </td>
      </tr>`;
    })
    .join('');
}

function buildEmailLayout({
  badge,
  badgeColor = '#7c3aed',
  title,
  subtitle,
  rows,
  messageTitle,
  messageBody,
  replyEmail,
  replyName,
  adminTabHint,
}) {
  const adminUrl = env.clientUrl ? `${env.clientUrl.replace(/\/+$/, '')}/admin` : '';
  const safeReplyEmail = escapeHtml(replyEmail || '');
  const safeReplyName = escapeHtml(replyName || 'Sender');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${escapeHtml(title)}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .outer-pad { padding: 12px 8px !important; }
      .container { width: 100% !important; border-radius: 14px !important; }
      .header-pad { padding: 22px 20px !important; }
      .content-pad { padding: 20px !important; }
      .footer-pad { padding: 16px 20px !important; }
      .hero-title { font-size: 19px !important; line-height: 1.3 !important; }
      .action-cell { display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; }
      .action-btn { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;">
    <tr>
      <td align="center" class="outer-pad" style="padding:28px 12px;">
        <table role="presentation" class="container" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 12px 36px rgba(15,23,42,0.08);border:1px solid #e2e8f0;table-layout:fixed;">
          <!-- Branded Header -->
          <tr>
            <td class="header-pad" style="background-color:#130b2e;background:linear-gradient(135deg,#09071a 0%,#1e1042 55%,#3b1261 100%);padding:28px 32px;text-align:left;">
              <div style="font-size:11px;font-weight:700;letter-spacing:2.2px;text-transform:uppercase;color:#c084fc;margin-bottom:10px;">
                TARUNA TECHNOLOGY
              </div>
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:${badgeColor};color:#ffffff;font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;margin-bottom:12px;">
                ${escapeHtml(badge)}
              </span>
              <h1 class="hero-title" style="margin:0;font-size:22px;line-height:1.3;font-weight:800;color:#ffffff;word-break:break-word;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:#cbd5e1;">
                ${escapeHtml(subtitle)}
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="content-pad" style="padding:26px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background-color:#f8fafc;table-layout:fixed;">
                ${renderDetailRows(rows)}
              </table>

              ${
                messageBody
                  ? `<div style="margin-top:18px;padding:16px;border-radius:12px;background-color:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid ${badgeColor};">
                      <div style="font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#64748b;margin-bottom:6px;">
                        ${escapeHtml(messageTitle || 'Message')}
                      </div>
                      <div style="font-size:14px;line-height:1.6;color:#1e293b;white-space:pre-line;word-break:break-word;overflow-wrap:anywhere;">
                        ${escapeHtml(messageBody)}
                      </div>
                    </div>`
                  : ''
              }

              <!-- Action Buttons -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;">
                <tr>
                  <td>
                    <table role="presentation" cellspacing="0" cellpadding="0" style="width:auto;">
                      <tr>
                        ${
                          safeReplyEmail
                            ? `<td class="action-cell" style="padding:0 10px 0 0;vertical-align:middle;">
                                <a class="action-btn" href="mailto:${safeReplyEmail}" style="display:inline-block;padding:12px 20px;border-radius:10px;background-color:#9333ea;background:linear-gradient(90deg,#ec4899 0%,#9333ea 100%);color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap;">
                                  Reply to ${safeReplyName}
                                </a>
                              </td>`
                            : ''
                        }
                        ${
                          adminUrl
                            ? `<td class="action-cell" style="padding:0;vertical-align:middle;">
                                <a class="action-btn" href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:12px 18px;border-radius:10px;background-color:#f1f5f9;border:1px solid #cbd5e1;color:#0f172a;font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap;">
                                  Open Admin Panel
                                </a>
                              </td>`
                            : ''
                        }
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer-pad" style="padding:18px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;line-height:1.5;">
              <div>Automated notification from <strong>Taruna Technology</strong>${adminTabHint ? ` &middot; Admin &rarr; <strong>${escapeHtml(adminTabHint)}</strong>` : ''}.</div>
              <div style="margin-top:4px;color:#94a3b8;">Received at ${escapeHtml(formatTimestamp())}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildConsultationEmail(lead) {
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone);
  return {
    subject: `New Consultation Lead: ${lead.fullName}${lead.service ? ` (${lead.service})` : ''}`,
    html: buildEmailLayout({
      badge: 'New Lead · Contact / Consultation',
      badgeColor: '#9333ea',
      title: `Inquiry from ${lead.fullName}`,
      subtitle: 'A visitor submitted a consultation / contact inquiry on your website.',
      rows: [
        { label: 'Full Name', value: lead.fullName },
        {
          label: 'Email',
          value: lead.email,
          html: `<a href="mailto:${safeEmail}" style="color:#7c3aed;text-decoration:none;font-weight:600;">${safeEmail}</a>`,
        },
        {
          label: 'Phone',
          value: lead.phone,
          html: lead.phone
            ? `<a href="tel:${safePhone}" style="color:#0f172a;text-decoration:none;">${safePhone}</a>`
            : '—',
        },
        { label: 'Service', value: lead.service || 'General Inquiry' },
      ],
      messageTitle: 'Project / Inquiry Message',
      messageBody: lead.message,
      replyEmail: lead.email,
      replyName: lead.fullName,
      adminTabHint: 'Consultation Leads',
    }),
  };
}

export function buildDemoRequestEmail(demo) {
  const safeEmail = escapeHtml(demo.email);
  const safePhone = escapeHtml(demo.phone);
  return {
    subject: `New Product Demo Request: ${demo.productName} — ${demo.fullName}`,
    html: buildEmailLayout({
      badge: 'New Lead · Product Demo',
      badgeColor: '#ec4899',
      title: `Demo Request for ${demo.productName}`,
      subtitle: 'A prospective client requested a live product demonstration.',
      rows: [
        { label: 'Product', value: demo.productName },
        { label: 'Full Name', value: demo.fullName },
        { label: 'Company', value: demo.companyName || '—' },
        {
          label: 'Email',
          value: demo.email,
          html: `<a href="mailto:${safeEmail}" style="color:#7c3aed;text-decoration:none;font-weight:600;">${safeEmail}</a>`,
        },
        {
          label: 'Phone',
          value: demo.phone,
          html: `<a href="tel:${safePhone}" style="color:#0f172a;text-decoration:none;">${safePhone}</a>`,
        },
      ],
      messageTitle: 'Additional Notes',
      messageBody: demo.message,
      replyEmail: demo.email,
      replyName: demo.fullName,
      adminTabHint: 'Demo Requests',
    }),
  };
}

export function buildEducationEnrollmentEmail(enrollment) {
  const safeEmail = escapeHtml(enrollment.email);
  const safePhone = escapeHtml(enrollment.phone);
  return {
    subject: `New Course Enrollment: ${enrollment.productName} — ${enrollment.fullName}`,
    html: buildEmailLayout({
      badge: 'Education · Course Enrollment',
      badgeColor: '#8b5cf6',
      title: `${enrollment.fullName} enrolled in ${enrollment.productName}`,
      subtitle: 'A student/applicant submitted a course enrollment inquiry from the Education page.',
      rows: [
        { label: 'Course Selected', value: enrollment.productName },
        { label: 'Applicant Name', value: enrollment.fullName },
        {
          label: 'Email',
          value: enrollment.email,
          html: `<a href="mailto:${safeEmail}" style="color:#7c3aed;text-decoration:none;font-weight:600;">${safeEmail}</a>`,
        },
        {
          label: 'Phone',
          value: enrollment.phone,
          html: `<a href="tel:${safePhone}" style="color:#0f172a;text-decoration:none;">${safePhone}</a>`,
        },
      ],
      messageTitle: 'Learning Goals / Notes',
      messageBody: enrollment.message,
      replyEmail: enrollment.email,
      replyName: enrollment.fullName,
      adminTabHint: 'Demo Requests',
    }),
  };
}

export function buildCareerApplicationEmail(application) {
  const safeEmail = escapeHtml(application.email);
  const safePhone = escapeHtml(application.phone);
  const safePortfolio = escapeHtml(application.portfolioUrl || '');
  return {
    subject: `New Career Application: ${application.jobTitle} — ${application.fullName}`,
    html: buildEmailLayout({
      badge: 'Careers · New Application',
      badgeColor: '#0ea5e9',
      title: `${application.fullName} applied for ${application.jobTitle}`,
      subtitle: 'A candidate submitted a job application with their PDF resume.',
      rows: [
        { label: 'Role Applied', value: application.jobTitle },
        { label: 'Applicant Name', value: application.fullName },
        {
          label: 'Email',
          value: application.email,
          html: `<a href="mailto:${safeEmail}" style="color:#0284c7;text-decoration:none;font-weight:600;">${safeEmail}</a>`,
        },
        {
          label: 'Phone',
          value: application.phone,
          html: `<a href="tel:${safePhone}" style="color:#0f172a;text-decoration:none;">${safePhone}</a>`,
        },
        { label: 'Experience', value: application.experience || 'Not specified' },
        {
          label: 'Portfolio / LinkedIn',
          value: application.portfolioUrl,
          html: safePortfolio
            ? `<a href="${safePortfolio}" target="_blank" rel="noreferrer" style="color:#0284c7;text-decoration:none;">${safePortfolio}</a>`
            : '',
        },
        { label: 'Resume File', value: application.resumeOriginalName || 'Attached PDF' },
      ],
      messageTitle: 'Cover Letter / Note',
      messageBody: application.coverLetter,
      replyEmail: application.email,
      replyName: application.fullName,
      adminTabHint: 'Careers & Resumes',
    }),
  };
}
