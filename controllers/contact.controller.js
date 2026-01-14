const transporter = require('../config/mailer');

// Email sending function
exports.sendContactMail = async (req, res) => {
  const { name, email, phone, service, message } = req.body;

  // Validation
  if (!name || !email || !phone || !service || !message) {
    return res.status(400).json({ 
      message: 'All fields are required. Please fill out the complete form.' 
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      message: 'Please provide a valid email address.' 
    });
  }

  try {
    // Email to company (PASCON)
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      replyTo: email,
      to: process.env.EMAIL_USER,
      subject: `New PASCON Enquiry - ${service}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1f2937 0%, #374151 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .header h1 { margin: 0; font-size: 28px; }
            .content { background: #f9fafb; padding: 30px; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #16a34a; margin-bottom: 5px; }
            .value { background: white; padding: 10px; border-radius: 5px; border-left: 3px solid #16a34a; }
            .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>PASCON</h1>
              <p style="margin: 5px 0 0 0; opacity: 0.9;">New Contact Enquiry</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Name:</div>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${email}</div>
              </div>
              <div class="field">
                <div class="label">Phone:</div>
                <div class="value">${phone}</div>
              </div>
              <div class="field">
                <div class="label">Service Interested:</div>
                <div class="value">${service.charAt(0).toUpperCase() + service.slice(1)}</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="value">${message}</div>
              </div>
            </div>
            <div class="footer">
              <p>&copy; 2026 PASCON. All Rights Reserved.</p>
              <p style="margin: 5px 0 0 0;">Construction • Architecture • Interior Design</p>
            </div>
          </div>
        </body>
        </html>
      `
    });

    // Auto-reply email to customer
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting PASCON',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1f2937 0%, #374151 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .header h1 { margin: 0; font-size: 28px; }
            .content { background: #f9fafb; padding: 30px; }
            .message { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
            .footer { background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; border-radius: 0 0 10px 10px; font-size: 14px; }
            .btn { display: inline-block; padding: 12px 30px; background: #16a34a; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>PASCON</h1>
              <p style="margin: 5px 0 0 0; opacity: 0.9;">Construction • Architecture • Interior Design</p>
            </div>
            <div class="content">
              <h2 style="color: #1f2937; margin-top: 0;">Dear ${name},</h2>
              <div class="message">
                <p>Thank you for reaching out to PASCON! We have received your enquiry regarding <strong>${service.charAt(0).toUpperCase() + service.slice(1)}</strong> services.</p>
                <p>Our team will review your message and get back to you within 24-48 hours.</p>
                <p>In the meantime, feel free to explore our services or contact us directly:</p>
                <ul style="color: #6b7280;">
                  <li>Phone: +1 234 567 8900</li>
                  <li>Email: info@pascon.com</li>
                  <li>WhatsApp: Available on our website</li>
                </ul>
              </div>
              <p style="color: #6b7280; margin-bottom: 0;">Best regards,<br><strong style="color: #1f2937;">The PASCON Team</strong></p>
            </div>
            <div class="footer">
              <p>&copy; 2026 PASCON. All Rights Reserved.</p>
              <p style="margin: 5px 0 0 0;">Building dreams, designing futures.</p>
            </div>
          </div>
        </body>
        </html>
      `
    });

    res.status(200).json({ 
      message: 'Message sent successfully! Check your email for confirmation.' 
    });
  } catch (err) {
    console.error('Email error:', err);
    res.status(500).json({ 
      message: 'Failed to send message. Please try again or contact us directly.' 
    });
  }
};

// WhatsApp integration endpoint (optional - for logging or tracking)
exports.logWhatsAppContact = async (req, res) => {
  const { name, phone } = req.body;
  
  try {
    // You can log WhatsApp contacts to a database here
    console.log(`WhatsApp contact initiated: ${name} - ${phone}`);
    res.status(200).json({ message: 'WhatsApp contact logged' });
  } catch (err) {
    console.error('WhatsApp logging error:', err);
    res.status(500).json({ message: 'Failed to log contact' });
  }
};
