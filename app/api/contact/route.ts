import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, message, name, subject } = body;

    if (!email || !message) {
      return NextResponse.json(
        { error: "Email and message are required." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.SMTP_PORT || "465", 10);
    const secure = process.env.SMTP_SECURE === "true" || port === 465;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");
    const receiver = process.env.CONTACT_RECEIVER_EMAIL || "hovietanh147@gmail.com";

    if (!user || !pass) {
      return NextResponse.json(
        { error: "SMTP credentials are not configured on server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const emailSubject = subject || `[Portfolio Dispatch] New Message from ${name || email}`;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body {
              background-color: #030712;
              color: #f3f4f6;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
              padding: 24px;
              margin: 0;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #0f172a;
              border: 1px solid rgba(16, 185, 129, 0.3);
              border-radius: 16px;
              padding: 28px;
              box-shadow: 0 10px 25px rgba(0,0,0,0.5);
            }
            .badge {
              display: inline-block;
              padding: 4px 12px;
              background-color: rgba(16, 185, 129, 0.15);
              border: 1px solid rgba(16, 185, 129, 0.4);
              color: #34d399;
              font-size: 11px;
              font-family: monospace;
              border-radius: 9999px;
              font-weight: 700;
              margin-bottom: 16px;
            }
            h2 {
              color: #ffffff;
              font-size: 20px;
              margin: 0 0 16px 0;
              font-weight: 700;
            }
            .info-table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
            }
            .info-table td {
              padding: 8px 0;
              border-bottom: 1px solid rgba(255,255,255,0.08);
              font-size: 13px;
            }
            .label {
              color: #9ca3af;
              width: 120px;
              font-family: monospace;
            }
            .value {
              color: #ffffff;
              font-weight: 600;
            }
            .message-box {
              background-color: #030712;
              border: 1px solid rgba(255,255,255,0.1);
              border-radius: 12px;
              padding: 16px;
              margin-top: 16px;
              font-size: 14px;
              line-height: 1.6;
              color: #e5e7eb;
              white-space: pre-wrap;
            }
            .footer {
              margin-top: 24px;
              padding-top: 16px;
              border-top: 1px solid rgba(255,255,255,0.08);
              font-size: 11px;
              color: #6b7280;
              text-align: center;
              font-family: monospace;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="badge">⚡ INCOMING PORTFOLIO DISPATCH</div>
            <h2>New Incident / Collaboration Request</h2>

            <table class="info-table">
              <tr>
                <td class="label">Sender Email:</td>
                <td class="value"><a href="mailto:${email}" style="color: #10b981; text-decoration: none;">${email}</a></td>
              </tr>
              ${name ? `<tr><td class="label">Sender Name:</td><td class="value">${name}</td></tr>` : ""}
              <tr>
                <td class="label">Timestamp:</td>
                <td class="value">${new Date().toUTCString()}</td>
              </tr>
            </table>

            <div style="font-size: 12px; font-family: monospace; color: #9ca3af; margin-bottom: 4px;">MESSAGE CONTENT:</div>
            <div class="message-box">${message}</div>

            <div class="footer">
              Dispatched automatically from AndyAnh174 DevOps Portfolio Control Plane
            </div>
          </div>
        </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"Portfolio Dispatch" <${user}>`,
      to: receiver,
      replyTo: email,
      subject: emailSubject,
      text: `From: ${email}\n\nMessage:\n${message}`,
      html: htmlContent,
    });

    return NextResponse.json({
      success: true,
      message: "Incident dispatch transmitted to Andy Anh's inbox successfully!",
    });
  } catch (error: any) {
    console.error("Failed to send email via SMTP:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to transmit dispatch message." },
      { status: 500 }
    );
  }
}
