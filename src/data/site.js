export const NAV = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Contact', href: '/#contact' },
]

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000&q=80',
    alt: 'Financial professionals reviewing reports in a modern boardroom',
  },
  {
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2000&q=80',
    alt: 'Business team discussing financial performance at a meeting table',
  },
  {
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=2000&q=80',
    alt: 'Advisor reviewing accounting documents with a client in a corporate office',
  },
]

export const SERVICES = [
  {
    slug: 'tax-consultancy-compliance',
    icon: 'Calculator',
    title: 'Tax Consultancy & Compliance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Tax documents and calculator on a desk',
    description:
      'Practical tax support that keeps your business compliant and confident with KRA requirements.',
    intro:
      'Staying compliant with KRA requirements should not slow down your business. Joypendo Consultancy provides end-to-end tax support — from routine filings and eTIMS onboarding to VAT registration, TCC processing and compliance reviews — so you can focus on operations while your tax obligations stay accurate and on time.',
    items: [
      'Tax filing and returns',
      'KRA tax compliance support',
      'eTIMS implementation and support',
      'Electronic invoicing and ECM-related support',
      'Tax planning and advisory',
      'Tax compliance reviews',
      'Tax records and documentation management',
      'Compliance documents registration & compliance (VAT registration, TCC, etc.)',
    ],
    outcomes: [
      'On-time KRA filings and fewer penalties',
      'Clean, audit-ready tax records and documentation',
      'Confident eTIMS and electronic invoicing setup',
      'Registered VAT and TCC status where applicable',
    ],
  },
  {
    slug: 'accounting-financial-management',
    icon: 'BookOpenCheck',
    title: 'Accounting & Financial Management',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Accountant reviewing financial statements and ledgers',
    description:
      'Accurate records and clear reporting that give you a reliable view of business performance.',
    intro:
      'Reliable financial records are the foundation of good decisions. We manage day-to-day accounting, receivables and payables, cash flow, payroll and intercompany postings — and turn them into clear reports that show exactly where your business stands.',
    items: [
      'Accounts receivable management',
      'Accounts payable management',
      'Financial reporting',
      'Cash flow management',
      'Intercompany accounting and postings',
      'Financial record management',
      'Reconciliation and bookkeeping',
      'Payroll management',
    ],
    outcomes: [
      'Accurate, up-to-date books and reconciliations',
      'Clear monthly reporting for decision-making',
      'Organised receivables, payables and payroll',
      'Better visibility over cash flow',
    ],
  },
  {
    slug: 'auditing-internal-controls',
    icon: 'ShieldCheck',
    title: 'Auditing & Internal Controls',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Auditors reviewing documents during an internal audit',
    description:
      'Independent review and control assessment that strengthens financial accuracy and accountability.',
    intro:
      'An independent review catches problems before they become costly. We examine financial records, verify accounting entries, assess your internal controls and recommend practical improvements that strengthen accuracy and accountability across your organisation.',
    items: [
      'Internal audit',
      'Financial records review',
      'Verification of accounting entries',
      'Internal controls assessment',
      'Identification of accounting discrepancies',
      'Recommendations for improved financial accuracy',
    ],
    outcomes: [
      'Early identification of discrepancies and control gaps',
      'Verified accounting entries and records',
      'Practical recommendations to strengthen controls',
      'Greater confidence in reported numbers',
    ],
  },
  {
    slug: 'stock-inventory-management',
    icon: 'Boxes',
    title: 'Stock & Inventory Management',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Warehouse shelves with organised inventory stock',
    description:
      'Better visibility and control over stock movements, records and inventory reporting.',
    intro:
      'Stock errors quietly eat into margins. We help you reconcile inventory, track stock movements, maintain reliable records and build control processes — so what is on the shelf matches what is on the books.',
    items: [
      'Stock reconciliation',
      'Inventory monitoring',
      'Stock movement tracking',
      'Inventory reporting',
      'Stock records management',
      'Inventory control processes',
    ],
    outcomes: [
      'Reconciled stock counts and records',
      'Clear tracking of stock movements',
      'Accurate inventory reporting',
      'Control processes that reduce losses',
    ],
  },
  {
    slug: 'business-compliance-licensing',
    icon: 'FileCheck2',
    title: 'Business Compliance & Licensing',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Business registration and compliance documentation',
    description:
      'End-to-end support for business registration, statutory licenses and construction compliance documentation.',
    intro:
      'From business registration and statutory licenses to NCA construction compliance documents, we handle the paperwork and follow-up so your organisation is properly registered, licensed and ready to operate without compliance interruptions.',
    items: [
      'Business registration support',
      'Processing of business licenses',
      'Statutory registrations & documentation',
      'NCA documents processing & assistance (construction)',
      'Regulatory compliance advisory',
      'License renewals and documentation',
    ],
    outcomes: [
      'Properly registered and licensed business operations',
      'NCA and statutory documents processed and in order',
      'Timely renewals and complete compliance files',
      'Clear advice on regulatory obligations',
    ],
  },
  {
    slug: 'financial-tax-literacy-training',
    icon: 'GraduationCap',
    title: 'Financial & Tax Literacy Training',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Professional training session on financial literacy',
    description:
      'Practical training sessions that equip business owners and teams with financial and tax knowledge.',
    intro:
      'Sound financial decisions come from understanding the numbers. We deliver practical, plain-language training for business owners and staff — covering financial literacy, tax compliance awareness, record-keeping, cash flow and budgeting.',
    items: [
      'Financial literacy for business owners',
      'Tax compliance awareness training',
      'Bookkeeping and record-keeping basics',
      'Cash flow and budgeting fundamentals',
      'Staff financial management workshops',
    ],
    outcomes: [
      'Owners and staff who understand key financial concepts',
      'Better internal record-keeping and tax awareness',
      'More confident budgeting and cash-flow management',
      'Practical workshops tailored to your team',
    ],
  },
]

export const WHY = [
  {
    icon: 'Briefcase',
    title: 'Professional Approach',
    text: 'Structured, accountable and focused on your business objectives.',
  },
  {
    icon: 'SearchCheck',
    title: 'Attention to Detail',
    text: 'Careful review of records and transactions to reduce errors.',
  },
  {
    icon: 'FileBarChart',
    title: 'Reliable Financial Reporting',
    text: 'Clear reports that support informed decision-making.',
  },
  {
    icon: 'Lightbulb',
    title: 'Business-Focused Solutions',
    text: 'Practical support tailored to how your business operates.',
  },
  {
    icon: 'Lock',
    title: 'Stronger Financial Controls',
    text: 'Processes that safeguard accuracy and accountability.',
  },
  {
    icon: 'Handshake',
    title: 'Client-Centred Support',
    text: 'Responsive guidance and continued partnership.',
  },
]

export const WHY_IMAGE = {
  src: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1200&q=80',
  alt: 'Business advisors reviewing financial performance in a modern office',
}

export const WHY_TAGLINE = {
  label: 'Our Commitment',
  text: 'Practical financial guidance built on accuracy, transparency and accountability.',
}

export const WHY_BANNER = {
  src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=80',
  alt: 'Modern corporate office interior with natural light',
}

export const APPROACH = [
  {
    step: '01',
    title: 'Understand',
    text: "Understand the client's business, financial operations and requirements.",
  },
  {
    step: '02',
    title: 'Assess',
    text: 'Review existing financial records, processes and operational challenges.',
  },
  {
    step: '03',
    title: 'Implement',
    text: 'Provide appropriate accounting, tax, auditing or stock management solutions.',
  },
  {
    step: '04',
    title: 'Support',
    text: 'Provide continued guidance and support to improve financial management.',
  },
]

export const INDUSTRIES = [
  {
    title: 'SMEs and Growing Businesses',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
    alt: 'Small business owners discussing financial documents',
  },
  {
    title: 'Retail and Wholesale',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Retail business counter with inventory',
  },
  {
    title: 'Professional Services',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    alt: 'Professional services team in a modern office',
  },
  {
    title: 'Manufacturing and Distribution',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80',
    alt: 'Industrial manufacturing and distribution facility',
  },
  {
    title: 'Construction',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Construction site with cranes and building structure under development',
  },
  {
    title: 'Corporate Organisations',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    alt: 'Corporate office building',
  },
]

export const INSIGHTS = [
  {
    slug: 'understanding-kra-tax-compliance',
    category: 'Tax Updates',
    date: '2024-01-01',
    title: 'Understanding KRA Tax Compliance for Your Business',
    excerpt: 'A practical overview of the key compliance areas every business should monitor.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Financial documents and calculator on a desk',
  },
  {
    slug: 'getting-started-with-etims',
    category: 'eTIMS Guides',
    date: '2024-01-01',
    title: 'Getting Started with eTIMS: What Businesses Need to Know',
    excerpt: 'An introduction to electronic invoicing and eTIMS implementation considerations.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Laptop showing business analytics dashboard',
  },
  {
    slug: 'accurate-financial-reporting-for-growth',
    category: 'Financial Management',
    date: '2024-01-01',
    title: 'Why Accurate Financial Reporting Matters for Growth',
    excerpt: 'How reliable reporting supports better business decisions and planning.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    alt: 'Team reviewing financial reports at a table',
  },
]

export const CONTACT = {
  companyName: 'Joypendo Consultancy',
  phone: '+254 721 525 267',
  whatsapp: '254721525267',
  email: 'nguthujoyous@gmail.com',
  altEmail: 'info@joypendo.co.ke',
  location: 'Nairobi, Kenya (office location placeholder)',
  social: {
    linkedin: '#',
    twitter: '#',
    facebook: '#',
  },
}