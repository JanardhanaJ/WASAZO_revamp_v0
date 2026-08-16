import { useState } from 'react';
import SMSService, { SMS_CONFIG } from '../utils/smsService';

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface UseEnquiryFormReturn {
  formData: FormData;
  isSubmitting: boolean;
  submitStatus: 'idle' | 'success' | 'error';
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
}

export const useEnquiryForm = (): UseEnquiryFormReturn => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      message: ''
    });
    setSubmitStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Validate required fields
      if (!formData.name.trim() || !formData.phone.trim() || !formData.service) {
        throw new Error('Please fill in all required fields');
      }

      // Validate phone number format (basic validation)
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(formData.phone.replace(/\D/g, '').slice(-10))) {
        throw new Error('Please enter a valid 10-digit phone number');
      }

      // Initialize SMS service
      const smsService = new SMSService(SMS_CONFIG.API_KEY);

      // Send SMS notifications to all configured numbers
      const smsPromises = SMS_CONFIG.NOTIFICATION_NUMBERS.map(number => 
        smsService.sendEnquiryNotification(formData, number)
      );

      // Wait for all SMS notifications to be sent
      const smsResults = await Promise.allSettled(smsPromises);
      
      // Check if at least one SMS was sent successfully
      const successfulSMS = smsResults.some(result => 
        result.status === 'fulfilled' && result.value === true
      );

      if (successfulSMS) {
        setSubmitStatus('success');
        
        // Optional: Also try to send WhatsApp notification
        try {
          await smsService.sendWhatsAppNotification(formData, SMS_CONFIG.NOTIFICATION_NUMBERS[0]);
        } catch (whatsappError) {
          console.log('WhatsApp notification failed, but SMS was successful');
        }
        
        // Reset form after successful submission
        setTimeout(() => {
          resetForm();
        }, 3000);
      } else {
        throw new Error('Failed to send notification. Please try again or call us directly.');
      }

    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    isSubmitting,
    submitStatus,
    handleInputChange,
    handleSubmit,
    resetForm
  };
};