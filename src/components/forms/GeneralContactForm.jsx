import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Send } from 'lucide-react';
import { submitEnquiry, sanitizeText } from '@/services/enquiryService';
import { INDUSTRIES } from '@/data/industries';
import FormAlert from './FormAlert';

const SERVICE_OPTIONS = [
  'VRF / VRV Air Conditioning',
  'Central Air Conditioning',
  'Commercial Air Conditioning',
  'Residential Air Conditioning',
  'HVAC Installation & Commissioning',
  'HVAC Repair & Maintenance / AMC',
  'Robotic Duct Inspection & Cleaning',
  'Normal HVAC Duct Cleaning',
  'Commercial Kitchen Exhaust Cleaning',
  'Pipeline Cleaning',
  'Chilled Water System Cleaning',
  'AHU Cleaning & Disinfection',
  'DG Stack Cleaning',
  'Indoor Air Quality (IAQ) Testing',
  'Technical Consultancy',
];

export default function GeneralContactForm({
  mode = 'quote',
  defaultService = '',
  title = 'Send Us an Enquiry',
}) {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      required_service: defaultService,
    },
  });

  async function onSubmit(values) {
    setResult(null);
    const fullName = sanitizeText(values.full_name);
    const companyName = sanitizeText(values.company_name);
    const phone = sanitizeText(values.phone);
    const email = sanitizeText(values.email).toLowerCase();
    const city = sanitizeText(values.city);
    const industry = sanitizeText(values.industry);
    const requiredService = sanitizeText(values.required_service);
    const message = sanitizeText(values.message);

    const isContactTable = mode === 'contact';
    const res = await submitEnquiry({
      table: isContactTable ? 'contact_messages' : 'enquiries',
      record: isContactTable
        ? {
            full_name: fullName,
            email,
            phone,
            subject: `${requiredService || 'General Enquiry'}${companyName ? ` - ${companyName}` : ''}`,
            message: `${city ? `City: ${city} | ` : ''}${industry ? `Industry: ${industry} | ` : ''}${message}`,
          }
        : {
            full_name: fullName,
            company_name: companyName || null,
            phone,
            email,
            city: city || null,
            industry: industry || null,
            enquiry_type: 'general',
            required_service: requiredService || 'General Enquiry',
            message,
          },
      emailSubject: isContactTable
        ? `Contact Message: ${requiredService || 'General'}`
        : `Quote Request: ${requiredService || 'General'}`,
      emailFields: {
        full_name: fullName,
        company_name: companyName,
        phone,
        email,
        city,
        industry,
        required_service: requiredService,
        message,
      },
    });

    setResult(res);
    if (res.ok) {
      reset({ required_service: defaultService });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8" noValidate>
      {title && <h3 className="text-xl font-bold text-brand-navy">{title}</h3>}
      <FormAlert result={result} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Full Name *</label>
          <input
            type="text"
            {...register('full_name', { required: 'Full name is required', minLength: { value: 2, message: 'Enter at least 2 characters' } })}
            placeholder="Your full name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
          {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Company Name</label>
          <input
            type="text"
            {...register('company_name')}
            placeholder="Organization / Building name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Phone Number *</label>
          <input
            type="tel"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: { value: /^[+]?[\d\s()-]{7,18}$/, message: 'Enter a valid phone number' },
            })}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Email Address *</label>
          <input
            type="email"
            {...register('email', {
              required: 'Email address is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">City / Location *</label>
          <input
            type="text"
            {...register('city', { required: 'City is required' })}
            placeholder="e.g., Kochi, Delhi NCR, Mumbai"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
          {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Industry</label>
          <select
            {...register('industry')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
          >
            <option value="">Select Industry</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind.slug} value={ind.name}>{ind.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Required Service / Solution *</label>
        <select
          {...register('required_service', { required: 'Please select a required service' })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
        >
          <option value="">Select a Service or Solution</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {errors.required_service && <p className="mt-1 text-xs text-red-600">{errors.required_service.message}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Message / Project Requirements *</label>
        <textarea
          rows={4}
          {...register('message', { required: 'Please describe your requirements', minLength: { value: 5, message: 'Please enter at least 5 characters' } })}
          placeholder="Tell us about your building size, equipment, or cleaning requirements..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Request</span>
          </>
        )}
      </button>
    </form>
  );
}
