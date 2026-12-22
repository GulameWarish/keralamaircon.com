export const INDUSTRIES = [
  {
    slug: 'healthcare',
    name: 'Hospitals & Healthcare',
    image: '/assets/services/hvac_clean_galvanized.webp',
    summary:
      'Hygienic HVAC, HEPA-filtered AHUs, robotic duct sanitization, and indoor air quality monitoring for patient safety.',
    requirements: [
      'Strict temperature, humidity, and positive/negative pressure control in OTs, ICUs, and isolation rooms',
      'Microbial-free air ducts and sanitized AHU coils to reduce airborne infection risks',
      '24/7 uninterrupted cooling reliability with redundant chiller or VRF capacity',
    ],
    solutions: ['ahu-fcu-solutions', 'chiller-systems', 'vrf-vrv-systems'],
    services: ['robotic-duct-cleaning', 'ahu-cleaning', 'indoor-air-quality-testing'],
    benefits: [
      'Cleaner air distribution for patients and medical staff',
      'Zero disruption to active wards during scheduled off-hour cleaning',
      'Documented CCTV and IAQ compliance reports',
    ],
  },
  {
    slug: 'hospitality',
    name: 'Hotels & Hospitality',
    image: '/assets/industries/hotels-resorts.jpg',
    summary:
      'Whisper-quiet guest room FCUs/VRFs, banquet hall central AC, AHU hygiene, and kitchen exhaust degreasing.',
    requirements: [
      'Silent, responsive individual room climate control for guest comfort',
      'Odour-free lobby and banquet air conditioning under fluctuating occupancy',
      'Fire-safe commercial kitchen exhaust ducts across all-day dining and banquet kitchens',
    ],
    solutions: ['vrf-vrv-systems', 'ahu-fcu-solutions', 'central-air-conditioning'],
    services: ['kitchen-exhaust-cleaning', 'robotic-duct-cleaning', 'annual-maintenance-contract'],
    benefits: [
      'Superior guest comfort and indoor air freshness',
      'Reduced kitchen fire hazards and energy waste',
      'Preventive AMC coverage across peak hospitality seasons',
    ],
  },
  {
    slug: 'restaurants-commercial-kitchens',
    name: 'Restaurants & Commercial Kitchens',
    image: '/assets/industries/restaurant-kitchen.webp',
    summary:
      'Dining area cassette/ductable cooling paired with NFPA 96-aligned kitchen hood, riser, and exhaust fan degreasing.',
    requirements: [
      'Effective smoke and heat extraction from heavy-duty cooking lines',
      'Prevention of flammable grease accumulation inside vertical risers and exhaust fans',
      'Balanced make-up air and comfortable dining room cooling',
    ],
    solutions: ['commercial-air-conditioning', 'ventilation-solutions'],
    services: ['kitchen-exhaust-cleaning', 'manual-duct-cleaning', 'annual-maintenance-contract'],
    benefits: [
      'Cleaner, cooler kitchen environment for chefs',
      'Reduced fire risk and audit readiness',
      'Overnight servicing with zero restaurant downtime',
    ],
  },
  {
    slug: 'corporate-offices',
    name: 'Corporate Offices',
    image: '/assets/hvac/in-ceiling-cassette-finished.jpg',
    summary:
      'Zoned VRF/VRV climate control, fresh air ventilation, IAQ testing, and robotic duct cleaning for productive workspaces.',
    requirements: [
      'Zone-by-zone temperature control for cabins, conference rooms, and open bays',
      'Controlled CO₂ and fresh air dilution to prevent afternoon occupant fatigue',
      'Clean ductwork and aesthetically concealed ceiling installations',
    ],
    solutions: ['vrf-vrv-systems', 'commercial-air-conditioning', 'ventilation-solutions'],
    services: ['robotic-duct-cleaning', 'indoor-air-quality-testing', 'annual-maintenance-contract'],
    benefits: [
      'Lower office power consumption through inverter zoning',
      'Healthier workplace indoor air quality',
      'Predictable maintenance under corporate AMCs',
    ],
  },
  {
    slug: 'it-parks',
    name: 'IT Parks',
    image: '/assets/hvac/outdoor-units-cantilever-row.jpg',
    summary:
      'High-capacity chiller plants, VRF/VRV floors, chilled water flushing, DG stack cleaning, and 24/7 AMC support.',
    requirements: [
      'Continuous 24/7 cooling for multi-shift IT operations and server/IDF rooms',
      'High-efficiency chilled water and VRF plant performance',
      'Clean DG exhaust stacks and well-maintained AHU air distribution',
    ],
    solutions: ['chiller-systems', 'vrf-vrv-systems', 'ahu-fcu-solutions'],
    services: ['chilled-water-system-cleaning', 'dg-stack-cleaning', 'robotic-duct-cleaning'],
    benefits: [
      'High plant uptime for mission-critical IT floors',
      'Improved chiller COP and lower utility bills',
      'Integrated mechanical and air-hygiene maintenance',
    ],
  },
  {
    slug: 'pharmaceutical-industries',
    name: 'Pharmaceutical Facilities',
    image: '/assets/industries/pharma-cleanroom.webp',
    summary:
      'Precision AHU/HEPA air handling, cleanroom duct sanitization, differential pressure testing, and IAQ auditing.',
    requirements: [
      'Strict particulate, temperature, humidity, and pressure cascade control',
      'Contamination-free supply and return ducting',
      'Calibrated airflow velocity and differential pressure documentation',
    ],
    solutions: ['ahu-fcu-solutions', 'chiller-systems', 'ventilation-solutions'],
    services: ['robotic-duct-cleaning', 'ahu-cleaning', 'indoor-air-quality-testing'],
    benefits: [
      'Supports cleanroom environmental stability',
      'Documented before-and-after CCTV and IAQ test reports',
      'Non-corrosive, facility-safe sanitization protocols',
    ],
  },
  {
    slug: 'industrial-facilities',
    name: 'Industrial Facilities',
    image: '/assets/industrial/pipeline_long_green.webp',
    summary:
      'Industrial ventilation, pipeline cleaning, DG stack soot removal, chilled water flushing, and heavy-duty HVAC maintenance.',
    requirements: [
      'Process and utility pipeline descaling to maintain flow efficiency',
      'Chilled water loop sludge removal and heat exchanger cleaning',
      'DG exhaust stack and industrial duct cleaning for safe operations',
    ],
    solutions: ['ventilation-solutions', 'chiller-systems', 'hvac-maintenance'],
    services: ['pipeline-cleaning', 'chilled-water-system-cleaning', 'dg-stack-cleaning'],
    benefits: [
      'Prevents costly unscheduled plant shutdowns',
      'Restores cooling and utility transfer efficiency',
      'Executed by safety-trained industrial teams',
    ],
  },
  {
    slug: 'residential-buildings',
    name: 'Residential Buildings',
    image: '/assets/industries/residential-villa-ac.jpg',
    summary:
      'Inverter splits, concealed ducted units, residential VRF systems, and home air duct cleaning for healthier living.',
    requirements: [
      'Quiet, energy-efficient cooling that blends into modern home interiors',
      'Neat concealed copper piping and leak-free condensate drainage',
      'Dust-free air ducts in central AC residences',
    ],
    solutions: ['residential-air-conditioning', 'vrf-vrv-systems', 'hvac-installation'],
    services: ['manual-duct-cleaning', 'hvac-maintenance', 'annual-maintenance-contract'],
    benefits: [
      'Clean ceiling aesthetics with zero wall clutter',
      'Lower monthly residential electricity bills',
      'Allergen-reduced indoor air for families',
    ],
  },
  {
    slug: 'shopping-malls',
    name: 'Shopping Malls',
    image: '/assets/industries/hypermarket-ceiling-hvac.jpg',
    summary:
      'High-tonnage central AC, retail jet-nozzle air distribution, food court exhaust degreasing, and robotic duct cleaning.',
    requirements: [
      'High-capacity cooling for large atriums and peak weekend footfall',
      'Clean food-court kitchen exhaust risers and grease traps',
      'Odour-free, fresh indoor environment across retail corridors',
    ],
    solutions: ['central-air-conditioning', 'chiller-systems', 'commercial-air-conditioning'],
    services: ['kitchen-exhaust-cleaning', 'robotic-duct-cleaning', 'chilled-water-system-cleaning'],
    benefits: [
      'Comfortable shopping environment year-round',
      'Reduced fire risk in mall food courts',
      'Optimized central plant energy consumption',
    ],
  },
  {
    slug: 'banquet-halls',
    name: 'Banquet Halls',
    image: '/assets/industries/retail-jet-nozzle-diffuser.jpg',
    summary:
      'High-capacity ductable/central AC, long-throw diffusers, AHU cleaning, and catering kitchen exhaust cleaning.',
    requirements: [
      'Rapid pull-down cooling for high-occupancy weddings and events',
      'Fresh air ventilation to prevent stuffiness during crowded gatherings',
      'Clean banquet kitchen exhaust hoods and ducts',
    ],
    solutions: ['central-air-conditioning', 'commercial-air-conditioning', 'ventilation-solutions'],
    services: ['ahu-cleaning', 'kitchen-exhaust-cleaning', 'manual-duct-cleaning'],
    benefits: [
      'Reliable cooling during peak event hours',
      'Fresh, odour-free hall atmosphere',
      'Lower risk of mid-event breakdowns',
    ],
  },
  {
    slug: 'educational-institutions',
    name: 'Educational Institutions',
    image: '/assets/services/hvac_ahu_hall_clean.webp',
    summary:
      'Classroom, library, and auditorium HVAC installations, IAQ/CO₂ assessments, and scheduled vacation duct cleaning.',
    requirements: [
      'Healthy indoor air with low CO₂ levels in classrooms and lecture halls',
      'Quiet cooling in libraries, laboratories, and auditoriums',
      'Scheduled maintenance during academic breaks',
    ],
    solutions: ['central-air-conditioning', 'vrf-vrv-systems', 'ventilation-solutions'],
    services: ['indoor-air-quality-testing', 'manual-duct-cleaning', 'annual-maintenance-contract'],
    benefits: [
      'Better student concentration and indoor comfort',
      'Energy-efficient operation across campus blocks',
      'Zero disruption to academic schedules',
    ],
  },
  {
    slug: 'commercial-buildings',
    name: 'Commercial Buildings',
    image: '/assets/industries/supermarket-suspended-ductable-ac.jpg',
    summary:
      'Turnkey HVAC design, multi-brand equipment supply, retrofitting, and full-building duct and plant hygiene.',
    requirements: [
      'Scalable cooling systems for multi-tenant commercial properties',
      'Energy-saving HVAC retrofits for older commercial towers',
      'Comprehensive mechanical and air-side preventive maintenance',
    ],
    solutions: ['commercial-air-conditioning', 'vrf-vrv-systems', 'hvac-retrofitting'],
    services: ['robotic-duct-cleaning', 'chilled-water-system-cleaning', 'annual-maintenance-contract'],
    benefits: [
      'Single-window HVAC + Industrial Cleaning partner',
      'Lower building operating expenses',
      'Extended equipment lifecycle',
    ],
  },
];

export function getIndustryBySlug(slug) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
