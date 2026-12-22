import axios from 'axios';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Sends a notification email via Web3Forms.
 * Never throws if access key is missing—returns structured status so
 * Supabase database persistence is preserved independently.
 */
export async function sendWeb3FormsEmail({ subject, fromName, email, fields }) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey.includes('YOUR_WEB3FORMS')) {
    return {
      ok: false,
      skipped: true,
      error: 'Web3Forms access key is not configured in environment variables.',
    };
  }

  try {
    const payload = {
      access_key: accessKey,
      subject,
      from_name: fromName || 'Keralam Aircon Website',
      replyto: email || undefined,
      botcheck: '',
      ...fields,
    };

    const response = await axios.post(WEB3FORMS_ENDPOINT, payload, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      timeout: 15000,
    });

    if (response.data?.success) {
      return { ok: true, data: response.data };
    }

    return {
      ok: false,
      error: response.data?.message || 'Web3Forms rejected the submission.',
    };
  } catch (err) {
    return {
      ok: false,
      error: err?.response?.data?.message || err.message || 'Network error sending notification.',
    };
  }
}
