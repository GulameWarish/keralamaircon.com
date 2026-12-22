/**
 * Central Company Configuration for Keralam Aircon India Private Limited.
 * Update official contact numbers, email addresses, and office locations here
 * without modifying component code.
 */
export const COMPANY_CONFIG = {
  name: 'Keralam Aircon India Private Limited',
  shortName: 'Keralam Aircon',
  domain: 'https://keralamaircon.com',
  positioning: 'Complete HVAC Solutions, Air Conditioning Products & Industrial Services.',
  tagline: 'Smarter Air. Better Performance.',
  logo: {
    src: '/assets/brand/keralam-aircon-logo.jpg',
    alt: 'Keralam Aircon India Private Limited Official Logo',
  },
  contact: {
    phoneDisplay: '+91 88969 21318',
    phoneHref: 'tel:+918896921318',
    whatsappNumber: '918896921318',
    whatsappDefaultMessage:
      'Hello Keralam Aircon India Private Limited, I would like to enquire about your HVAC & Industrial Services.',
    email: 'sales@keralamaircon.com',
    headOffice: {
      label: 'Keralam Aircon Pvt. Ltd. (Kerala)',
      address:
        'Keralam Aircon Private Limited, 16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Kerala 683102',
      city: 'Kochi',
    },
    offices: [
      {
        label: 'Keralam Aircon Pvt. Ltd. (Kerala)',
        address:
          'Keralam Aircon Private Limited, 16/557A, Konathedath Road, PO, Kunnumpuram, Desom, Aluva, Kochi, Kerala 683102',
        phone: '+91 88969 21318',
      },
      {
        label: 'Registered Office (HQ)',
        address:
          '92, 200, 5, Gautam Buddha Marg, Nazirabad, Naka Hindola, Lucknow, Uttar Pradesh 226001',
        phone: '+91 88969 21318',
      },
      {
        label: 'Delhi Regional Office',
        address:
          '14A, Uttam Vihar, Block F, Mahavir Enclave Part 3, Bindapur, New Delhi, Delhi - 110059, India',
        phone: '+91 88969 21318',
      },
    ],
    businessHours: 'Monday – Saturday: 9:00 AM – 6:30 PM IST',
  },
  social: {
    facebook: 'https://www.facebook.com/acsaleslko',
    instagram: 'https://www.instagram.com/shukla_enterprises?igsh=OGh1NnIwcmx3ZnQ1',
    linkedin: 'https://www.linkedin.com/company/shukla-enterprises/',
    twitter: 'https://x.com/ShuklaEnterpri5',
    youtube: 'https://www.youtube.com/@shuklaenterprises2895',
  },
  serviceCities: [
    'Kochi',
    'Delhi NCR',
    'Noida',
    'Gurgaon',
    'Lucknow',
    'Mumbai',
    'Hyderabad',
    'Bengaluru',
    'Patna',
    'Chennai',
  ],
};

export function getWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(customMessage || COMPANY_CONFIG.contact.whatsappDefaultMessage);
  return `https://wa.me/${COMPANY_CONFIG.contact.whatsappNumber}?text=${msg}`;
}
