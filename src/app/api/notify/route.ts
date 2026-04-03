import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { response } = await request.json();

    // Nodemailer configuration
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD, // Use Gmail App Password, not normal password
      },
    });

    const isYes = response === 'Yes';
    const emailSubject = isYes ? 'She said YES! ❤️' : 'She actually said NO 😢';
    const emailHtml = `
      <div style="font-family: sans-serif; text-align: center; padding: 20px;">
        <h2 style="color: ${isYes ? '#ff4d79' : '#555'};">
          ${isYes ? 'YAY! 🎉' : 'Oh no... 💔'}
        </h2>
        <p style="font-size: 18px;">
          The user has responded to your Valentine's proposal.
        </p>
        <p style="font-size: 24px; font-weight: bold;">
          Response: ${response}
        </p>
      </div>
    `;

    // Send the email
    await transporter.sendMail({
      from: `"Valentine App" <${process.env.SMTP_EMAIL}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_EMAIL, // Send to yourself
      subject: emailSubject,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Email Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: `Failed to send email: ${errorMessage}` }, { status: 500 });
  }
}
