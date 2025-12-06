'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import siteConfig from '@/data/site.json';
import type { ApplicationPayload } from '@/types';

export default function ApplicationForm() {
  const [formData, setFormData] = useState<ApplicationPayload>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    brokerage: '',
    licenseNumber: '',
    yearsExperience: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationPayload, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateField = (name: keyof ApplicationPayload, value: string): string => {
    switch (name) {
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
        return '';
      case 'phone':
        if (!value) return 'Phone is required';
        if (!/^[\d\s\-\(\)]+$/.test(value)) return 'Invalid phone format';
        return '';
      case 'firstName':
      case 'lastName':
      case 'brokerage':
      case 'licenseNumber':
      case 'yearsExperience':
        if (!value.trim()) return `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof ApplicationPayload]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const error = validateField(name as keyof ApplicationPayload, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Partial<Record<keyof ApplicationPayload, string>> = {};
    (Object.keys(formData) as Array<keyof ApplicationPayload>).forEach((key) => {
      if (key !== 'message') {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Save to localStorage
      const applications = JSON.parse(localStorage.getItem('vlands_applications') || '[]');
      applications.push({ ...formData, submittedAt: new Date().toISOString() });
      localStorage.setItem('vlands_applications', JSON.stringify(applications));

      // POST to API
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Submission failed');

      setSubmitStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        brokerage: '',
        licenseNumber: '',
        yearsExperience: '',
        message: '',
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-background-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 px-4"
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              background: 'linear-gradient(90deg, #ffffff, #14b8a6, #ffffff)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Become a Vlands Partner
          </motion.h2>
          <p className="text-lg sm:text-xl text-gray-400">
            Join our network of successful real estate agents and unlock premium opportunities
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-background-light rounded-2xl p-6 sm:p-8 border border-background-lighter hover:border-primary-700/50 transition-all duration-300"
        >
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" noValidate>
            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2">
                  First Name <span className="text-red-400">*</span>
                </label>
                <motion.input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                    errors.firstName ? 'border-red-500' : 'border-background-lighter'
                  }`}
                  placeholder="John"
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                  whileFocus={{ scale: 1.02 }}
                />
                {errors.firstName && (
                  <p id="firstName-error" className="mt-1 text-sm text-red-400" role="alert">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2">
                  Last Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.lastName ? 'border-red-500' : 'border-background-lighter'
                  }`}
                  placeholder="Doe"
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                />
                {errors.lastName && (
                  <p id="lastName-error" className="mt-1 text-sm text-red-400" role="alert">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Contact Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.email ? 'border-red-500' : 'border-background-lighter'
                  }`}
                  placeholder="john.doe@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                  Phone <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.phone ? 'border-red-500' : 'border-background-lighter'
                  }`}
                  placeholder="(555) 123-4567"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1 text-sm text-red-400" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Professional Fields */}
            <div>
              <label htmlFor="brokerage" className="block text-sm font-medium text-white mb-2">
                Brokerage/Company <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="brokerage"
                name="brokerage"
                value={formData.brokerage}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.brokerage ? 'border-red-500' : 'border-background-lighter'
                }`}
                placeholder="ABC Realty"
                aria-invalid={!!errors.brokerage}
                aria-describedby={errors.brokerage ? 'brokerage-error' : undefined}
              />
              {errors.brokerage && (
                <p id="brokerage-error" className="mt-1 text-sm text-red-400" role="alert">
                  {errors.brokerage}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="licenseNumber" className="block text-sm font-medium text-white mb-2">
                  License Number <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="licenseNumber"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.licenseNumber ? 'border-red-500' : 'border-background-lighter'
                  }`}
                  placeholder="RE-12345"
                  aria-invalid={!!errors.licenseNumber}
                  aria-describedby={errors.licenseNumber ? 'licenseNumber-error' : undefined}
                />
                {errors.licenseNumber && (
                  <p id="licenseNumber-error" className="mt-1 text-sm text-red-400" role="alert">
                    {errors.licenseNumber}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="yearsExperience" className="block text-sm font-medium text-white mb-2">
                  Years of Experience <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="yearsExperience"
                  name="yearsExperience"
                  value={formData.yearsExperience}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 bg-background border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.yearsExperience ? 'border-red-500' : 'border-background-lighter'
                  }`}
                  placeholder="5"
                  aria-invalid={!!errors.yearsExperience}
                  aria-describedby={errors.yearsExperience ? 'yearsExperience-error' : undefined}
                />
                {errors.yearsExperience && (
                  <p id="yearsExperience-error" className="mt-1 text-sm text-red-400" role="alert">
                    {errors.yearsExperience}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                Additional Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-background border border-background-lighter rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                placeholder="Tell us about your experience and why you're interested in partnering with Vlands..."
              />
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-900/30 border border-green-700/50 rounded-xl text-green-400" role="alert">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Application submitted successfully! We'll be in touch soon.</span>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-400" role="alert">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Failed to submit. Please try again or contact us directly.</span>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </div>

            {/* Privacy Note */}
            <p className="text-sm text-gray-400 text-center">
              By submitting this form, you agree to our privacy policy. For direct inquiries,{' '}
              <a
                href={`mailto:${siteConfig.partnerEmail}`}
                className="text-primary-400 hover:text-primary-300 underline"
              >
                contact us
              </a>
              .
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

