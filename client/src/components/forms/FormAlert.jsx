import { CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';

export default function FormAlert({ result }) {
  if (!result) return null;

  if (result.ok) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" />
          <div>
            <p className="font-semibold">Enquiry Submitted Successfully</p>
            {result.enquiryNumber && (
              <p className="mt-1 text-xs font-medium text-green-800">
                Reference ID: <span className="font-mono font-bold">{result.enquiryNumber}</span>
              </p>
            )}
            <p className="mt-1 text-xs text-green-800">
              Our engineering and service coordination team will review your request and respond shortly.
            </p>
            {result.warning && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-800">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{result.warning}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
        <div>
          <p className="font-semibold">Submission Issue</p>
          <p className="mt-1 text-xs text-red-800">{result.error}</p>
        </div>
      </div>
    </div>
  );
}
