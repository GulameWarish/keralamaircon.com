import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Send } from 'lucide-react';
import { submitEnquiry, sanitizeText } from '@/services/enquiryService';
import { PRODUCT_CATEGORIES } from '@/data/products';
import { HVAC_BRANDS } from '@/data/navigation';
import FormAlert from './FormAlert';

export default function ProductEnquiryForm({
  defaultCategory = '',
  defaultBrand = '',
  defaultModel = '',
}) {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      product_category: defaultCategory,
      brand: defaultBrand,
      model: defaultModel,
    },
  });

  async function onSubmit(values) {
    setResult(null);
    const payload = {
      customer_name: sanitizeText(values.customer_name),
      company_name: sanitizeText(values.company_name) || null,
      phone: sanitizeText(values.phone),
      email: sanitizeText(values.email).toLowerCase(),
      product_category: sanitizeText(values.product_category),
      brand: sanitizeText(values.brand) || null,
      model: sanitizeText(values.model) || null,
      quantity: sanitizeText(values.quantity) || null,
      location: sanitizeText(values.location),
      requirements: sanitizeText(values.requirements) || null,
    };

    const res = await submitEnquiry({
      table: 'product_enquiries',
      record: payload,
      emailSubject: `HVAC Product Enquiry: ${payload.product_category}`,
      emailFields: payload,
    });

    setResult(res);
    if (res.ok) {
      reset({ product_category: defaultCategory, brand: defaultBrand, model: defaultModel });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8" noValidate>
      <h3 className="text-xl font-bold text-brand-navy">HVAC Product Quotation Enquiry</h3>
      <FormAlert result={result} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Customer Name *</label>
          <input
            type="text"
            {...register('customer_name', { required: 'Name is required' })}
            placeholder="Your full name"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
          {errors.customer_name && <p className="mt-1 text-xs text-red-600">{errors.customer_name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Company Name</label>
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
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Product Category *</label>
          <select
            {...register('product_category', { required: 'Select a product category' })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          >
            <option value="">Select Category</option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.name}>{cat.name}</option>
            ))}
          </select>
          {errors.product_category && <p className="mt-1 text-xs text-red-600">{errors.product_category.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Preferred Brand</label>
          <select
            {...register('brand')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          >
            <option value="">Any Authorised Brand</option>
            {HVAC_BRANDS.map((b) => (
              <option key={b.name} value={b.name}>{b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Model / Capacity</label>
          <input
            type="text"
            {...register('model')}
            placeholder="e.g., 2.0 TR / 16 HP VRF"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-brand-dark">Quantity</label>
          <input
            type="text"
            {...register('quantity')}
            placeholder="e.g., 5 units"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Delivery / Site Location *</label>
        <input
          type="text"
          {...register('location', { required: 'Location is required' })}
          placeholder="City & State"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
        {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>}
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-brand-dark">Additional Requirements</label>
        <textarea
          rows={3}
          {...register('requirements')}
          placeholder="Installation needed, copper piping length, voltage specs, timeline..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand-blue focus:outline-none"
        />
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        <span>{isSubmitting ? 'Submitting...' : 'Request Product Quote'}</span>
      </button>
    </form>
  );
}
