// Configurable business contact placeholders for LISA DISTRIBUTOR.
// Replace these values with official business contact details before production launch.
export const BUSINESS_INFO = {
  name: 'LISA DISTRIBUTOR',
  tagline: 'Healthcare Furniture & Equipment',
  listingNote: 'Medical & Hospital Furniture Distribution',
  phoneDisplay: '+91 00000 00000 (Placeholder)',
  phoneHref: null, // Set to 'tel:+91XXXXXXXXXX' once verified
  emailDisplay: 'sales@lisadistributor-demo.example (Placeholder)',
  addressDisplay: 'Business Address Line, City, State — PIN (Placeholder)',
  businessHours: 'Business Hours Placeholder (Mon – Sat)',
  // Replace with official WhatsApp number in international format without '+' or spaces
  whatsappNumber: '910000000000',
  whatsappPrefill:
    'Hello LISA DISTRIBUTOR, I would like to enquire about medical and hospital furniture solutions for our facility.',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
]

export const PRODUCT_CATEGORIES = [
  {
    id: 'hospital-beds',
    name: 'Hospital Beds',
    shortDescription: 'General ward and recovery beds designed for patient comfort and daily clinical care.',
    image: '/images/semi-fowler-bed.jpg',
    alt: 'Adjustable hospital bed with protective side rails in a clean studio setting',
  },
  {
    id: 'exam-chairs',
    name: 'Medical & Examination Chairs',
    shortDescription: 'Ergonomic positioning chairs tailored for outpatient consultations and procedures.',
    image: '/images/exam-chair.jpg',
    alt: 'Hydraulic patient examination chair with slate-teal medical upholstery',
  },
  {
    id: 'exam-tables',
    name: 'Examination Tables & Couches',
    shortDescription: 'Sturdy examination couches with easy-clean upholstery for clinics and check-up rooms.',
    image: '/images/exam-couch.jpg',
    alt: 'Medical examination couch with adjustable backrest and step stool',
  },
  {
    id: 'stretcher-trolleys',
    name: 'Patient Transfer & Stretcher Trolleys',
    shortDescription: 'Smooth-rolling emergency and transfer trolleys engineered for safe patient movement.',
    image: '/images/stretcher-trolley.jpg',
    alt: 'Hydraulic patient transfer stretcher trolley with side rails and IV pole',
  },
  {
    id: 'medical-trolleys',
    name: 'Medical Trolleys & Utility Furniture',
    shortDescription: 'Hygienic stainless steel dressing carts, lockers, and clinical utility storage.',
    image: '/images/dressing-trolley.jpg',
    alt: 'Brushed stainless steel two-tier medical dressing trolley',
  },
  {
    id: 'waiting-furniture',
    name: 'Waiting Room & Clinic Furniture',
    shortDescription: 'Calm, durable lobby seating and reception furniture built for busy healthcare spaces.',
    image: '/images/waiting-furniture.jpg',
    alt: 'Modern three-seater hospital waiting room bench with navy cushions',
  },
  {
    id: 'icu-fowler-beds',
    name: 'ICU & Fowler Beds',
    shortDescription: 'Multi-position manual and electric beds crafted for critical care and recovery units.',
    image: '/images/electric-icu-bed.jpg',
    alt: 'Motorized electric ICU hospital bed with split side rails',
  },
  {
    id: 'medical-accessories',
    name: 'Medical Accessories & Support Equipment',
    shortDescription: 'Essential bedside tables, IV stands, clinical stools, and patient support add-ons.',
    image: '/images/medical-accessories.jpg',
    alt: 'Set of stainless steel IV stand, revolving medical stool, overbed table, and footstool',
  },
]

export const FEATURED_PRODUCTS = [
  {
    id: 'semi-fowler-bed',
    name: 'Semi Fowler Hospital Bed',
    categoryId: 'hospital-beds',
    categoryLabel: 'Hospital Beds',
    image: '/images/semi-fowler-bed.jpg',
    shortDescription:
      'Adjustable backrest ward bed combining sturdy frame construction with everyday patient comfort.',
    fullDescription:
      'Designed for general wards, recovery areas, and nursing homes, the Semi Fowler Hospital Bed offers smooth backrest elevation to assist resting, reading, and post-procedure care. Its clean, easy-to-sanitize surfaces and protective side rails help streamline daily nursing routines.',
    highlights: [
      'Adjustable backrest positioning for patient comfort',
      'Clean powder-coated frame suited for clinical environments',
      'Collapsible safety side rails for assisted ingress and egress',
      'Smooth-rolling casters with locking support',
    ],
    typicalUse: 'General wards, nursing homes, recovery rooms, and small hospitals.',
  },
  {
    id: 'manual-fowler-bed',
    name: 'Manual Fowler Bed',
    categoryId: 'icu-fowler-beds',
    categoryLabel: 'ICU & Fowler Beds',
    image: '/images/manual-fowler-bed.jpg',
    shortDescription:
      'Two-crank manual bed offering independent backrest and knee-rest elevation for clinical care.',
    fullDescription:
      'The Manual Fowler Bed provides dependable mechanical adjustment without relying on power supply. Equipped with dual foldable crank handles, it allows caregivers to independently set head and knee elevation to improve circulation, posture, and bedside comfort across inpatient units.',
    highlights: [
      'Dual manual crank adjustment for backrest and knee section',
      'Foldable foot-end crank handles to maximize aisle clearance',
      'Molded head and foot panels designed for straightforward cleaning',
      'Practical choice for multi-bed hospital wards and clinics',
    ],
    typicalUse: 'Inpatient hospital wards, orthopedic recovery rooms, and nursing homes.',
  },
  {
    id: 'electric-icu-bed',
    name: 'Electric ICU Bed',
    categoryId: 'icu-fowler-beds',
    categoryLabel: 'ICU & Fowler Beds',
    image: '/images/electric-icu-bed.jpg',
    shortDescription:
      'Motorized intensive care bed with multi-position controls and integrated split safety rails.',
    fullDescription:
      'Built for demanding critical care settings, the Electric ICU Bed enables smooth motorized positioning for patient care, airway management, and staff ergonomics. Split tuck-away side rails, accessible control panels, and integrated accessory sockets support organized bedside workflows.',
    highlights: [
      'Smooth motorized positioning for intensive care requirements',
      'Split tuck-away safety rails with integrated side controls',
      'Dedicated sockets for IV poles and bedside care accessories',
      'Heavy-duty mobile base with central locking orientation',
    ],
    typicalUse: 'Intensive care units (ICU), high-dependency units (HDU), and critical care centers.',
  },
  {
    id: 'exam-couch',
    name: 'Medical Examination Couch',
    categoryId: 'exam-tables',
    categoryLabel: 'Examination Tables & Couches',
    image: '/images/exam-couch.jpg',
    shortDescription:
      'Stable examination table with cushioned wipe-clean upholstery and adjustable headrest.',
    fullDescription:
      'A foundational piece for outpatient consultation rooms, the Medical Examination Couch balances patient support with durable everyday construction. The elevated backrest accommodates diverse physical examinations while smooth vinyl upholstery supports rapid room turnaround between appointments.',
    highlights: [
      'Adjustable backrest section for flexible examination posture',
      'Easy-to-wipe medical upholstery for routine hygiene',
      'Integrated paper roll holder at the head end',
      'Clean open-frame silhouette suitable for compact clinics',
    ],
    typicalUse: 'Outpatient clinics, diagnostic centers, consultation rooms, and nursing homes.',
  },
  {
    id: 'hydraulic-exam-chair',
    name: 'Hydraulic Patient Examination Chair',
    categoryId: 'exam-chairs',
    categoryLabel: 'Medical & Examination Chairs',
    image: '/images/exam-chair.jpg',
    shortDescription:
      'Height-adjustable clinical chair with articulated backrest and supportive ergonomic contours.',
    fullDescription:
      'Engineered for specialty consultations and minor procedures, the Hydraulic Patient Examination Chair allows clinicians to smoothly adjust patient height and seating angle. Its supportive cushioned profile and balanced pedestal base deliver stability and comfort during longer appointments.',
    highlights: [
      'Smooth hydraulic height adjustment for ergonomic working posture',
      'Articulated backrest and leg support for versatile positioning',
      'Protective armrest geometry for patient reassurance',
      'Low-maintenance upholstery with sleek clinical styling',
    ],
    typicalUse: 'Specialty clinics, ENT & outpatient practices, and diagnostic suites.',
  },
  {
    id: 'stretcher-trolley',
    name: 'Patient Transfer Stretcher Trolley',
    categoryId: 'stretcher-trolleys',
    categoryLabel: 'Patient Transfer & Stretcher Trolleys',
    image: '/images/stretcher-trolley.jpg',
    shortDescription:
      'Maneuverable transfer stretcher with fold-down side rails, IV pole, and locking wheels.',
    fullDescription:
      'Designed to facilitate safe movement between emergency bays, wards, and diagnostic rooms, the Patient Transfer Stretcher Trolley combines smooth directional rolling with protective patient restraints. Dedicated under-frame storage and an upright IV pole keep essentials secure in transit.',
    highlights: [
      'Fold-down side rails for safe lateral patient transfers',
      'Integrated IV pole and lower utility storage tray',
      'Smooth heavy-duty casters designed for hospital corridors',
      'Elevated head section to assist patient comfort during transport',
    ],
    typicalUse: 'Emergency departments, imaging suites, hospital corridors, and day-care centers.',
  },
  {
    id: 'dressing-trolley',
    name: 'Stainless Steel Dressing Trolley',
    categoryId: 'medical-trolleys',
    categoryLabel: 'Medical Trolleys & Utility Furniture',
    image: '/images/dressing-trolley.jpg',
    shortDescription:
      'Two-tier stainless steel clinical cart with protective guard rails and integrated drawer.',
    fullDescription:
      'Ideal for dressing changes, routine ward rounds, and treatment preparation, the Stainless Steel Dressing Trolley keeps instruments and supplies neatly organized within reach. Three-sided shelf guard rails help prevent accidental slips while smooth swivel casters ensure quiet mobility.',
    highlights: [
      'Corrosion-resistant brushed stainless steel shelf construction',
      'Guard rails around both shelves for secure instrument placement',
      'Integrated utility drawer for neatly separated consumables',
      'Effortless push handle and quiet swivel caster wheels',
    ],
    typicalUse: 'Treatment rooms, minor OT suites, nursing stations, and outpatient clinics.',
  },
  {
    id: 'bedside-locker',
    name: 'Hospital Bedside Locker',
    categoryId: 'medical-trolleys',
    categoryLabel: 'Medical Trolleys & Utility Furniture',
    image: '/images/bedside-locker.jpg',
    shortDescription:
      'Compact patient bedside cabinet with raised top tray, sliding drawer, and ventilated cabinet.',
    fullDescription:
      'Bringing order and convenience to every patient room, the Hospital Bedside Locker provides dedicated space for personal belongings, water flasks, and care essentials. The raised-lip top edge helps contain spills while compact proportions fit neatly beside standard hospital and ICU beds.',
    highlights: [
      'Raised-lip waterproof top surface for everyday bedside items',
      'Smooth sliding drawer paired with lower storage compartment',
      'Side rail convenience for towel or small accessory hanging',
      'Clean rounded profile designed for simple wipe-down care',
    ],
    typicalUse: 'Private patient suites, semi-private rooms, general wards, and nursing homes.',
  },
]

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Quality-Focused Solutions',
    description: 'Thoughtfully selected furniture tailored to withstand everyday clinical workflows.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Diverse Product Range',
    description: 'From ward beds and ICU units to examination tables, trolleys, and waiting room seating.',
    icon: 'Layers',
  },
  {
    title: 'Healthcare Industry Support',
    description: 'Attentive B2B assistance to help facilities choose practical equipment configurations.',
    icon: 'HeartHandshake',
  },
]

export const INDUSTRIES = [
  {
    name: 'Hospitals',
    description: 'Comprehensive furniture ranges for wards, ICUs, emergency corridors, and patient suites.',
    icon: 'Hospital',
  },
  {
    name: 'Clinics',
    description: 'Compact, modern examination tables, chairs, stools, and reception seating.',
    icon: 'Stethoscope',
  },
  {
    name: 'Nursing Homes',
    description: 'Dependable adjustable beds, bedside storage, and patient comfort essentials.',
    icon: 'BedDouble',
  },
  {
    name: 'Diagnostic Centers',
    description: 'Functional patient transfer trolleys, couches, and waiting area seating solutions.',
    icon: 'Activity',
  },
  {
    name: 'Healthcare Institutions',
    description: 'Coordinated medical furniture options suited for multi-department infrastructure.',
    icon: 'Building2',
  },
  {
    name: 'Medical Consultants',
    description: 'Clean, professional consultation room furnishings that elevate patient experience.',
    icon: 'UserCheck',
  },
]

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Diverse Product Selection',
    description:
      'Access a wide variety of essential hospital furniture, patient care beds, clinical trolleys, and outpatient furnishings under one roof.',
    icon: 'LayoutGrid',
  },
  {
    number: '02',
    title: 'Practical Healthcare Solutions',
    description:
      'Every product category is oriented around real clinical utility — ease of cleaning, smooth mobility, and patient ergonomics.',
    icon: 'SlidersHorizontal',
  },
  {
    number: '03',
    title: 'Quality-Focused Equipment',
    description:
      'We emphasize sturdy frames, dependable mechanisms, and clean finishes suitable for busy healthcare environments.',
    icon: 'BadgeCheck',
  },
  {
    number: '04',
    title: 'Professional Business Support',
    description:
      'Clear product information and responsive enquiry assistance to help healthcare buyers plan with confidence.',
    icon: 'Headphones',
  },
]
