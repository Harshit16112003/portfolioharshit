const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

const { getAutoReplyTemplate } = require('./emailTemplate');

// Contact Route
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        // Create Transporter
        // Note: For Gmail, you might need App Password if 2FA is on.
        const transporter = nodemailer.createTransport({
            service: 'gmail', // or use host and port
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Email to Owner
        const mailOptionsOwner = {
            from: email, // Sender address
            to: process.env.EMAIL_USER, // Your email
            subject: `New Portfolio Inquiry from ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2>New Message Received</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Message:</strong></p>
                    <blockquote style="background: #f9f9f9; padding: 15px; border-left: 4px solid #8a2be2;">${message}</blockquote>
                </div>
            `
        };

        // Auto-reply to Client with Template
        const mailOptionsClient = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Thank you for contacting me',
            html: getAutoReplyTemplate(name)
        };

        // Send Emails
        await transporter.sendMail(mailOptionsOwner);
        await transporter.sendMail(mailOptionsClient);

        res.status(200).json({ success: 'Message sent successfully' });


    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// Export for Vercel
module.exports = app;

// Only listen if not running in Vercel (serverless)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
