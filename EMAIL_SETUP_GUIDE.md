# Email Notification Setup Guide

The application now uses **EmailJS** to send email notifications when customers submit enquiries. This is a free service that allows sending emails directly from the browser.

## Quick Setup (5 minutes)

### Step 1: Create EmailJS Account

1. Go to https://www.emailjs.com/
2. Click **"Sign Up"** (it's free!)
3. Verify your email address

### Step 2: Add Email Service

1. In EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended for personal)
   - **Outlook** (for ravictech@outlook.com)
   - Or any other provider
4. Connect your email account (wasazocleaning@gmail.com)
5. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template

1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. Use this template:

**Template Name:** `enquiry_notification`

**Subject:** `🔔 New Enquiry from {{from_name}} - WASAZO`

**Content (HTML):**
```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #2563eb; color: white; padding: 20px; text-align: center; border-radius: 8px; }
    .content { background: #f9fafb; padding: 20px; margin: 20px 0; border-radius: 8px; }
    .field { margin: 15px 0; padding: 10px; background: white; border-radius: 4px; }
    .label { font-weight: bold; color: #1f2937; }
    .value { color: #4b5563; margin-left: 10px; }
    .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>🔔 New Enquiry Received</h2>
      <p>WASAZO - Professional Cleaning Services</p>
    </div>
    <div class="content">
      <div class="field">
        <span class="label">👤 Customer Name:</span>
        <span class="value">{{from_name}}</span>
      </div>
      <div class="field">
        <span class="label">📞 Phone Number:</span>
        <span class="value">{{from_phone}}</span>
      </div>
      <div class="field">
        <span class="label">📧 Email Address:</span>
        <span class="value">{{from_email}}</span>
      </div>
      <div class="field">
        <span class="label">🔧 Service Requested:</span>
        <span class="value">{{service_type}}</span>
      </div>
      <div class="field">
        <span class="label">💬 Customer Message:</span>
        <div class="value">{{message}}</div>
      </div>
    </div>
    <div class="footer">
      <p><strong>Action Required:</strong> Please contact the customer promptly.</p>
      <p>This is an automated notification from your website contact form.</p>
    </div>
  </div>
</body>
</html>
```

4. Set **To Email:** `{{to_email}}`
5. Set **Reply To:** `{{reply_to}}`
6. Click **Save**
7. Copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key

1. Go to **"Account"** → **"General"**
2. Find your **Public Key** (e.g., `AbCdEfGhIjKlMnOp`)
3. Copy it

### Step 5: Update .env File

Open your `.env` file and add these lines:

```env
# Email Configuration (PRIMARY NOTIFICATION METHOD)
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_vcuz7uv
VITE_EMAILJS_PUBLIC_KEY=AbCdEfGhIjKlMnOp
VITE_RECIPIENT_EMAIL=ravictech@outlook.com
```

Replace the values with your actual:
- Service ID from Step 2
- Template ID from Step 3
- Public Key from Step 4

### Step 6: Test It!

1. Save the `.env` file
2. The dev server will auto-restart
3. Refresh your browser (http://localhost:5173)
4. Fill out the contact form and submit
5. Check your email at **wasazocleaning@gmail.com** - you should receive the enquiry notification!

## Troubleshooting

### Email not received?
- Check EmailJS dashboard → "Email History" to see if email was sent
- Check your spam/junk folder
- Verify the recipient email in `.env` is correct
- Make sure you verified your email service in EmailJS

### "EmailJS not configured" warning?
- Double-check all three values in `.env` are correct
- Make sure there are no extra spaces
- Restart the dev server after changing `.env`

### Free Tier Limits
- EmailJS free tier: **200 emails/month**
- More than enough for a small business website
- Upgrade to paid plan if you need more

## Alternative: Fallback Mode

If you don't want to set up EmailJS right now, the form will still work! It will:
- Show a success message to the user
- Log the enquiry data in browser console
- You can collect enquiries manually

Just leave the `VITE_EMAILJS_PUBLIC_KEY` empty in `.env` file.

## SMS Code (Unused)

The SMS integration code using FAST2SMS is still in the repository at:
- `src/utils/smsService.ts`
- `src/hooks/UseEnquiryForm.ts`
- `src/components/EnquiryForm.tsx`

You can switch back to SMS anytime by:
1. Uncommenting the SMS import in `App.tsx`
2. Replacing email logic with SMS logic
3. Using a valid FAST2SMS API key

---

**Need Help?** Check the EmailJS documentation: https://www.emailjs.com/docs/