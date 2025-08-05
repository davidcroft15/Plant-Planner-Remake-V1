import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { ContactFormData } from '@/types';

// Email configuration - in production, use environment variables
const EMAIL_CONFIG = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || 'your-email@gmail.com',
    pass: process.env.SMTP_PASS || 'your-app-password',
  },
};

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'hello@plantplanner.com';

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();
    const { name, email, message, newsletter } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // In development, just log the message instead of sending email
    if (process.env.NODE_ENV === 'development') {
      console.log('Contact form submission:', {
        name,
        email,
        message,
        newsletter,
        timestamp: new Date().toISOString(),
      });

      // Simulate email sending delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      return NextResponse.json(
        { message: 'Message sent successfully (development mode)' },
        { status: 200 }
      );
    }

    // Create transporter for sending emails
    const transporter = nodemailer.createTransport(EMAIL_CONFIG);

    // Email content
    const mailOptions = {
      from: `"Plant Planner Contact" <${EMAIL_CONFIG.auth.user}>`,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #16a34a;">New Contact Form Submission</h2>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #334155;">Contact Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Newsletter Subscription:</strong> ${newsletter ? 'Yes' : 'No'}</p>
          </div>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px;">
            <h3 style="margin-top: 0; color: #334155;">Message</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #dcfce7; border-radius: 8px;">
            <p style="margin: 0; color: #15803d; font-size: 14px;">
              This message was sent from the Plant Planner contact form at ${new Date().toLocaleString()}.
            </p>
          </div>
        </div>
      `,
      text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Newsletter: ${newsletter ? 'Yes' : 'No'}

Message:
${message}

Sent from Plant Planner contact form at ${new Date().toLocaleString()}
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Send confirmation email to user
    const confirmationOptions = {
      from: `"Plant Planner" <${EMAIL_CONFIG.auth.user}>`,
      to: email,
      subject: 'Thank you for contacting Plant Planner',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #16a34a;">Thank you for your message!</h2>
          
          <p>Hi ${name},</p>
          
          <p>Thank you for reaching out to Plant Planner. We've received your message and will get back to you within 24 hours.</p>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #334155;">Your Message</h3>
            <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
          
          <p>In the meantime, feel free to explore our <a href="https://plantplanner.com/features" style="color: #16a34a;">features</a> or check out our <a href="https://plantplanner.com/pricing" style="color: #16a34a;">pricing plans</a>.</p>
          
          <p>Best regards,<br>The Plant Planner Team</p>
          
          <div style="margin-top: 30px; padding: 15px; background-color: #dcfce7; border-radius: 8px;">
            <p style="margin: 0; color: #15803d; font-size: 14px;">
              This is an automated confirmation email. Please do not reply to this message.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(confirmationOptions);

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}