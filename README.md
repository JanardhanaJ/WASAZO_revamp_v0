# WASAZO - Professional Cleaning Services

A modern, responsive website for BIOTA Shuddhi, providing professional septic tank, water sump, and swimming pool cleaning services in Bangalore.

## Features

- **Responsive Design**: Optimized for all devices
- **Service Showcase**: Detailed information about all cleaning services
- **Contact Form**: Integrated enquiry form with SMS notifications
- **SMS Integration**: Automatic SMS notifications via FAST2SMS API
- **24/7 Contact**: WhatsApp and call buttons for immediate contact

## Email Notification Setup (PRIMARY METHOD)

This website sends email notifications using **EmailJS** when customers submit enquiries. Emails are sent to **wasazocleaning@gmail.com**.

### Quick Setup (5 minutes):
1. Sign up at https://www.emailjs.com/ (free)
2. Connect your email account (ravictech@outlook.com)
3. Create an email template (see `EMAIL_SETUP_GUIDE.md` for details)
4. Update `.env` with your EmailJS credentials
5. Test the form!

**See `EMAIL_SETUP_GUIDE.md` for detailed step-by-step instructions.**

## SMS Integration (UNUSED - Kept for Reference)

The SMS notification functionality using FAST2SMS API is still in the codebase but currently disabled. Email is the primary notification method.

### Setup Instructions:

1. **Get FAST2SMS API Key**:
   - Visit [FAST2SMS](https://www.fast2sms.com/)
   - Create an account and get your API key
   - Add credits to your account for sending SMS

2. **Configure Environment Variables**:
   - Copy `.env.example` to `.env`
   - Replace `your_fast2sms_api_key_here` with your actual API key
   - Update notification phone numbers if needed

3. **Environment Variables**:
   ```
   VITE_FAST2SMS_API_KEY=your_actual_api_key_here
   VITE_NOTIFICATION_NUMBERS=9900150496,9900150594
   ```

### SMS Template

When a customer submits an enquiry, you'll receive an SMS with:
- Customer name and contact details
- Service requested
- Customer message
- Timestamp of enquiry

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Technologies Used

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling
- **FAST2SMS API** for SMS notifications

## Contact Information

- **Phone**: +91 9900150496, +91 9900150594
- **Location**: Jakkur, Bangalore
- **Services**: 24/7 Emergency Service Available