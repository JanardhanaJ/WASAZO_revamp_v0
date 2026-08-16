interface SMSData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface Fast2SMSResponse {
  return: boolean;
  request_id: string;
  message: string[];
}

export class SMSService {
  private apiKey: string;
  private baseUrl: string = 'https://www.fast2sms.com/dev/bulkV2';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async sendEnquiryNotification(formData: SMSData, recipientNumber: string): Promise<boolean> {
    try {
      // Create the SMS message template
      const smsMessage = this.createSMSTemplate(formData);

      const requestBody = {
        route: 'q',     // Quick route for transactional messages
        message: smsMessage,
        language: 'english',
        flash: 0,
        numbers: recipientNumber
      };

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'authorization': this.apiKey
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: Fast2SMSResponse = await response.json();
      
      if (result.return) {
        console.log('SMS sent successfully:', result.request_id);
        return true;
      } else {
        console.error('SMS sending failed:', result.message);
        return false;
      }
    } catch (error) {
      console.error('Error sending SMS:', error);
      return false;
    }
  }

  private createSMSTemplate(formData: SMSData): string {
    return `🔔 NEW ENQUIRY RECEIVED!

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email || 'Not provided'}
🔧 Service: ${formData.service}
💬 Message: ${formData.message || 'No additional message'}

Please contact the customer promptly.

- H2O Support Team`;
  }

  // Alternative method for sending via WhatsApp Business API (if available)
  async sendWhatsAppNotification(formData: SMSData, recipientNumber: string): Promise<boolean> {
    try {
      const whatsappMessage = this.createWhatsAppTemplate(formData);

      const requestBody = {
        route: 'wa', // WhatsApp route
        message: whatsappMessage,
        numbers: recipientNumber
      };

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          authorization: this.apiKey
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: Fast2SMSResponse = await response.json();
      return result.return;
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      return false;
    }
  }

  private createWhatsAppTemplate(formData: SMSData): string {
    return `*🔔 NEW ENQUIRY - WASAZO SUPPORT*

*Customer Details:*
👤 *Name:* ${formData.name}
📞 *Phone:* ${formData.phone}
📧 *Email:* ${formData.email || 'Not provided'}

*Service Required:*
🔧 ${formData.service}

*Message:*
💬 ${formData.message || 'No additional message'}

_Please contact the customer promptly for follow-up._

*Wasazo Support Team*`;
  }
}

// Configuration for SMS service
export const SMS_CONFIG = {
  // You need to replace this with your actual FAST2SMS API key
  // In a Vite/browser environment use import.meta.env instead of process.env
  API_KEY: (import.meta.env.VITE_FAST2SMS_API_KEY as string | undefined) ?? 'beqiMw179UsufrtBz4ojxJAOkp3Q6CGE85aN2ydPmhZgLDcvnlE5YRbJAohIakwgWrme3x7UvMFVf9zH',
  // Phone numbers to receive notifications (your business numbers)
  NOTIFICATION_NUMBERS: [
    '9581302244'   // Primary number
    //'9900150496', // Primary number
    //'9900150594'  // Secondary number
  ]
};

export default SMSService;