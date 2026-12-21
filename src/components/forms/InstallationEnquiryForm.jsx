import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Send } from 'lucide-react';
import { submitEnquiry, sanitizeText } from '@/services/enquiryService';
import FormAlert from './FormAlert';

const PROPERTY_TYPES = [
  'Commercial Building / Office',
  'Hospital / Healthcare Facility',
  'Hotel / Resort',
  'Residential Villa / Apartment',
  'Shopping Mall / Retail',
  'Educational Institution',
  'Industrial Facility',
  'Banquet Hall / Auditorium',
];

const HVAC_SYSTEMS = [
  'VRF / VRV System',
  'Central Air Conditioning / Chiller',
  'Ductable Split AC',
  'Cassette & Split AC Package',
  'AHU / FCU & Ventilation',
  'HVAC Retrofitting',
];

export default function InstallationEnquiryForm({ defaultSystem = '' }) {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { required_service: defaultSystem },
  });

  async function onSubmit(values) {
    setResult(null);
    const payload = {
      full_name: sanitizeText(values.full_name),
      company_name: sanitizeText(values.company_name) || null,
      phone: sanitizeText(values.phone),
      email: sanitizeText(values.email).toLowerCase(),
      city: sanitizeText(values.location),
      industry: sanitizeText(values.property_type),
      enquiry_type: 'hvac_installation',
      required_service: sanitizeText(values.required_service),
      message: sanitizeText(values.project_description),
    };

    const res = await submitEnquiry({
      table: 'enquiries',
      record: payload,
      emailSubject: `HVAC Installation Enquiry: ${payload.required_service}`,
      emailFields: {
        name: payload.full_name,
        company: payload.company_name,
        phone: payload.phone,
        email: payload.email,
        property_type: payload.industry,
        required_hvac_system: payload.required_service,
        location: payload.city,
        project_description: payload.message,
      },
    });

    setResult(res);
    if (res.ok) reset({ required_service: defaultSystem });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8" noValidate>
      <h3 className="text-xl font-bold text-brand-navy">HVAC Installation Enquiry</h3>
      <FormAlert result={result} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Name *</label>
          <input
            type="text"
            {...register('full_name', { required: 'Name is required' })}
            placeholder="Your full name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Company</label>
          <input
            type="text"
            {...register('company_name')}
            placeholder="Company / Project name"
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
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Property Type *</label>
          <select
            {...register('property_type', { required: 'Select property type' })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select Property Type</option>
            {PROPERTY_TYPES.map((pt) => (
              <option key={pt} value={pt}>{pt}</option>
            ))}
          </select>
          {errors.property_type && <p className="mt-1 text-xs text-red-600">{errors.property_type.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Required HVAC System *</label>
          <select
            {...register('required_service', { required: 'Select HVAC system' })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select HVAC System</option>
            {HVAC_SYSTEMS.map((sys) => (
              <option key={sys} value={sys}>{sys}</option>
            ))}
          </select>
          {errors.required_service && <p className="mt-1 text-xs text-red-600">{errors.required_service.message}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Site Location *</label>
        <input
          type="text"
          {...register('location', { required: 'Site location is required' })}
          placeholder="City, Area & State"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Project Description *</label>
        <textarea
          rows={3}
          {...register('project_description', { required: 'Project description is required' })}
          placeholder="Approximate sq. ft. area, number of rooms/floors, stage of construction..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.project_description && <p className="mt-1 text-xs text-red-600">{errors.project_description.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Request Installation Quote'}</span>
      </button>
    </form>
  );
}
