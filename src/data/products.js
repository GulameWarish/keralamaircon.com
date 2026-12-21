export const PRODUCT_CATEGORIES = [
  {
    slug: 'split-air-conditioners',
    name: 'Split Air Conditioners',
    shortName: 'Split AC',
    image: '/assets/products/split-ac-r32-outdoor.webp',
    description: 'High-ISEER inverter wall-mounted split air conditioners for homes, cabins, and clinics.',
  },
  {
    slug: 'cassette-air-conditioners',
    name: 'Cassette Air Conditioners',
    shortName: 'Cassette AC',
    image: '/assets/products/cassette-ac-ceiling.webp',
    description: '4-way and 1-way ceiling-recessed cassette units for offices, showrooms, and restaurants.',
  },
  {
    slug: 'ductable-air-conditioners',
    name: 'Ductable Air Conditioners',
    shortName: 'Ductable AC',
    image: '/assets/products/ductable-jet-nozzle-unit.webp',
    description: 'Concealed high-static ductable split systems for uniform multi-zone commercial cooling.',
  },
  {
    slug: 'tower-air-conditioners',
    name: 'Tower Air Conditioners',
    shortName: 'Tower AC',
    image: '/assets/products/bluestar-tower-ac.webp',
    description: 'Floor-standing heavy-duty tower units for lobbies, banquet halls, and high-ceiling halls.',
  },
  {
    slug: 'vrf-vrv-systems',
    name: 'VRF / VRV Systems',
    shortName: 'VRF/VRV Systems',
    image: '/assets/products/vrf-system-architecture.jpg',
    description: 'Modular inverter VRF/VRV outdoor and indoor systems for residential and commercial buildings.',
  },
  {
    slug: 'chillers',
    name: 'Chillers',
    shortName: 'Chillers',
    image: '/assets/products/trane-chiller-plant.jpg',
    description: 'Air-cooled and water-cooled scroll, screw, and centrifugal chillers for large facilities.',
  },
  {
    slug: 'ahu',
    name: 'Air Handling Units (AHU)',
    shortName: 'AHU',
    image: '/assets/products/double-skin-ahu.jpg',
    description: 'Double-skin air handling units with multi-stage filtration for central HVAC plants.',
  },
  {
    slug: 'fcu',
    name: 'Fan Coil Units (FCU)',
    shortName: 'FCU',
    image: '/assets/products/concealed-fcu-unit.jpg',
    description: 'Concealed and exposed chilled-water fan coil units for hotels, offices, and hospitals.',
  },
  {
    slug: 'hvac-accessories',
    name: 'HVAC Accessories',
    shortName: 'HVAC Accessories',
    image: '/assets/products/hvac-accessories-kit.jpg',
    description: 'Smart central controllers, thermostats, copper piping, insulation, grilles, and diffusers.',
  },
  {
    slug: 'refrigeration-equipment',
    name: 'Refrigeration Equipment',
    shortName: 'Refrigeration Equipment',
    image: '/assets/products/carrier-condensing-unit.jpg',
    description: 'Commercial condensing units, cold-room evaporators, and refrigeration solutions.',
  },
  {
    slug: 'ventilation-equipment',
    name: 'Ventilation Equipment',
    shortName: 'Ventilation Equipment',
    image: '/assets/products/rooftop-ventilation-blowers.webp',
    description: 'Treated fresh air units, ERVs, inline duct fans, and commercial exhaust blowers.',
  },
  {
    slug: 'hvac-spare-parts',
    name: 'HVAC Spare Parts',
    shortName: 'HVAC Spare Parts',
    image: '/assets/products/hvac-refrigeration-spare-parts.webp',
    description: 'Genuine inverter PCBs, compressors, fan motors, expansion valves, and sensors.',
  },
];

export const PRODUCTS = [
  {
    slug: 'blue-star-vrf-modular-system',
    name: 'Blue Star VRF Modular Outdoor & Indoor Series',
    brand: 'Blue Star',
    model: 'VRF-V Plus / Inverter Series',
    categorySlug: 'vrf-vrv-systems',
    categoryName: 'VRF / VRV Systems',
    image: '/assets/products/vrf-system-architecture.jpg',
    gallery: [
      '/assets/products/bluestar-vrf-outdoor.jpg',
      '/assets/products/bluestar-inverter-indoor.jpg',
      '/assets/products/bluestar-lineup.jpg',
    ],
    shortDescription:
      'High-efficiency DC inverter VRF system engineered for tropical Indian ambient temperatures with wide capacity combinations.',
    description:
      'Blue Star VRF systems combine all-DC inverter compressors with advanced oil management and high-ambient operation up to 52°C, making them well suited for commercial offices, villas, hotels, and healthcare buildings.',
    specs: [
      { label: 'Capacity Range', value: '8 HP to 96 HP (Modular Combinations)' },
      { label: 'Compressor Type', value: 'All-DC Inverter Scroll' },
      { label: 'Refrigerant', value: 'R410A Eco-Friendly' },
      { label: 'Max Ambient Temp', value: 'Up to 52°C' },
      { label: 'Indoor Options', value: 'Concealed Ducted, 4-Way Cassette, High Wall, Floor Standing' },
    ],
    features: [
      'High IPLV part-load efficiency for reduced electricity bills',
      'Auto-addressing and smart fault diagnostic display',
      'Long piping capability for flexible architectural layouts',
    ],
    applications: ['Corporate Offices', 'Luxury Villas', 'Hospitals', 'Hotels'],
    benefits: ['Lower lifecycle energy cost', 'Quiet operation', 'Modular redundancy'],
  },
  {
    slug: 'mitsubishi-electric-city-multi-vrf',
    name: 'Mitsubishi Electric VRF Outdoor & Indoor System',
    brand: 'Mitsubishi Electric',
    model: 'City Multi Y-Series',
    categorySlug: 'vrf-vrv-systems',
    categoryName: 'VRF / VRV Systems',
    image: '/assets/products/mitsubishi-outdoor.jpg',
    gallery: ['/assets/products/mitsubishi-outdoor.jpg', '/assets/products/mitsubishi-indoor.jpg'],
    shortDescription:
      'Precision Japanese VRF engineering offering whisper-quiet indoor comfort, smart zoning, and robust reliability.',
    description:
      'Mitsubishi Electric City Multi VRF systems deliver industry-benchmark inverter control and heat-exchanger efficiency for multi-zone commercial and luxury residential environments.',
    specs: [
      { label: 'Capacity Range', value: '6 HP to 54 HP' },
      { label: 'Technology', value: 'Inverter Driven Scroll Compressor' },
      { label: 'Control Integration', value: 'BACnet / Modbus / Central Touch Screen' },
      { label: 'Sound Level', value: 'Ultra-low indoor acoustic profile' },
    ],
    features: [
      'Precise room-by-room temperature stability',
      'Compact outdoor footprint for space-constrained rooftops',
      'High corrosion-resistant outdoor coil coating',
    ],
    applications: ['Luxury Residences', 'IT Parks', 'Boutique Hotels', 'Boardrooms'],
    benefits: ['Exceptional reliability', 'Low acoustic signature', 'Seamless BMS integration'],
  },
  {
    slug: 'carrier-ductable-commercial-ac',
    name: 'Carrier Commercial Ductable Split AC',
    brand: 'Carrier',
    model: 'Carrier Ducted High-Static Series',
    categorySlug: 'ductable-air-conditioners',
    categoryName: 'Ductable Air Conditioners',
    image: '/assets/products/ductable-jet-nozzle-unit.webp',
    gallery: [
      '/assets/products/commercial-heavy-ductable-unit.jpg',
      '/assets/products/carrier-outdoor.jpg',
      '/assets/products/carrier-indoor.webp',
    ],
    shortDescription:
      'Heavy-duty concealed ductable air conditioning unit built for continuous commercial cooling and long duct throws.',
    description:
      'Carrier ductable split units provide reliable cooling across partitioned offices, retail floors, and banquet halls with high external static pressure and serviceable fan assemblies.',
    specs: [
      { label: 'Tonnage Options', value: '3.0 TR, 5.5 TR, 8.5 TR, 11 TR, 16.5 TR' },
      { label: 'Static Pressure', value: 'High-Static Adjustable Blower' },
      { label: 'Power Supply', value: '3-Phase, 415V, 50Hz' },
      { label: 'Refrigerant', value: 'R410A / R32 (Model Dependent)' },
    ],
    features: [
      'Concealed above-ceiling installation with flexible diffuser layout',
      'Scroll compressor with phase-reversal and overload protection',
      'Optional fresh air intake integration',
    ],
    applications: ['Offices', 'Supermarkets', 'Showrooms', 'Banquet Halls'],
    benefits: ['Uniform air distribution', 'Durable commercial build', 'Easy filter access'],
  },
  {
    slug: 'voltas-cassette-air-conditioner',
    name: 'Voltas 4-Way Cassette Air Conditioner',
    brand: 'Voltas',
    model: 'Voltas Commercial Cassette Series',
    categorySlug: 'cassette-air-conditioners',
    categoryName: 'Cassette Air Conditioners',
    image: '/assets/products/voltas-indoor.jpg',
    gallery: ['/assets/products/voltas-indoor.jpg', '/assets/products/voltas-outdoor.jpg'],
    shortDescription:
      '360-degree ceiling cassette AC offering uniform 4-way airflow and built-in condensate drain pump.',
    description:
      'Designed for false-ceiling commercial interiors, Voltas 4-Way Cassette units deliver balanced multi-directional airflow, independent louver control, and clean ceiling integration.',
    specs: [
      { label: 'Tonnage Options', value: '1.5 TR, 2.0 TR, 3.0 TR, 4.0 TR' },
      { label: 'Airflow', value: '4-Way / 360° Swing' },
      { label: 'Drain Pump', value: 'Built-in High-Lift Condensate Pump' },
      { label: 'Control', value: 'Wireless Remote + Optional Wired Controller' },
    ],
    features: [
      'Slim chassis fits standard false ceiling voids',
      'Fresh air knockout provision',
      'Washable anti-dust pre-filter',
    ],
    applications: ['Corporate Cabins', 'Retail Stores', 'Restaurants', 'Clinics'],
    benefits: ['Even cooling without cold drafts', 'Saves wall space', 'Fast installation'],
  },
  {
    slug: 'o-general-inverter-split-ac',
    name: 'O General Heavy-Duty Inverter Split AC',
    brand: 'O General',
    model: 'ASGG / Tropical Inverter Series',
    categorySlug: 'split-air-conditioners',
    categoryName: 'Split Air Conditioners',
    image: '/assets/products/ogeneral-indoor.jpg',
    gallery: ['/assets/products/ogeneral-indoor.jpg', '/assets/products/ogeneral-outdoor.jpg'],
    shortDescription:
      'High-ambient tropical inverter split air conditioner built for powerful cooling even in extreme summer heat.',
    description:
      'O General inverter split units are renowned for rapid pull-down cooling, high airflow throw, and robust condenser performance under harsh Indian summer conditions.',
    specs: [
      { label: 'Tonnage Options', value: '1.0 TR, 1.5 TR, 2.0 TR, 2.5 TR' },
      { label: 'Compressor', value: 'Hyper-Tropical Twin Rotary Inverter' },
      { label: 'Coil', value: '100% Grooved Copper' },
      { label: 'Max Ambient', value: '55°C Operating Range' },
    ],
    features: [
      'Long-distance airflow throw for large bedrooms and halls',
      'Coated outdoor heat exchanger for coastal & humid climates',
      'Quiet indoor operation mode',
    ],
    applications: ['Residential Bedrooms & Living Rooms', 'Executive Cabins', 'Clinics'],
    benefits: ['Unmatched peak-summer cooling', 'Long service life', 'Energy-saving inverter'],
  },
  {
    slug: 'hitachi-inverter-split-duct-lineup',
    name: 'Hitachi Commercial & Split AC Series',
    brand: 'Hitachi',
    model: 'Hitachi Tropical Inverter / Set-Free',
    categorySlug: 'split-air-conditioners',
    categoryName: 'Split Air Conditioners',
    image: '/assets/products/hitachi-indoor.jpg',
    gallery: ['/assets/products/hitachi-indoor.jpg', '/assets/products/hitachi-outdoor.jpg'],
    shortDescription:
      'Reliable inverter split and commercial air conditioning units engineered for consistent indoor comfort.',
    description:
      'Hitachi air conditioning units combine efficient heat-exchange technology with durable compressor protection for both residential and light-commercial projects.',
    specs: [
      { label: 'Tonnage Options', value: '1.5 TR to 2.0 TR (Split) / VRF Modules' },
      { label: 'Technology', value: 'DC Inverter' },
      { label: 'Condenser', value: '100% Copper Tube' },
    ],
    features: [
      'Tropicalized compressor design',
      'Auto-restart and filter clean indicator',
      'Balanced indoor humidity control',
    ],
    applications: ['Homes & Apartments', 'Offices', 'Retail Outlets'],
    benefits: ['Consistent performance', 'Low maintenance', 'Trusted brand support'],
  },
  {
    slug: 'haier-dual-fan-vrf-outdoor',
    name: 'Haier Dual-Fan Inverter VRF / Commercial Unit',
    brand: 'Haier',
    model: 'MRV-5 / Dual-Fan Commercial Series',
    categorySlug: 'vrf-vrv-systems',
    categoryName: 'VRF / VRV Systems',
    image: '/assets/products/haier-outdoor-dual-fan.jpg',
    gallery: ['/assets/products/haier-outdoor-dual-fan.jpg'],
    shortDescription:
      'Dual-fan DC inverter outdoor unit offering compact footprint and flexible zoning for commercial projects.',
    description:
      'Haier MRV / commercial inverter units offer smart multi-zone cooling, rapid installation, and dependable performance across offices, hotels, and multi-room residences.',
    specs: [
      { label: 'Configuration', value: 'Dual-Fan Side/Top Discharge' },
      { label: 'Compressor', value: 'Full DC Inverter' },
      { label: 'Refrigerant', value: 'R410A' },
    ],
    features: [
      'Wide voltage operating tolerance',
      'Compact side-discharge options for balconies and ledges',
      'Smart centralized control compatibility',
    ],
    applications: ['Apartments', 'Offices', 'Boutique Commercial Spaces'],
    benefits: ['Space-saving outdoor placement', 'Fast commissioning', 'High efficiency'],
  },
  {
    slug: 'trane-chiller-plant-system',
    name: 'Trane Air-Cooled & Water-Cooled Chiller Systems',
    brand: 'Trane',
    model: 'Sintesis / CenTraVac / Screw Series',
    categorySlug: 'chillers',
    categoryName: 'Chillers',
    image: '/assets/products/trane-chiller-plant.jpg',
    gallery: [
      '/assets/products/trane-chiller-plant.jpg',
      '/assets/products/trane-outdoor.jpg',
      '/assets/products/trane-indoor.jpg',
    ],
    shortDescription:
      'Enterprise-grade chilled water plant equipment engineered for hospitals, IT parks, hotels, and large campuses.',
    description:
      'Trane chillers provide high-tonnage chilled water generation with industry-leading part-load efficiency, adaptive controls, and long-term operational stability.',
    specs: [
      { label: 'Capacity Range', value: '40 TR to 1000+ TR' },
      { label: 'Types', value: 'Air-Cooled Scroll/Screw & Water-Cooled Screw/Centrifugal' },
      { label: 'Controls', value: 'Adaptive Microprocessor Plant Controller' },
    ],
    features: [
      'High full-load and IPLV efficiency',
      'VFD-compatible compressors and fans',
      'Robust operation in demanding ambient conditions',
    ],
    applications: ['Multi-Specialty Hospitals', 'IT Parks', 'Large Hotels', 'Malls'],
    benefits: ['24/7 plant dependability', 'Reduced kW/TR energy draw', 'Long asset life'],
  },
  {
    slug: 'blue-star-tower-floor-standing-ac',
    name: 'Commercial Floor-Standing Tower AC',
    brand: 'Blue Star',
    model: 'Tower Split Series (3 TR – 4 TR)',
    categorySlug: 'tower-air-conditioners',
    categoryName: 'Tower Air Conditioners',
    image: '/assets/products/bluestar-tower-ac.webp',
    gallery: ['/assets/products/bluestar-lineup.jpg'],
    shortDescription:
      'Powerful floor-standing tower air conditioner for lobbies, banquet halls, and spaces without false ceilings.',
    description:
      'Floor-standing tower ACs deliver high-velocity long-throw cooling for reception lobbies, showrooms, and halls where ceiling mounting or ducting is impractical.',
    specs: [
      { label: 'Tonnage', value: '3.0 TR / 4.0 TR' },
      { label: 'Mounting', value: 'Floor-Standing Vertical Tower' },
      { label: 'Air Throw', value: 'Long-Distance Wide-Angle Louver' },
    ],
    features: [
      'No false ceiling required',
      'Rapid cooling for high-occupancy lobbies',
      'Sleek vertical corporate finish',
    ],
    applications: ['Hotel Lobbies', 'Banquet Halls', 'Showrooms', 'Waiting Lounges'],
    benefits: ['Minimal installation civil work', 'High air throw', 'Easy maintenance'],
  },
  {
    slug: 'double-skin-ahu-system',
    name: 'Double-Skin Air Handling Unit (AHU)',
    brand: 'Multi-Brand Engineered',
    model: 'Custom CFM Double-Skin AHU',
    categorySlug: 'ahu',
    categoryName: 'Air Handling Units (AHU)',
    image: '/assets/products/double-skin-ahu.jpg',
    gallery: ['/assets/industries/hotel-ahu.webp', '/assets/services/hvac_ahu_hall_clean.webp'],
    shortDescription:
      'Thermal-break double-skin AHUs with chilled water / DX coils and multi-stage filtration for central HVAC plants.',
    description:
      'Engineered to project airflow and static pressure requirements, our supplied AHUs feature PUF-insulated double-skin panels, stainless steel drain pans, and pre/fine/HEPA filter sections.',
    specs: [
      { label: 'Airflow Range', value: '2,000 CFM to 40,000+ CFM' },
      { label: 'Casing', value: '25mm / 43mm PUF Insulated Double-Skin' },
      { label: 'Filtration', value: 'G4 Pre-Filter + F7/F9 Bag Filter + Optional HEPA' },
    ],
    features: [
      'Hygienic sloped SS drain pan',
      'Didw / Plug fan options with VFD compatibility',
      'Easy-access inspection doors',
    ],
    applications: ['Hospitals', 'Pharmaceutical Facilities', 'Hotels', 'IT Parks'],
    benefits: ['Clean indoor air delivery', 'Low casing heat loss', 'Service-friendly layout'],
  },
  {
    slug: 'concealed-chilled-water-fcu',
    name: 'Concealed Chilled Water Fan Coil Unit (FCU)',
    brand: 'Multi-Brand Engineered',
    model: 'Ceiling Concealed FCU Series',
    categorySlug: 'fcu',
    categoryName: 'Fan Coil Units (FCU)',
    image: '/assets/products/concealed-fcu-unit.jpg',
    gallery: ['/assets/products/unit1-concealed.svg', '/assets/hvac/in-ceiling-concealed-ducted.jpg'],
    shortDescription:
      'Compact ceiling-concealed chilled water FCUs for individual room climate control in hotels, hospitals, and offices.',
    description:
      'Concealed FCUs connect to central chilled water risers to deliver quiet, independent room temperature control via wall thermostats and motorized 2-way/3-way valves.',
    specs: [
      { label: 'Airflow Range', value: '300 CFM to 1,200 CFM' },
      { label: 'Coil', value: '3-Row / 4-Row Copper Tube Aluminium Fin' },
      { label: 'Control', value: 'Digital Wall Thermostat + Motorized Valve' },
    ],
    features: [
      'Low-noise centrifugal fan assembly',
      'Galvanized steel casing with acoustic insulation',
      'Extended drain pan for valve package protection',
    ],
    applications: ['Hotel Guest Rooms', 'Hospital Wards', 'Private Office Cabins'],
    benefits: ['Quiet room comfort', 'Individual zone billing/control', 'Compact ceiling height'],
  },
  {
    slug: 'central-smart-hvac-accessories',
    name: 'Central Touch Controllers, Copper Piping & Accessories',
    brand: 'Multi-Brand',
    model: 'BMS / Central Touch & Low-Side Accessories',
    categorySlug: 'hvac-accessories',
    categoryName: 'HVAC Accessories',
    image: '/assets/products/hvac-accessories-kit.jpg',
    gallery: ['/assets/hvac/central-touch-smart-screen.jpg', '/assets/hvac/vrf-refrigerant-rooftop-piping.jpg'],
    shortDescription:
      'Centralized touch-screen VRF controllers, Wi-Fi gateways, insulated copper tubes, grilles, and diffusers.',
    description:
      'Complete range of genuine HVAC installation and control accessories including central touch-screen controllers, Y-joints, nitrile rubber insulation, GI dampers, and linear slot diffusers.',
    specs: [
      { label: 'Controls', value: 'Central Touch Screen, Wired Remote, BMS Gateways' },
      { label: 'Piping', value: 'ASTM B280 Seamless Copper + Closed-Cell Nitrile Insulation' },
    ],
    features: [
      'Centralized scheduling and temperature locking',
      'High-grade refrigerant distribution Y-joints',
      'Powder-coated aluminium supply/return grilles',
    ],
    applications: ['All Commercial & Residential HVAC Projects'],
    benefits: ['Single-source project supply', 'Consistent installation quality'],
  },
  {
    slug: 'commercial-refrigeration-condensing-units',
    name: 'Commercial Refrigeration & Cold-Room Condensing Units',
    brand: 'Carrier / Blue Star',
    model: 'Cold-Chain Condensing & Evaporator Series',
    categorySlug: 'refrigeration-equipment',
    categoryName: 'Refrigeration Equipment',
    image: '/assets/products/carrier-condensing-unit.jpg',
    gallery: ['/assets/products/carrier-outdoor.jpg'],
    shortDescription:
      'Reliable refrigeration condensing units and evaporators for hospitality cold rooms, pharma storage, and commercial kitchens.',
    description:
      'Designed for medium- and low-temperature cold storage, our refrigeration equipment range supports hotels, restaurants, and healthcare facilities.',
    specs: [
      { label: 'Temp Range', value: '+2°C to +8°C (Chiller) / -18°C to -22°C (Freezer)' },
      { label: 'Refrigerants', value: 'R404A / R448A / R134a' },
    ],
    features: ['Weatherproof outdoor condensing housing', 'High-efficiency evaporator coils'],
    applications: ['Hotel & Restaurant Cold Rooms', 'Pharmaceutical Storage'],
    benefits: ['Temperature stability', 'Dependable compressor protection'],
  },
  {
    slug: 'industrial-ventilation-blowers-erv',
    name: 'Treated Fresh Air & Ventilation Blowers',
    brand: 'Multi-Brand Engineered',
    model: 'TFA / ERV / Centrifugal Blower Series',
    categorySlug: 'ventilation-equipment',
    categoryName: 'Ventilation Equipment',
    image: '/assets/products/rooftop-ventilation-blowers.webp',
    gallery: ['/assets/services/hvac_rooftop_ahu_blowers.webp'],
    shortDescription:
      'Energy recovery ventilators, inline fans, and heavy-duty centrifugal blowers for commercial and industrial ventilation.',
    description:
      'Engineered air-movement equipment for fresh-air supply, kitchen exhaust, and basement ventilation across commercial buildings.',
    specs: [
      { label: 'Types', value: 'ERV, Inline Duct Fans, Cabinet Fans, Centrifugal Blowers' },
      { label: 'Motor', value: 'IE2 / IE3 / EC High-Efficiency Motors' },
    ],
    features: ['Statically and dynamically balanced impellers', 'Low vibration mounting'],
    applications: ['Commercial Kitchens', 'Basements', 'Offices', 'Hospitals'],
    benefits: ['Improved indoor air exchange', 'Reliable continuous duty'],
  },
  {
    slug: 'genuine-hvac-spare-parts',
    name: 'Genuine HVAC Spare Parts & Inverter PCBs',
    brand: 'Multi-Brand',
    model: 'OEM Compressors, PCBs, Sensors & Motors',
    categorySlug: 'hvac-spare-parts',
    categoryName: 'HVAC Spare Parts',
    image: '/assets/products/hvac-refrigeration-spare-parts.webp',
    gallery: ['/assets/hvac/outdoor-unit-control-pcb.jpg', '/assets/hvac/outdoor-unit-testing-gauges.jpg'],
    shortDescription:
      'Authentic replacement inverter PCBs, scroll/rotary compressors, EEVs, fan motors, and thermistors for major HVAC brands.',
    description:
      'Keep your commercial and residential HVAC assets running reliably with verified OEM spare parts sourced and installed by trained technicians.',
    specs: [
      { label: 'Coverage', value: 'Inverter PCBs, Fan Motors, Compressors, EEV Coils, Sensors' },
      { label: 'Brands Supported', value: 'Blue Star, Voltas, Carrier, Mitsubishi, Hitachi, Haier, Trane, O General' },
    ],
    features: ['OEM-matched electrical and refrigerant components', 'Tested prior to handover'],
    applications: ['HVAC Repair & AMC Maintenance'],
    benefits: ['Restores original factory reliability', 'Minimizes repeat breakdowns'],
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug) {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}
