"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendEmail(formData) {
  try {
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const message = formData.get("message");

    // Basic validation
    if (!firstName || !email || !message) {
      return { success: false, error: "Missing required fields." };
    }

    if (!process.env.RESEND_API_KEY) {
      return { success: false, error: "Email service is not configured yet." };
    }

    const safeFirstName = escapeHtml(firstName);
    const safeLastName = escapeHtml(lastName);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeService = escapeHtml(service || "General inquiry");
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
    const fullName = [safeFirstName, safeLastName].filter(Boolean).join(" ");

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "dakotaking92@gmail.com",
      subject: "New Portfolio Contact Submission",
      html: `
        <div style="margin:0;padding:32px 16px;background-color:#091321;font-family:Arial,Helvetica,sans-serif;color:#f7f1e6;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#091321">
            <tr>
              <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#102038" style="max-width:640px;margin:0 auto;border:1px solid #263850;border-radius:20px;background-color:#102038;">
            <tr>
              <td bgcolor="#102038" background="https://www.dakotavking.com/assets/email-triangle-pattern.svg" style="padding:28px 32px 24px;border-bottom:1px solid #263850;background-color:#102038;background-image:url('https://www.dakotavking.com/assets/email-triangle-pattern.svg');background-position:top left;background-repeat:repeat;">
                <a href="https://www.dakotavking.com" style="display:inline-block;text-decoration:none;">
                  <img
                    src="https://www.dakotavking.com/assets/king-crown-white.png"
                    width="190"
                    height="49"
                    alt="Dakota King — Designer and Developer"
                    style="display:block;width:190px;height:auto;max-width:100%;border:0;"
                  />
                </a>
                <p style="margin:22px 0 8px;color:#fbbf24;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
                  Website inquiry
                </p>
                <h1 style="margin:0;color:#f7f1e6;font-size:26px;line-height:1.3;font-weight:700;">
                  New project inquiry
                </h1>
                <p style="margin:10px 0 0;color:#b7c3d9;font-size:15px;line-height:1.7;">
                  ${fullName || "A visitor"} sent a message through your portfolio.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 12px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #263850;">
                      <p style="margin:0 0 5px;color:#fbbf24;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Name</p>
                      <p style="margin:0;color:#f7f1e6;font-size:16px;line-height:1.5;">${fullName || safeFirstName}</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #263850;">
                      <p style="margin:0 0 5px;color:#fbbf24;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Email</p>
                      <p style="margin:0;color:#f7f1e6;font-size:16px;line-height:1.5;">${safeEmail}</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;border-bottom:1px solid #263850;">
                      <p style="margin:0 0 5px;color:#fbbf24;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Phone</p>
                      <p style="margin:0;color:#f7f1e6;font-size:16px;line-height:1.5;">${safePhone}</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;">
                      <p style="margin:0 0 5px;color:#fbbf24;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Service</p>
                      <p style="margin:0;color:#f7f1e6;font-size:16px;line-height:1.5;">${safeService}</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 32px 28px;">
                <div style="padding:20px;border-left:3px solid #fbbf24;border-radius:4px 14px 14px 4px;background-color:#0b1728;">
                  <p style="margin:0 0 10px;color:#fbbf24;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
                    Project message
                  </p>
                  <p style="margin:0;color:#f7f1e6;font-size:15px;line-height:1.8;">
                    ${safeMessage}
                  </p>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td align="center" bgcolor="#fbbf24" style="border-radius:999px;">
                      <a href="mailto:${safeEmail}" style="display:inline-block;padding:14px 22px;border:1px solid #fbbf24;border-radius:999px;background-color:#fbbf24;color:#08111f;font-size:14px;font-weight:700;text-decoration:none;">
                        Reply to ${safeFirstName}
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;border-top:1px solid #263850;color:#b7c3d9;font-size:12px;line-height:1.6;">
                Sent from the
                <a href="https://www.dakotavking.com" style="color:#fbbf24;font-weight:700;text-decoration:none;">
                  Dakota King portfolio
                </a>
              </td>
            </tr>
                </table>
              </td>
            </tr>
          </table>
        </div>
      `,
    });

    return { success: true };

  } catch (error) {
    console.error("Email error:", error);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}
