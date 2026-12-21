import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { sendWeb3FormsEmail } from '@/integrations/web3forms/submitForm';

const recentSubmissions = new Map();
const DUPLICATE_WINDOW_MS = 30000;

function generateEnquiryNumber(prefix = 'KA') {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${y}${m}${d}-${rand}`;
}

function isDuplicateSubmission(key) {
  const lastTime = recentSubmissions.get(key);
  const now = Date.now();
  if (lastTime && now - lastTime < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(key, now);
  return false;
}

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>]/g, '');
}

const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function uploadEnquiryAttachment(file) {
  if (!file) return { ok: true, path: null };

  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return {
      ok: false,
      error: 'Unsupported file type. Allowed: PDF, JPG, PNG, WebP, or Excel.',
    };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      ok: false,
      error: 'File size exceeds the 5 MB limit.',
    };
  }
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error: 'Supabase storage is not configured yet.',
    };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `attachments/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from('enquiry-attachments')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true, path: filePath };
}

/**
 * Unified enquiry submission pipeline:
 * 1. Duplicate submission guard
 * 2. Optional attachment upload
 * 3. Supabase database insertion
 * 4. Independent Web3Forms notification (failure does not discard DB record)
 */
export async function submitEnquiry({
  table,
  record,
  emailSubject,
  emailFields,
  attachmentFile = null,
}) {
  const dedupKey = `${table}:${record.email || ''}:${record.phone || ''}:${record.required_service || record.service_name || record.product_category || record.subject || ''}`;
  if (isDuplicateSubmission(dedupKey)) {
    return {
      ok: false,
      error: 'You have just submitted this enquiry. Please wait a moment before submitting again.',
    };
  }

  let attachmentPath = null;
  if (attachmentFile) {
    const uploadRes = await uploadEnquiryAttachment(attachmentFile);
    if (!uploadRes.ok) {
      return { ok: false, error: uploadRes.error };
    }
    attachmentPath = uploadRes.path;
  }

  const payload = { ...record };
  if (attachmentPath) {
    payload.attachment_url = attachmentPath;
  }

  let enquiryNumber = payload.enquiry_number || generateEnquiryNumber();
  if (table === 'enquiries' && !payload.enquiry_number) {
    payload.enquiry_number = enquiryNumber;
  }

  let dbSaved = false;
  let dbError = null;

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from(table).insert([payload]);
    if (error) {
      dbError = error.message;
    } else {
      dbSaved = true;
    }
  } else {
    dbError = 'Supabase environment variables are not configured.';
  }

  const emailRes = await sendWeb3FormsEmail({
    subject: `${emailSubject} [${enquiryNumber}]`,
    fromName: record.full_name || record.customer_name || 'Keralam Aircon Website',
    email: record.email,
    fields: {
      enquiry_reference: enquiryNumber,
      ...emailFields,
      ...(attachmentPath ? { attachment_storage_path: attachmentPath } : {}),
    },
  });

  if (!dbSaved && !emailRes.ok) {
    return {
      ok: false,
      error:
        'Unable to submit right now. Please verify backend configuration or contact us directly via phone/WhatsApp.',
      details: { dbError, emailError: emailRes.error },
    };
  }

  return {
    ok: true,
    enquiryNumber,
    dbSaved,
    emailSent: emailRes.ok,
    warning:
      dbSaved && !emailRes.ok
        ? 'Your enquiry has been saved to our system, though email notification could not be dispatched immediately.'
        : !dbSaved && emailRes.ok
        ? 'Your enquiry notification was sent, though database logging is pending configuration.'
        : null,
  };
}
