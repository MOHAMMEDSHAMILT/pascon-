const express = require('express');
const router = express.Router();
const { sendContactMail, logWhatsAppContact } = require('../controllers/contact.controller');

// POST /api/contact - Send contact form email
router.post('/', sendContactMail);

// POST /api/contact/whatsapp - Log WhatsApp contacts (optional)
router.post('/whatsapp', logWhatsAppContact);

module.exports = router;
