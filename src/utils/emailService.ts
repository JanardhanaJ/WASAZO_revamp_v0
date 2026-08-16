interface EmailData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface EmailJSResponse {
  status: number;
  text: string;
}

export class EmailService {
  private serviceId: string;
  private templateId: string;
  private publicKey: string;

  constructor(serviceId: string, templateId: string, publicKey: string) {
    this.serviceId = serviceId;
    this.templateId = templateId;
    this.publicKey = publicKey;
  }

  async sendEnquiryNotification(formData: EmailData, recipientEmail: string): Promise<boolean> {
    try {
      console.log('📧 [EMAIL DEBUG] Starting email send process...');
      console.log('📧 [EMAIL DEBUG] Recipient Email:', recipientEmail);
      console.log('📧 [EMAIL DEBUG] Form Data:', formData);

      // Using EmailJS service (free email service for client-side)
      const emailJSUrl = 'https://api.emailjs.com/api/v1.0/email/send';

      const templateParams = {
        to_email: recipientEmail,
        from_name: formData.name,
        from_email: formData.email || 'noreply@biotashuddhi.com',
        from_phone: formData.phone,
        service_type: formData.service,
        message: formData.message || 'No additional message',
        reply_to: formData.email || 'noreply@biotashuddhi.com'
      };

      const requestBody = {
        service_id: this.serviceId,
        template_id: this.templateId,
        user_id: this.publicKey,
        template_params: templateParams
      };

      console.log('📧 [EMAIL DEBUG] Sending email via EmailJS...');
      console.log('📧 [EMAIL DEBUG] Request Body:', JSON.stringify(requestBody, null, 2));

      const response = await fetch(emailJSUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      console.log('📧 [EMAIL DEBUG] Response Status:', response.status);
      console.log('📧 [EMAIL DEBUG] Response OK:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('🔴 [EMAIL ERROR] HTTP Error Response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
      }

      const result = await response.text();
      console.log('📧 [EMAIL DEBUG] API Response:', result);

      if (response.status === 200) {
        console.log('✅ [EMAIL SUCCESS] Email sent successfully!');
        return true;
      } else {
        console.error('🔴 [EMAIL ERROR] Email sending failed');
        return false;
      }
    } catch (error) {
      console.error('🔴 [EMAIL ERROR] Exception caught:', error);
      if (error instanceof Error) {
        console.error('🔴 [EMAIL ERROR] Error message:', error.message);
        console.error('🔴 [EMAIL ERROR] Error stack:', error.stack);
      }
      return false;
    }
  }

  // Create HTML email template
  private createEmailHTML(formData: EmailData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { background: #f9fafb; padding: 20px; margin: 20px 0; }
          .field { margin: 15px 0; }
          .label { font-weight: bold; color: #1f2937; }
          .value { color: #4b5563; margin-left: 10px; }
          .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🔔 New Enquiry Received - BIOTA Shuddhi</h2>
          </div>
          <div class="content">
            <div class="field">
              <span class="label">👤 Name:</span>
              <span class="value">${formData.name}</span>
            </div>
            <div class="field">
              <span class="label">📞 Phone:</span>
              <span class="value">${formData.phone}</span>
            </div>
            <div class="field">
              <span class="label">📧 Email:</span>
              <span class="value">${formData.email || 'Not provided'}</span>
            </div>
            <div class="field">
              <span class="label">🔧 Service:</span>
              <span class="value">${formData.service}</span>
            </div>
            <div class="field">
              <span class="label">💬 Message:</span>
              <div class="value">${formData.message || 'No additional message'}</div>
            </div>
          </div>
          <div class="footer">
            <p>Please contact the customer promptly.</p>
            <p>BIOTA Shuddhi - Professional Cleaning Services</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

// Configuration for Email service
export const EMAIL_CONFIG = {
  // EmailJS configuration (free service for client-side emails)
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_default',
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_default',
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  
  // Recipient email
  RECIPIENT_EMAIL: import.meta.env.VITE_RECIPIENT_EMAIL || 'ravictech@outlook.com'
};

export default EmailService;