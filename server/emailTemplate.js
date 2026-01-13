const getAutoReplyTemplate = (name) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Thank You</title>
    <style>
        body { margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #0d0d0d; color: #ffffff; }
        .container { max-width: 600px; margin: 0 auto; background-color: #1a1a1a; }
        .header { background-color: #1a1a1a; padding: 40px 20px; text-align: center; border-bottom: 2px solid #8a2be2; }
        .content { padding: 40px 30px; text-align: center; }
        .footer { background-color: #000000; padding: 20px; text-align: center; font-size: 12px; color: #666; }
        .btn { display: inline-block; padding: 12px 24px; background-color: #8a2be2; color: #ffffff; text-decoration: none; border-radius: 4px; font-weight: bold; margin-top: 20px; }
        .features { display: flex; flex-wrap: wrap; justify-content: space-between; padding: 20px; text-align: left; }
        .feature-item { width: 100%; margin-bottom: 20px; display: flex; align-items: flex-start; }
        .icon { width: 40px; margin-right: 15px; font-size: 24px; color: #8a2be2; }
        h1 { color: #8a2be2; margin-bottom: 10px; }
        h2 { color: #ffffff; font-size: 18px; margin-bottom: 5px; }
        p { line-height: 1.6; color: #cccccc; margin-bottom: 20px; }
        .highlight { color: #ff4d4d; font-weight: bold; }
        
        @media screen and (min-width: 600px) {
            .feature-item { width: 48%; }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header Section -->
        <div class="header">
            <!-- You can add a logo image here if you have one hosted -->
            <div style="font-size: 24px; font-weight: bold; color: #8a2be2;">Harshit Bhorgade</div>
        </div>

        <!-- Main Message -->
        <div class="content">
            <h1 style="font-size: 36px;">HELLO 👋</h1>
            <h2>Hello ${name},</h2>
            <p>
                Thank you for reaching out through my portfolio. I truly appreciate your interest! 
                Your message has been received, and I will get back to you within <span class="highlight">24-48 hours</span>.
            </p>
            <p>
                Feel free to explore my work and connect with me. I'm always excited to discuss new opportunities and collaborations!
            </p>
            <a href="http://localhost:5173" class="btn">View Portfolio</a>
        </div>

        <!-- What I Offer Section (Simplified visualization of the screenshot) -->
        <div style="background-color: #0d0d0d; padding: 30px 20px;">
            <h3 style="color: #ffffff; border-bottom: 1px solid #333; padding-bottom: 15px; margin-bottom: 25px;">What I Offer</h3>
            
            <div class="feature-item">
                <div class="icon">💻</div>
                <div>
                    <h4 style="margin: 0 0 5px 0; color: #ffd700;">Full Stack Development</h4>
                    <p style="font-size: 13px; margin: 0;">End-to-end web apps with React & Node.js.</p>
                </div>
            </div>

            <div class="feature-item">
                <div class="icon">📱</div>
                <div>
                    <h4 style="margin: 0 0 5px 0; color: #ffd700;">Mobile Development</h4>
                    <p style="font-size: 13px; margin: 0;">Responsive mobile solutions.</p>
                </div>
            </div>
             <div class="feature-item">
                <div class="icon">🎨</div>
                <div>
                    <h4 style="margin: 0 0 5px 0; color: #ffd700;">UI/UX Design</h4>
                    <p style="font-size: 13px; margin: 0;">User-centered modern interfaces.</p>
                </div>
            </div>
        </div>

        <!-- Connect Section -->
        <div style="background-color: #ff0000; padding: 30px 20px; text-align: center; color: #ffffff;">
            <h2 style="margin: 0; font-size: 24px; text-transform: uppercase;">Let's Connect</h2>
            <p style="margin: 10px 0 20px;">Follow me for updates and insights</p>
            
            <div style="display: flex; justify-content: center; gap: 15px;">
                <!-- Social Icons (Using standard placeholders, replace with actual hosted images for production) -->
                <a href="#" style="text-decoration: none;"><img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" width="32" style="background: white; border-radius: 50%;"></a>
                <a href="#" style="text-decoration: none;"><img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" width="32" style="background: white; border-radius: 5px;"></a>
                <a href="#" style="text-decoration: none;"><img src="https://cdn-icons-png.flaticon.com/512/5968/5968534.png" alt="Gmail" width="32" style="background: white; border-radius: 5px;"></a>
                <a href="#" style="text-decoration: none;"><img src="https://cdn-icons-png.flaticon.com/512/3670/3670051.png" alt="WhatsApp" width="32" style="background: white; border-radius: 5px;"></a>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer" style="background-color: #000000; color: #ffffff; padding: 30px 20px; text-align: center;">
            <h3 style="margin: 0 0 5px; font-size: 18px;">Harshit Bhorgade</h3>
            <p style="margin: 0 0 20px; font-size: 14px; color: #cccccc;">Developer | Software Engineer</p>
            
            <p style="font-size: 11px; color: #888888; line-height: 1.4; margin-bottom: 20px;">
                This is an automated response. I will review your message and respond shortly. Please do not reply directly to this email.
            </p>
            
            <p style="font-size: 12px; margin: 0;">&copy; ${new Date().getFullYear()} Harshit Bhorgade. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

module.exports = { getAutoReplyTemplate };
