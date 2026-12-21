import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Send, Paperclip } from 'lucide-react';
import { submitEnquiry, sanitizeText } from '@/services/enquiryService';
import { INDUSTRIES } from '@/data/industries';
import { INDUSTRIAL_SERVICES } from '@/data/services';
import FormAlert from './FormAlert';

export default function IndustrialCleaningForm({ defaultService = '' }) {
  const [result, setResult] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { service_name: defaultService },
  });

  async function onSubmit(values) {
    setResult(null);
    const payload = {
      customer_name: sanitizeText(values.customer_name),
      company_name: sanitizeText(values.company_name) || null,
      phone: sanitizeText(values.phone),
      email: sanitizeText(values.email).toLowerCase(),
      industry: sanitizeText(values.industry),
      service_name: sanitizeText(values.service_name),
      site_location: sanitizeText(values.site_location),
      project_size: sanitizeText(values.project_size) || null,
      description: sanitizeText(values.description),
    };

    const res = await submitEnquiry({
      table: 'service_enquiries',
      record: payload,
      emailSubject: `Industrial Service Enquiry: ${payload.service_name}`,
      emailFields: payload,
      attachmentFile: selectedFile,
    });

    setResult(res);
    if (res.ok) {
      reset({ service_name: defaultService });
      setSelectedFile(null);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8" noValidate>
      <h3 className="text-xl font-bold text-brand-navy">Industrial Cleaning &amp; Service Enquiry</h3>
      <FormAlert result={result} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Name *</label>
          <input
            type="text"
            {...register('customer_name', { required: 'Name is required' })}
            placeholder="Your full name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          {errors.customer_name && <p className="mt-1 text-xs text-red-600">{errors.customer_name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Company</label>
          <input
            type="text"
            {...register('company_name')}
            placeholder="Facility / Company name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Phone *</label>
          <input
            type="tel"
            {...register('phone', {
              required: 'Phone is required',
              pattern: { value: /^[+]?[\d\s()-]{7,18}$/, message: 'Enter a valid phone number' },
            })}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Email *</label>
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
            })}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Industry *</label>
          <select
            {...register('industry', { required: 'Select an industry' })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select Industry</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind.slug} value={ind.name}>{ind.name}</option>
            ))}
          </select>
          {errors.industry && <p className="mt-1 text-xs text-red-600">{errors.industry.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Required Cleaning Service *</label>
          <select
            {...register('service_name', { required: 'Select a service' })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select Service</option>
            {INDUSTRIAL_SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.shortTitle}>{svc.shortTitle}</option>
            ))}
          </select>
          {errors.service_name && <p className="mt-1 text-xs text-red-600">{errors.service_name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Site Location *</label>
          <input
            type="text"
            {...register('site_location', { required: 'Site location is required' })}
            placeholder="City & State"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          {errors.site_location && <p className="mt-1 text-xs text-red-600">{errors.site_location.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Approximate Project Size</label>
          <input
            type="text"
            {...register('project_size')}
            placeholder="e.g., 15 AHUs / 800m ducting / 4 hoods"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Project Description *</label>
        <textarea
          rows={3}
          {...register('description', { required: 'Please describe the scope' })}
          placeholder="Access hours, current condition, number of floors or units..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">
          Optional Attachment (BOQ, Layout PDF, or Site Photo — max 5 MB)
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-brand-light/50 px-3.5 py-2.5 text-xs text-slate-600 hover:border-brand-blue">
          <Paperclip className="h-4 w-4 text-brand-blue" />
          <span>{selectedFile ? selectedFile.name : 'Choose PDF, JPG, PNG, WebP, or Excel file'}</span>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp,.xlsx,.xls"
            className="hidden"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Request Service Inspection & Quote'}</span>
      </button>
    </form>
  );
}
