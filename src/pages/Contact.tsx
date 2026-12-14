import { tr } from '../i18n';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TurnstileWidget from '../components/TurnstileWidget';
import { contactService, ContactFormData } from '../services/contactService';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({
    type: null,
    message: "",
  });

  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState<string | null>(null);
  // Turnstile tokens are single-use, so the widget is reset after every submit attempt
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTurnstileError(null);
    if (!turnstileToken) {
      setTurnstileError(tr("Please verify you are human."));
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      await contactService.submitContactForm(formData, turnstileToken);
      setSubmitStatus({
        type: "success",
        message: tr("Thank you for your message. We'll get back to you soon.")
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        subject: "",
        message: "",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message: tr("Failed to submit the form. Please try again later.")
      });
    } finally {
      setIsSubmitting(false);
      setTurnstileToken(null);
      setTurnstileResetKey(key => key + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#1C1C1C] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-[#28A462]/10 text-[#28A462] px-4 py-1 rounded-full text-sm font-medium mb-4"
          >
            {tr("Contact Us")}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500
            }}
          >
            {tr("Get in Touch")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: 'Manrope',
              fontWeight: 500
            }}
          >
            {tr("Have questions about our solutions? We're here to help you build a more sustainable future. You can also write to")} <a href="mailto:hi@birchlogic.com" className="text-[#28A462] underline underline-offset-4">hi@birchlogic.com</a>.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                  {tr("First Name *")}
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#141414] border border-gray-800 rounded-lg focus:outline-none focus:border-[#28A462] text-white"
                  placeholder={tr("Enter your first name")}
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                  {tr("Last Name *")}
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#141414] border border-gray-800 rounded-lg focus:outline-none focus:border-[#28A462] text-white"
                  placeholder={tr("Enter your last name")}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                {tr("Email Address *")}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-[#141414] border border-gray-800 rounded-lg focus:outline-none focus:border-[#28A462] text-white"
                placeholder={tr("Enter your email address")}
              />
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                {tr("Company Name *")}
              </label>
              <input
                type="text"
                id="company"
                name="company"
                required
                value={formData.company}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-[#141414] border border-gray-800 rounded-lg focus:outline-none focus:border-[#28A462] text-white"
                placeholder={tr("Enter your company name")}
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                {tr("Subject *")}
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-[#141414] border border-gray-800 rounded-lg focus:outline-none focus:border-[#28A462] text-white"
                placeholder={tr("Enter the subject")}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                {tr("Message *")}
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleInputChange}
                rows={6}
                className="w-full px-4 py-3 bg-[#141414] border border-gray-800 rounded-lg focus:outline-none focus:border-[#28A462] text-white resize-none"
                placeholder={tr("Enter your message")}
              />
            </div>

            <div>
              <div className="flex justify-center w-full">
                <TurnstileWidget
                  sitekey="0x4AAAAAABfMXKf2YCDNKBAb"
                  onVerify={setTurnstileToken}
                  resetKey={turnstileResetKey}
                  className="w-full max-w-lg rounded-lg mb-2"
                />
              </div>
              {turnstileError && (
                <div className="text-red-500 text-sm text-center mt-2">{turnstileError}</div>
              )}
            </div>

            {submitStatus.type && (
              <div
                className={`text-center p-4 rounded-lg ${
                  submitStatus.type === "success" ? "bg-green-900/50 text-green-400" : "bg-red-900/50 text-red-400"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-8 py-4 bg-[#28A462] text-white rounded-full font-medium text-lg hover:bg-[#228B54] transition-colors ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? tr("Sending...") : tr("Send Message")}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact; 