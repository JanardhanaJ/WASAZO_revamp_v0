require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: '127.0.0.1',
  port: 3306,
  user: 'u841106049_wasazo_db_user',
  password: 'Jana@5262',
  database: 'u841106049_wasazo_db',
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
  } else {
    console.log('Connected to MySQL database.');
  }
});
// API endpoint to handle inquiry form submissions
app.post('/api/inquiry', (req, res) => {
  const { name, phone, email, service, message } = req.body;
  const sql = `INSERT INTO wasazo_inquiry_info (full_name, phone_number, email_id, services, Message) VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [name, phone, email, service, message], (err, result) => {
    if (err) {
      console.error('Insert error:', err);
      return res.status(500).json({ success: false, error: 'Database error' });
    }
    res.json({ success: true, id: result.insertId });
  });
});

// Send SMS via Fast2SMS
app.post('/api/send-sms', async (req, res) => {
  const { message, numbers } = req.body;
  const response = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      'authorization': process.env.FAST2SMS_API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      route: 'q',
      message,
      language: 'english',
      flash: 0,
      numbers
    })
  });
  const data = await response.json();
  res.json(data);
});

// Send WhatsApp via Meta API
app.post('/api/send-whatsapp', async (req, res) => {
  const { to, templateName, params } = req.body;
  const url = `https://graph.facebook.com/v19.0/${process.env.PHONE_NUMBER_ID}/messages`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: templateName,
        language: { code: 'en_US' },
        components: [
          {
            type: 'body',
            parameters: params.map(text => ({ type: 'text', text }))
          }
        ]
      }
    })
  });
  const data = await response.json();
  res.json(data);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));