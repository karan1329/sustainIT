// API Base URL. Set VITE_CONTACT_API_BASE_URL at build time to point at a non-DEV stage.
const API_BASE_URL =
  import.meta.env.VITE_CONTACT_API_BASE_URL ||
  'https://zof1f6htj7.execute-api.ap-south-1.amazonaws.com/DEV/birchlogic-website';

// Interface for contact form data
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  'cf-turnstile-response'?: string;
}

const ENDPOINTS = {
  CONTACT_US: `${API_BASE_URL}/v1/contact-us`,
}

// Contact form API service
export const contactService = {
  submitContactForm: async (formData: ContactFormData, turnstileToken?: string): Promise<Response> => {
    const body = {
      ...formData,
      ...(turnstileToken ? { 'cf-turnstile-response': turnstileToken } : {}),
    };
    const response = await fetch(ENDPOINTS.CONTACT_US, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error('Failed to submit contact form');
    }

    return response;
  },
}; 