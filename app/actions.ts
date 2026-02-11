'use server';

import nodemailer from 'nodemailer';
import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export async function sendEmail(prevState: any, formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
        return { success: false, message: 'Please fill in all fields.' };
    }

    // 1. Save to Database (First priority)
    try {
        await prisma.lead.upsert({
            where: { email: email },
            update: {
                name: name,
                source: 'contact_form',
                message: message // Note: In a real app, you might want to store messages in a separate table
            },
            create: {
                email: email,
                name: name,
                source: 'contact_form',
                message: message
            }
        });
    } catch (error) {
        console.error('Database Error:', error);
        // Depending on requirements, we might still want to try sending the email even if DB fails,
        // or fail here. For now, we'll log and proceed.
    }

    // 2. Send Email via Nodemailer
    // Create a transporter using environment variables
    // In a real app, these should be set in .env.local
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    try {
        await transporter.sendMail({
            from: `"${name}" <${process.env.SMTP_USER}>`, // Sender address
            to: process.env.CONTACT_EMAIL, // List of receivers
            replyTo: email,
            subject: `New Contact Form Message from ${name}`,
            text: message,
            html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #444;">New Message from Yun Meng Ze Website</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 10px;">
            <p style="margin: 0;">${message.replace(/\n/g, '<br>')}</p>
          </div>
        </div>
      `,
        });

        return { success: true, message: 'Message sent successfully! We will get back to you soon.' };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, message: 'Failed to send message. Please try again later.' };
    }
}

export async function subscribeNewsletter(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        return { success: false, message: 'Please provide a valid email address.' };
    }

    try {
        await prisma.lead.upsert({
            where: { email: email },
            update: { source: 'newsletter' }, // Logic: If they exist, update source or keep existing? Let's just update for now or do nothing.
            create: {
                email: email,
                source: 'newsletter'
            }
        });
        return { success: true, message: 'Thank you for subscribing!' };
    } catch (error) {
        console.error('Newsletter Subscription Error:', error);
        return { success: false, message: 'Something went wrong. Please try again.' };
    }
}
