import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Send } from 'lucide-react';
import { submitEnquiry, sanitizeText } from '@/services/enquiryService';
import { trackFormSubmit } from '@/utils/analytics';
import FormAlert from './FormAlert';

const BUILDING_TYPES = [
  'Hospital / Healthcare',
  'Hotel / Resort / Restaurant',
  'Corporate Office / IT Park',
  'Commercial Building / Mall',
  'Residential Villa / Apartment',
  'Pharmaceutical / Cleanroom',
  'Educational Institution',
  'Industrial Facility',
];

export default function ShortQuoteForm({
  defaultService = 'HVAC / Duct Cleaning',
  defaultCity = '',
  title = 'Get a Quick Quote',
}) {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      city: defaultCity,
    },
  });

  async function onSubmit(values) {
    setResult(null);
    const fullName = sanitizeText(values.full_name);
    const phone = sanitizeText(values.phone);
    const city = sanitizeText(values.city);
    const buildingType = sanitizeText(values.building_type);

    const res = await submitEnquiry({
      table: 'enquiries',
      record: {
        full_name: fullName,
        phone,
        email: 'quick-quote@keralamaircon.com',
        city,
        industry: buildingType,
        enquiry_type: 'quick_quote',
        required_service: defaultService,
        message: `Quick quote request for ${defaultService} (${buildingType}) in ${city}.`,
      },
      emailSubject: `Quick Quote: ${defaultService} - ${city}`,
      emailFields: {
        name: fullName,
        phone,
        city,
        building_type: buildingType,
        service: defaultService,
      },
    });

    setResult(res);
    if (res.ok) {
      trackFormSubmit(defaultService);
      reset({ city: defaultCity });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-7"
      noValidate
    >
      <div>
        <h3 className="text-xl font-bold text-brand-navy">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">
          Share 4 quick details — our Kerala &amp; national team responds promptly.
        </p>
      </div>
      <FormAlert result={result} />

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Your Name *</label>
        <input
          type="text"
          {...register('full_name', { required: 'Name is required', minLength: { value: 2, message: 'Enter at least 2 characters' } })}
          placeholder="Full name"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>}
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
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">City *</label>
        <input
          type="text"
          {...register('city', { required: 'City is required' })}
          placeholder="e.g., Kochi, Trivandrum, Calicut, Delhi"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Type of Building *</label>
        <select
          {...register('building_type', { required: 'Select building type' })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        >
          <option value="">Select Type of Building</option>
          {BUILDING_TYPES.map((bt) => (
            <option key={bt} value={bt}>{bt}</option>
          ))}
        </select>
        {errors.building_type && <p className="mt-1 text-xs text-red-600">{errors.building_type.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Request Free Quote'}</span>
      </button>
    </form>
  );
}
