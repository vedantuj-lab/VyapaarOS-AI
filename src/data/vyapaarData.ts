export interface Customer {
  id: string;
  name: string;
  ownerName: string;
  city: string;
  segment: string;
  monthlyVolumeInr: number;
  outstandingInr: number;
  creditLimitInr: number;
  avgDelayDays: number;
  trustScore: number;
  riskTier: 'Low' | 'Moderate' | 'Elevated';
  primaryProducts: string[];
  recommendedNextMove: string;
  lastContact: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  city: string;
  category: string;
  onTimeRate: number;
  priceCompetitiveness: number;
  activePoInr: number;
  creditTermsDays: number;
  rating: 'Preferred' | 'Standard' | 'Review';
  leadTimeDays: number;
}

export interface Invoice {
  id: string;
  partyName: string;
  partyType: 'Customer' | 'Supplier';
  amountInr: number;
  issuedDate: string;
  dueDate: string;
  daysOverdue: number;
  status: 'Overdue' | 'Due Soon' | 'Paid' | 'Pending Approval';
  itemsSummary: string;
}

export interface WhatsappMessage {
  id: string;
  contactName: string;
  partyName: string;
  partyType: 'Customer' | 'Supplier' | 'Lead';
  timestamp: string;
  message: string;
  extractedSignal: string;
  signalCategory: 'Collection' | 'Lead' | 'Credit' | 'Opportunity' | 'Supply';
}

export interface CriticalDecision {
  id: string;
  priorityRank: number;
  severity: 'Critical' | 'High' | 'Ready' | 'Hold' | 'Growth';
  actionTag: string;
  title: string;
  entityName: string;
  impactInr: number;
  revenuePotentialInr: number;
  impactLabel: string;
  riskLevel: 'Critical' | 'Elevated' | 'Low';
  confidence: number;
  deadlineLabel: string;
  whyNow: string;
  evidenceChain: string[];
  primaryActionLabel: string;
  secondaryActionLabel: string;
  draftedMessage: string;
}

export interface OpportunityItem {
  id: string;
  customerId: string;
  customerName: string;
  city: string;
  currentCategory: string;
  predictedCategory: string;
  probability: number;
  expectedRevenueInr: number;
  evidence: string;
  recommendedPitch: string;
}

export const CUSTOMERS: Customer[] = [
  {
    id: 'CUST-01',
    name: 'Shree Ganesh Electricals',
    ownerName: 'Ramesh Agarwal',
    city: 'Pune',
    segment: 'Electrical Contractor',
    monthlyVolumeInr: 420000,
    outstandingInr: 85000,
    creditLimitInr: 150000,
    avgDelayDays: 18,
    trustScore: 76,
    riskTier: 'Elevated',
    primaryProducts: ['FR Copper Wires', 'Distribution Boards'],
    recommendedNextMove: 'Trigger soft-firm WhatsApp reminder + call before 12:30 PM',
    lastContact: '2 days ago',
  },
  {
    id: 'CUST-02',
    name: 'Patel Enterprises',
    ownerName: 'Harshad Patel',
    city: 'Ahmedabad',
    segment: 'Commercial Builder',
    monthlyVolumeInr: 310000,
    outstandingInr: 42000,
    creditLimitInr: 250000,
    avgDelayDays: 3,
    trustScore: 94,
    riskTier: 'Low',
    primaryProducts: ['Armoured Cables', 'FR House Wires'],
    recommendedNextMove: 'Pitch Modular Switchgear bundle (+₹50,000 margin)',
    lastContact: '4 hours ago',
  },
  {
    id: 'CUST-03',
    name: 'Laxmi Hardware Traders',
    ownerName: 'Suresh Gupta',
    city: 'Surat',
    segment: 'Retail Wholesaler',
    monthlyVolumeInr: 195000,
    outstandingInr: 164000,
    creditLimitInr: 150000,
    avgDelayDays: 31,
    trustScore: 41,
    riskTier: 'Elevated',
    primaryProducts: ['PVC Conduits', 'MCB Boxes'],
    recommendedNextMove: 'Delay ₹1.2L credit request until ₹64K overdue settles',
    lastContact: 'Yesterday',
  },
  {
    id: 'CUST-04',
    name: 'Metro Buildcon Infra',
    ownerName: 'Vikram Deshmukh',
    city: 'Mumbai',
    segment: 'EPC Contractor',
    monthlyVolumeInr: 580000,
    outstandingInr: 0,
    creditLimitInr: 400000,
    avgDelayDays: 4,
    trustScore: 91,
    riskTier: 'Low',
    primaryProducts: ['HT Cables', 'Industrial Switchgear'],
    recommendedNextMove: 'Follow up ₹4.2L BOQ quote sent 19 hours ago',
    lastContact: '19 hours ago',
  },
  {
    id: 'CUST-05',
    name: 'Navrang Cables & Switchgear',
    ownerName: 'Kiran Shah',
    city: 'Vadodara',
    segment: 'Industrial Panel Builder',
    monthlyVolumeInr: 365000,
    outstandingInr: 68000,
    creditLimitInr: 250000,
    avgDelayDays: 6,
    trustScore: 89,
    riskTier: 'Low',
    primaryProducts: ['MCCB Panels', 'Control Cables'],
    recommendedNextMove: 'Approve standard 30-day cycle for upcoming ₹1.1L PO',
    lastContact: '1 day ago',
  },
  {
    id: 'CUST-06',
    name: 'Kaveri Industrial Works',
    ownerName: 'Mahesh Iyer',
    city: 'Bengaluru',
    segment: 'Factory Maintenance',
    monthlyVolumeInr: 275000,
    outstandingInr: 52000,
    creditLimitInr: 200000,
    avgDelayDays: 7,
    trustScore: 86,
    riskTier: 'Low',
    primaryProducts: ['Submersible Cables', 'LED Highbays'],
    recommendedNextMove: 'Cross-sell surge protection devices for Q2 plant audit',
    lastContact: '3 days ago',
  },
  {
    id: 'CUST-07',
    name: 'Bharat Infra Projects',
    ownerName: 'Anil Sharma',
    city: 'Jaipur',
    segment: 'Government Contractor',
    monthlyVolumeInr: 490000,
    outstandingInr: 145000,
    creditLimitInr: 300000,
    avgDelayDays: 14,
    trustScore: 72,
    riskTier: 'Moderate',
    primaryProducts: ['Streetlight Poles', 'Armoured Cables'],
    recommendedNextMove: 'Collect 50% milestone invoice before next site dispatch',
    lastContact: '5 days ago',
  },
  {
    id: 'CUST-08',
    name: 'Vardhman Trade Links',
    ownerName: 'Nitin Jain',
    city: 'Indore',
    segment: 'Regional Distributor',
    monthlyVolumeInr: 240000,
    outstandingInr: 38000,
    creditLimitInr: 180000,
    avgDelayDays: 5,
    trustScore: 88,
    riskTier: 'Low',
    primaryProducts: ['Modular Switches', 'Ceiling Fans'],
    recommendedNextMove: 'Offer early-bird 2% rebate on ₹95K pre-summer order',
    lastContact: '12 hours ago',
  },
  {
    id: 'CUST-09',
    name: 'Deccan Power Solutions',
    ownerName: 'Prakash Reddy',
    city: 'Hyderabad',
    segment: 'Solar EPC',
    monthlyVolumeInr: 390000,
    outstandingInr: 92000,
    creditLimitInr: 250000,
    avgDelayDays: 11,
    trustScore: 79,
    riskTier: 'Moderate',
    primaryProducts: ['DC Solar Cables', 'ACDB Boxes'],
    recommendedNextMove: 'Schedule payment follow-up aligned with DISCOM release',
    lastContact: '2 days ago',
  },
  {
    id: 'CUST-10',
    name: 'Ambika Hardware & Mill Store',
    ownerName: 'Deepak Verma',
    city: 'Ludhiana',
    segment: 'Industrial Supply',
    monthlyVolumeInr: 155000,
    outstandingInr: 74000,
    creditLimitInr: 120000,
    avgDelayDays: 22,
    trustScore: 54,
    riskTier: 'Elevated',
    primaryProducts: ['Earthing Strips', 'Copper Lugs'],
    recommendedNextMove: 'Switch new orders to 50% advance UPI settlement',
    lastContact: '6 days ago',
  },
  {
    id: 'CUST-11',
    name: 'Saraswati Realtech Ventures',
    ownerName: 'Rajesh Kulkarni',
    city: 'Nashik',
    segment: 'Residential Developer',
    monthlyVolumeInr: 330000,
    outstandingInr: 61000,
    creditLimitInr: 220000,
    avgDelayDays: 8,
    trustScore: 84,
    riskTier: 'Low',
    primaryProducts: ['FR Wires', 'Modular Plates'],
    recommendedNextMove: 'Lock Q2 rate contract for Tower B electrical fit-out',
    lastContact: '1 day ago',
  },
  {
    id: 'CUST-12',
    name: 'Mehta Brothers Engineering',
    ownerName: 'Sanjay Mehta',
    city: 'Rajkot',
    segment: 'Machine OEM',
    monthlyVolumeInr: 215000,
    outstandingInr: 29000,
    creditLimitInr: 160000,
    avgDelayDays: 2,
    trustScore: 95,
    riskTier: 'Low',
    primaryProducts: ['Flexible Control Wires', 'Relay Panels'],
    recommendedNextMove: 'Priority dispatch for repeat 40-coil monthly order',
    lastContact: '8 hours ago',
  },
  {
    id: 'CUST-13',
    name: 'Narmada Agro Cold Chain',
    ownerName: 'Vivek Tiwari',
    city: 'Bhopal',
    segment: 'Cold Storage Infra',
    monthlyVolumeInr: 285000,
    outstandingInr: 112000,
    creditLimitInr: 180000,
    avgDelayDays: 19,
    trustScore: 63,
    riskTier: 'Moderate',
    primaryProducts: ['Heavy Duty Starters', 'Armoured Cables'],
    recommendedNextMove: 'Confirm RTGS UTR before releasing compressor panel',
    lastContact: '3 days ago',
  },
  {
    id: 'CUST-14',
    name: 'Chawla Lighting & Decor',
    ownerName: 'Gaurav Chawla',
    city: 'Gurugram',
    segment: 'Showroom Retailer',
    monthlyVolumeInr: 260000,
    outstandingInr: 44000,
    creditLimitInr: 200000,
    avgDelayDays: 6,
    trustScore: 85,
    riskTier: 'Low',
    primaryProducts: ['Architectural LEDs', 'Smart Dimmers'],
    recommendedNextMove: 'Bundle smart dimmer demo kit with next ₹80K stock run',
    lastContact: '16 hours ago',
  },
  {
    id: 'CUST-15',
    name: 'Tirupati Metro Rail Vendors',
    ownerName: 'Arjun Nair',
    city: 'Kochi',
    segment: 'Transit Contractor',
    monthlyVolumeInr: 445000,
    outstandingInr: 98000,
    creditLimitInr: 350000,
    avgDelayDays: 9,
    trustScore: 82,
    riskTier: 'Low',
    primaryProducts: ['Zero-Halogen LSZH Wires', 'Cable Trays'],
    recommendedNextMove: 'Send compliance certificates for Phase 2 tender bid',
    lastContact: '2 days ago',
  },
];

export const SUPPLIERS: Supplier[] = [
  {
    id: 'SUP-01',
    name: 'Jindal Wire & Polymers',
    contactPerson: 'Vikash Jindal',
    city: 'Bhiwadi',
    category: 'Copper & FR Wires',
    onTimeRate: 98,
    priceCompetitiveness: 96,
    activePoInr: 240000,
    creditTermsDays: 45,
    rating: 'Preferred',
    leadTimeDays: 2,
  },
  {
    id: 'SUP-02',
    name: 'Polycab Authorised Hub West',
    contactPerson: 'Manish Doshi',
    city: 'Thane',
    category: 'Armoured & HT Cables',
    onTimeRate: 95,
    priceCompetitiveness: 91,
    activePoInr: 310000,
    creditTermsDays: 30,
    rating: 'Preferred',
    leadTimeDays: 3,
  },
  {
    id: 'SUP-03',
    name: 'L&T Switchgear Regional',
    contactPerson: 'Rohan Kulkarni',
    city: 'Pune',
    category: 'MCCB & Distribution Gear',
    onTimeRate: 94,
    priceCompetitiveness: 88,
    activePoInr: 185000,
    creditTermsDays: 30,
    rating: 'Preferred',
    leadTimeDays: 4,
  },
  {
    id: 'SUP-04',
    name: 'Havells Industrial Depot',
    contactPerson: 'Sandeep Kapoor',
    city: 'Noida',
    category: 'Modular Switches & Fans',
    onTimeRate: 92,
    priceCompetitiveness: 89,
    activePoInr: 145000,
    creditTermsDays: 30,
    rating: 'Standard',
    leadTimeDays: 3,
  },
  {
    id: 'SUP-05',
    name: 'Finolex Cable Supply Corp',
    contactPerson: 'Amol Chavan',
    city: 'Pimpri',
    category: 'House & Submersible Wires',
    onTimeRate: 90,
    priceCompetitiveness: 87,
    activePoInr: 120000,
    creditTermsDays: 21,
    rating: 'Standard',
    leadTimeDays: 5,
  },
  {
    id: 'SUP-06',
    name: 'Anchor Panasonic Wholesaler',
    contactPerson: 'Tarun Parekh',
    city: 'Ahmedabad',
    category: 'Modular Accessories',
    onTimeRate: 93,
    priceCompetitiveness: 90,
    activePoInr: 95000,
    creditTermsDays: 30,
    rating: 'Preferred',
    leadTimeDays: 2,
  },
  {
    id: 'SUP-07',
    name: 'Surya Roshni Lighting Hub',
    contactPerson: 'Neha Bansal',
    city: 'Delhi',
    category: 'Commercial LED Luminaires',
    onTimeRate: 86,
    priceCompetitiveness: 92,
    activePoInr: 78000,
    creditTermsDays: 30,
    rating: 'Standard',
    leadTimeDays: 6,
  },
  {
    id: 'SUP-08',
    name: 'KEI Heavy Cable Depot',
    contactPerson: 'Praveen Gupta',
    city: 'Bhiwandi',
    category: 'Industrial HT/LT Cables',
    onTimeRate: 89,
    priceCompetitiveness: 85,
    activePoInr: 210000,
    creditTermsDays: 30,
    rating: 'Standard',
    leadTimeDays: 5,
  },
  {
    id: 'SUP-09',
    name: 'Schneider Partner Distribution',
    contactPerson: 'Ashok Menon',
    city: 'Bengaluru',
    category: 'Smart Automation & Relays',
    onTimeRate: 96,
    priceCompetitiveness: 84,
    activePoInr: 160000,
    creditTermsDays: 45,
    rating: 'Preferred',
    leadTimeDays: 4,
  },
  {
    id: 'SUP-10',
    name: 'Shakti PVC Conduit Works',
    contactPerson: 'Brijesh Patel',
    city: 'Rajkot',
    category: 'PVC Pipes & Cable Trays',
    onTimeRate: 74,
    priceCompetitiveness: 94,
    activePoInr: 54000,
    creditTermsDays: 15,
    rating: 'Review',
    leadTimeDays: 7,
  },
];

export const INVOICES: Invoice[] = [
  { id: 'INV-2048', partyName: 'Shree Ganesh Electricals', partyType: 'Customer', amountInr: 85000, issuedDate: '2026-11-02', dueDate: '2026-11-16', daysOverdue: 18, status: 'Overdue', itemsSummary: '1.5mm & 2.5mm FR Copper Coils (120 Boxes)' },
  { id: 'INV-2049', partyName: 'Patel Enterprises', partyType: 'Customer', amountInr: 42000, issuedDate: '2026-11-24', dueDate: '2026-12-09', daysOverdue: 0, status: 'Due Soon', itemsSummary: '3.5C Armoured Cable 400m + Gland Kit' },
  { id: 'INV-2050', partyName: 'Laxmi Hardware Traders', partyType: 'Customer', amountInr: 96000, issuedDate: '2026-10-18', dueDate: '2026-11-03', daysOverdue: 31, status: 'Overdue', itemsSummary: 'PVC Conduit Bundles + 16A MCB Lot' },
  { id: 'INV-2051', partyName: 'Laxmi Hardware Traders', partyType: 'Customer', amountInr: 68000, issuedDate: '2026-11-05', dueDate: '2026-11-20', daysOverdue: 14, status: 'Overdue', itemsSummary: '8-Way Distribution Boards (45 Units)' },
  { id: 'INV-2052', partyName: 'Jindal Wire & Polymers', partyType: 'Supplier', amountInr: 240000, issuedDate: '2026-12-03', dueDate: '2027-01-17', daysOverdue: 0, status: 'Pending Approval', itemsSummary: 'Q4 Copper Wire Restock PO-8812' },
  { id: 'INV-2053', partyName: 'Navrang Cables & Switchgear', partyType: 'Customer', amountInr: 68000, issuedDate: '2026-11-20', dueDate: '2026-12-05', daysOverdue: 0, status: 'Due Soon', itemsSummary: '250A MCCB Feeder Assembly' },
  { id: 'INV-2054', partyName: 'Bharat Infra Projects', partyType: 'Customer', amountInr: 145000, issuedDate: '2026-11-01', dueDate: '2026-11-20', daysOverdue: 14, status: 'Overdue', itemsSummary: '4C 50sqmm Armoured Cable Drum' },
  { id: 'INV-2055', partyName: 'Kaveri Industrial Works', partyType: 'Customer', amountInr: 52000, issuedDate: '2026-11-22', dueDate: '2026-12-07', daysOverdue: 0, status: 'Due Soon', itemsSummary: '150W Industrial LED Highbays (20 Units)' },
  { id: 'INV-2056', partyName: 'Vardhman Trade Links', partyType: 'Customer', amountInr: 38000, issuedDate: '2026-11-26', dueDate: '2026-12-11', daysOverdue: 0, status: 'Due Soon', itemsSummary: 'Modular Switches & 6A Sockets' },
  { id: 'INV-2057', partyName: 'Deccan Power Solutions', partyType: 'Customer', amountInr: 92000, issuedDate: '2026-11-08', dueDate: '2026-11-23', daysOverdue: 11, status: 'Overdue', itemsSummary: '4mm TUV DC Solar Cable (2,000m)' },
  { id: 'INV-2058', partyName: 'Ambika Hardware & Mill Store', partyType: 'Customer', amountInr: 74000, issuedDate: '2026-10-27', dueDate: '2026-11-12', daysOverdue: 22, status: 'Overdue', itemsSummary: 'GI Earthing Strips & Copper Lugs' },
  { id: 'INV-2059', partyName: 'Saraswati Realtech Ventures', partyType: 'Customer', amountInr: 61000, issuedDate: '2026-11-19', dueDate: '2026-12-04', daysOverdue: 0, status: 'Due Soon', itemsSummary: '1mm & 1.5mm FR Wiring Phase 1' },
  { id: 'INV-2060', partyName: 'Mehta Brothers Engineering', partyType: 'Customer', amountInr: 29000, issuedDate: '2026-11-28', dueDate: '2026-12-13', daysOverdue: 0, status: 'Due Soon', itemsSummary: 'Multicore Flexible Control Cable' },
  { id: 'INV-2061', partyName: 'Narmada Agro Cold Chain', partyType: 'Customer', amountInr: 112000, issuedDate: '2026-10-30', dueDate: '2026-11-15', daysOverdue: 19, status: 'Overdue', itemsSummary: '45kW Star-Delta Starter Panels' },
  { id: 'INV-2062', partyName: 'Chawla Lighting & Decor', partyType: 'Customer', amountInr: 44000, issuedDate: '2026-11-25', dueDate: '2026-12-10', daysOverdue: 0, status: 'Due Soon', itemsSummary: 'COB Track Spotlights & Drivers' },
  { id: 'INV-2063', partyName: 'Tirupati Metro Rail Vendors', partyType: 'Customer', amountInr: 98000, issuedDate: '2026-11-12', dueDate: '2026-11-27', daysOverdue: 7, status: 'Overdue', itemsSummary: 'LSZH Fire Survival Cables' },
  { id: 'INV-2064', partyName: 'Polycab Authorised Hub West', partyType: 'Supplier', amountInr: 310000, issuedDate: '2026-11-15', dueDate: '2026-12-15', daysOverdue: 0, status: 'Due Soon', itemsSummary: 'HT XLPE Cable Replenishment' },
  { id: 'INV-2065', partyName: 'Metro Buildcon Infra', partyType: 'Customer', amountInr: 195000, issuedDate: '2026-10-20', dueDate: '2026-11-04', daysOverdue: 0, status: 'Paid', itemsSummary: 'Bandra Commercial Tower Lot 1' },
  { id: 'INV-2066', partyName: 'Patel Enterprises', partyType: 'Customer', amountInr: 148000, issuedDate: '2026-10-28', dueDate: '2026-11-12', daysOverdue: 0, status: 'Paid', itemsSummary: 'SG Highway Site FR Cable Supply' },
  { id: 'INV-2067', partyName: 'L&T Switchgear Regional', partyType: 'Supplier', amountInr: 185000, issuedDate: '2026-11-10', dueDate: '2026-12-10', daysOverdue: 0, status: 'Due Soon', itemsSummary: '3P/4P Breaker Stock Lot' },
  { id: 'INV-2068', partyName: 'Havells Industrial Depot', partyType: 'Supplier', amountInr: 145000, issuedDate: '2026-10-22', dueDate: '2026-11-21', daysOverdue: 0, status: 'Paid', itemsSummary: 'Crabtree Modular Plate Assortment' },
  { id: 'INV-2069', partyName: 'Anchor Panasonic Wholesaler', partyType: 'Supplier', amountInr: 95000, issuedDate: '2026-11-29', dueDate: '2026-12-29', daysOverdue: 0, status: 'Pending Approval', itemsSummary: 'Roma Classic Switch Carton Bundle' },
  { id: 'INV-2070', partyName: 'Schneider Partner Distribution', partyType: 'Supplier', amountInr: 160000, issuedDate: '2026-11-06', dueDate: '2026-12-21', daysOverdue: 0, status: 'Due Soon', itemsSummary: 'Acti9 Surge Arresters & Timers' },
  { id: 'INV-2071', partyName: 'Navrang Cables & Switchgear', partyType: 'Customer', amountInr: 132000, issuedDate: '2026-10-14', dueDate: '2026-10-29', daysOverdue: 0, status: 'Paid', itemsSummary: 'Panel Busbar & Control Harness' },
  { id: 'INV-2072', partyName: 'Shree Ganesh Electricals', partyType: 'Customer', amountInr: 118000, issuedDate: '2026-09-28', dueDate: '2026-10-13', daysOverdue: 0, status: 'Paid', itemsSummary: 'Hinjewadi Phase 3 Wire Supply' },
];

export const WHATSAPP_CONVERSATIONS: WhatsappMessage[] = [
  { id: 'WA-01', contactName: 'Ramesh Agarwal', partyName: 'Shree Ganesh Electricals', partyType: 'Customer', timestamp: 'Today, 09:12 AM', message: 'Bhaiya site bill pass hote hi ₹85,000 NEFT kar dunga, thoda 3 din aur ruk jao.', extractedSignal: '2nd promise extension · High recovery priority', signalCategory: 'Collection' },
  { id: 'WA-02', contactName: 'Vikram Deshmukh', partyName: 'Metro Buildcon Infra', partyType: 'Lead', timestamp: 'Yesterday, 02:40 PM', message: '4.2L ka HT cable + panel BOQ bheja hai mail pe, rate final karke aaj sham tak batana.', extractedSignal: 'Hot ₹4.2L deal · Unanswered 19 hrs', signalCategory: 'Lead' },
  { id: 'WA-03', contactName: 'Vikash Jindal', partyName: 'Jindal Wire & Polymers', partyType: 'Supplier', timestamp: 'Today, 08:45 AM', message: 'Copper LME kal badh raha hai, agar aaj 2.4L PO confirm karte ho toh purana rate lock kar dunga + 45 days credit.', extractedSignal: '4.2% margin lock window expires today', signalCategory: 'Supply' },
  { id: 'WA-04', contactName: 'Suresh Gupta', partyName: 'Laxmi Hardware Traders', partyType: 'Customer', timestamp: 'Yesterday, 06:18 PM', message: 'Sir Diwali ke baad market slow hai, ₹1.2L ka naya maal bhej do purana saath mein clear karenge.', extractedSignal: 'Credit expansion risk · ₹1.64L already overdue', signalCategory: 'Credit' },
  { id: 'WA-05', contactName: 'Harshad Patel', partyName: 'Patel Enterprises', partyType: 'Customer', timestamp: 'Today, 10:05 AM', message: 'Tower A ke liye 60 coil 2.5mm wire pahunch gaya. Agle hafte interior finishing start ho raha hai.', extractedSignal: 'Finishing stage = Modular switch demand spike', signalCategory: 'Opportunity' },
  { id: 'WA-06', contactName: 'Anil Sharma', partyName: 'Bharat Infra Projects', partyType: 'Customer', timestamp: 'Yesterday, 04:15 PM', message: 'PWD audit chal raha hai, Friday ko cheque sign hoga INV-2054 ka.', extractedSignal: 'Expected settlement Friday · Flag follow-up', signalCategory: 'Collection' },
  { id: 'WA-07', contactName: 'Kiran Shah', partyName: 'Navrang Cables & Switchgear', partyType: 'Customer', timestamp: 'Yesterday, 11:30 AM', message: '250A MCCB ka test certificate share kar dena dispatch se pehle.', extractedSignal: 'Repeat loyal buyer · Low friction dispatch', signalCategory: 'Supply' },
  { id: 'WA-08', contactName: 'Mahesh Iyer', partyName: 'Kaveri Industrial Works', partyType: 'Customer', timestamp: '2 days ago', message: 'Plant 2 mein voltage fluctuation aa raha hai, next audit ke liye surge protection options bhejna.', extractedSignal: 'Cross-sell SPD units (~₹38,000)', signalCategory: 'Opportunity' },
  { id: 'WA-09', contactName: 'Nitin Jain', partyName: 'Vardhman Trade Links', partyType: 'Customer', timestamp: 'Today, 09:50 AM', message: 'Summer season ke fans ka rate card aaya kya? 80 pieces lag sakte hain.', extractedSignal: 'Seasonal bulk inquiry · High conversion', signalCategory: 'Lead' },
  { id: 'WA-10', contactName: 'Prakash Reddy', partyName: 'Deccan Power Solutions', partyType: 'Customer', timestamp: '2 days ago', message: 'Solar DC cable ka next lot 1500m chahiye but pehle purana 92K settle karte hain.', extractedSignal: 'Self-clearing intent · Send payment link', signalCategory: 'Collection' },
  { id: 'WA-11', contactName: 'Deepak Verma', partyName: 'Ambika Hardware & Mill Store', partyType: 'Customer', timestamp: '3 days ago', message: 'Transport strike ki wajah se cash collection late hua, Monday partial 25K bhejunga.', extractedSignal: 'Partial payment risk · Require 50% advance', signalCategory: 'Credit' },
  { id: 'WA-12', contactName: 'Rajesh Kulkarni', partyName: 'Saraswati Realtech Ventures', partyType: 'Customer', timestamp: 'Yesterday, 05:05 PM', message: 'Tower B slab casting done. Next month full flat wiring schedule finalize karna hai.', extractedSignal: 'Rate contract lock opportunity ₹2.8L', signalCategory: 'Opportunity' },
  { id: 'WA-13', contactName: 'Sanjay Mehta', partyName: 'Mehta Brothers Engineering', partyType: 'Customer', timestamp: 'Today, 08:20 AM', message: 'Same 40 coil 1.5mm grey control wire repeat kar do GST invoice ke saath.', extractedSignal: 'Auto-approved repeat order · Trust 95', signalCategory: 'Lead' },
  { id: 'WA-14', contactName: 'Vivek Tiwari', partyName: 'Narmada Agro Cold Chain', partyType: 'Customer', timestamp: '2 days ago', message: 'Chiller compressor panel urgent chahiye, payment thoda bank limit clear hote hi release hoga.', extractedSignal: 'Hold dispatch until UTR confirmation', signalCategory: 'Credit' },
  { id: 'WA-15', contactName: 'Gaurav Chawla', partyName: 'Chawla Lighting & Decor', partyType: 'Customer', timestamp: 'Yesterday, 07:10 PM', message: 'Clients smart dimmer maang rahe hain architectural COB ke saath, demo piece milega?', extractedSignal: 'Upsell Smart Dimmer Kit (+₹34,000)', signalCategory: 'Opportunity' },
  { id: 'WA-16', contactName: 'Arjun Nair', partyName: 'Tirupati Metro Rail Vendors', partyType: 'Customer', timestamp: '2 days ago', message: 'Phase 2 ke liye LSZH fire survival certificate PDF bhej do tender upload karna hai.', extractedSignal: 'Tender compliance urgent · ₹3.5L pipeline', signalCategory: 'Lead' },
  { id: 'WA-17', contactName: 'Manish Doshi', partyName: 'Polycab Authorised Hub West', partyType: 'Supplier', timestamp: 'Yesterday, 03:20 PM', message: 'HT XLPE drum ready for loading, vehicle number MH-04-DK-4412 dispatched.', extractedSignal: 'Inbound stock arriving tomorrow 10 AM', signalCategory: 'Supply' },
  { id: 'WA-18', contactName: 'Rohan Kulkarni', partyName: 'L&T Switchgear Regional', partyType: 'Supplier', timestamp: '3 days ago', message: 'Scheme closed on 30th: extra 1.5% turnover discount mil jayega if Q4 target hits ₹6L.', extractedSignal: 'Supplier rebate threshold 82% complete', signalCategory: 'Supply' },
  { id: 'WA-19', contactName: 'Sandeep Kapoor', partyName: 'Havells Industrial Depot', partyType: 'Supplier', timestamp: '4 days ago', message: 'Modular switches ka naya price list 1st se apply hoga, 4% hike expected.', extractedSignal: 'Pre-stock modular switches before hike', signalCategory: 'Opportunity' },
  { id: 'WA-20', contactName: 'Amol Chavan', partyName: 'Finolex Cable Supply Corp', partyType: 'Supplier', timestamp: 'Yesterday, 12:15 PM', message: '1.5mm aur 2.5mm red/black stock full available hai godown mein.', extractedSignal: 'Backup stock available · 5-day lead time', signalCategory: 'Supply' },
  { id: 'WA-21', contactName: 'Tarun Parekh', partyName: 'Anchor Panasonic Wholesaler', partyType: 'Supplier', timestamp: 'Today, 09:00 AM', message: 'Roma switches ka 95K carton bundle ready hai, dispatch confirm karein?', extractedSignal: 'Matches Patel Enterprises switch demand', signalCategory: 'Supply' },
  { id: 'WA-22', contactName: 'Neha Bansal', partyName: 'Surya Roshni Lighting Hub', partyType: 'Supplier', timestamp: '5 days ago', message: '150W highbay ka 20-piece replacement warranty claim approved ho gaya.', extractedSignal: 'Credit note ₹14,200 pending adjustment', signalCategory: 'Supply' },
  { id: 'WA-23', contactName: 'Praveen Gupta', partyName: 'KEI Heavy Cable Depot', partyType: 'Supplier', timestamp: '3 days ago', message: 'Metro Buildcon ke liye 3.5C 240sqmm drum ex-stock mil jayega 2 din mein.', extractedSignal: 'Supports Metro Buildcon ₹4.2L quote', signalCategory: 'Supply' },
  { id: 'WA-24', contactName: 'Ashok Menon', partyName: 'Schneider Partner Distribution', partyType: 'Supplier', timestamp: '2 days ago', message: 'Acti9 SPD units ka technical datasheet aur bulk slab share kar raha hoon.', extractedSignal: 'Enables Kaveri Industrial cross-sell', signalCategory: 'Supply' },
  { id: 'WA-25', contactName: 'Brijesh Patel', partyName: 'Shakti PVC Conduit Works', partyType: 'Supplier', timestamp: '4 days ago', message: 'Gadi late ho gayi driver issue se, kal dopahar tak pahunch jayegi.', extractedSignal: '3rd delivery delay · Lower supplier score', signalCategory: 'Supply' },
  { id: 'WA-26', contactName: 'Ramesh Agarwal', partyName: 'Shree Ganesh Electricals', partyType: 'Customer', timestamp: '5 days ago', message: 'Sir ek aur site Hinjewadi mein shuru ho raha hai, quotation chahiye next week.', extractedSignal: 'Leverage new order to settle ₹85K', signalCategory: 'Collection' },
  { id: 'WA-27', contactName: 'Ramesh Agarwal', partyName: 'Shree Ganesh Electricals', partyType: 'Customer', timestamp: '9 days ago', message: 'Accountant out of station hai, Monday ko INV-2048 clear karwa dunga.', extractedSignal: 'First missed promise logged', signalCategory: 'Collection' },
  { id: 'WA-28', contactName: 'Harshad Patel', partyName: 'Patel Enterprises', partyType: 'Customer', timestamp: '4 days ago', message: 'Wiring team ko 4mm green earthing wire 15 coil aur bhej dena.', extractedSignal: 'High velocity repeat buyer', signalCategory: 'Opportunity' },
  { id: 'WA-29', contactName: 'Harshad Patel', partyName: 'Patel Enterprises', partyType: 'Customer', timestamp: '1 week ago', message: 'Aapka billing aur delivery time perfect rehta hai, switches bhi aapse hi check karenge.', extractedSignal: 'Explicit intent for switchgear category', signalCategory: 'Opportunity' },
  { id: 'WA-30', contactName: 'Suresh Gupta', partyName: 'Laxmi Hardware Traders', partyType: 'Customer', timestamp: '6 days ago', message: 'Cheque bounce bank technical issue se hua tha, dobara mat lagana abhi.', extractedSignal: 'Severe risk flag · Cash collection only', signalCategory: 'Credit' },
  { id: 'WA-31', contactName: 'Vikram Deshmukh', partyName: 'Metro Buildcon Infra', partyType: 'Lead', timestamp: '3 days ago', message: 'Competitor 2% kam bol raha hai, par agar delivery 48 hours mein doge toh PO aapka.', extractedSignal: 'Speed beats price · KEI stock ready in 48h', signalCategory: 'Lead' },
  { id: 'WA-32', contactName: 'Kiran Shah', partyName: 'Navrang Cables & Switchgear', partyType: 'Customer', timestamp: '5 days ago', message: 'NEFT ₹1,32,000 INV-2071 ka kar diya hai, receipt check kar lijiye.', extractedSignal: 'Zero-delay payer · Trust reinforced', signalCategory: 'Collection' },
  { id: 'WA-33', contactName: 'Anil Sharma', partyName: 'Bharat Infra Projects', partyType: 'Customer', timestamp: '1 week ago', message: 'Site engineer ne cable tray aur earthing ki demand bheji hai, rate batao.', extractedSignal: 'Tie new quote to INV-2054 payment', signalCategory: 'Collection' },
  { id: 'WA-34', contactName: 'Mahesh Iyer', partyName: 'Kaveri Industrial Works', partyType: 'Customer', timestamp: '6 days ago', message: '20 highbay lights install ho gayi, quality acchi hai.', extractedSignal: 'High satisfaction score · Ready for upsell', signalCategory: 'Opportunity' },
  { id: 'WA-35', contactName: 'Nitin Jain', partyName: 'Vardhman Trade Links', partyType: 'Customer', timestamp: '4 days ago', message: '6A sockets fast moving hain, 10 master carton reserve rakhna.', extractedSignal: 'Consistent turnover · Increase stock buffer', signalCategory: 'Opportunity' },
  { id: 'WA-36', contactName: 'Prakash Reddy', partyName: 'Deccan Power Solutions', partyType: 'Customer', timestamp: '1 week ago', message: 'MNRE subsidy release thoda slow hai is mahine, 10 din ka grace chahiye.', extractedSignal: 'Macro delay · Low default intent', signalCategory: 'Collection' },
  { id: 'WA-37', contactName: 'Deepak Verma', partyName: 'Ambika Hardware & Mill Store', partyType: 'Customer', timestamp: '10 days ago', message: 'Copper lugs ka rate kam karo nahi toh local vendor se lena padega.', extractedSignal: 'Low margin + 22d delay · Do not discount', signalCategory: 'Credit' },
  { id: 'WA-38', contactName: 'Rajesh Kulkarni', partyName: 'Saraswati Realtech Ventures', partyType: 'Customer', timestamp: '5 days ago', message: 'Sample board architect ko pasand aaya, 120 flats ka estimate banwa lo.', extractedSignal: '₹2.8L pipeline · Assign priority quote', signalCategory: 'Lead' },
  { id: 'WA-39', contactName: 'Sanjay Mehta', partyName: 'Mehta Brothers Engineering', partyType: 'Customer', timestamp: '1 week ago', message: 'Payment auto-cleared every 2nd Tuesday as usual.', extractedSignal: 'Model customer · Eligible for higher limit', signalCategory: 'Collection' },
  { id: 'WA-40', contactName: 'Vivek Tiwari', partyName: 'Narmada Agro Cold Chain', partyType: 'Customer', timestamp: '5 days ago', message: 'Bank CC limit renewal Friday ko ho jayega, tab tak invoice hold mat karo.', extractedSignal: 'Verify bank sanction before dispatch', signalCategory: 'Credit' },
  { id: 'WA-41', contactName: 'Gaurav Chawla', partyName: 'Chawla Lighting & Decor', partyType: 'Customer', timestamp: '4 days ago', message: 'Diwali showroom refresh mein track lights ka accha response aaya.', extractedSignal: 'Expanding architectural lighting wallet', signalCategory: 'Opportunity' },
  { id: 'WA-42', contactName: 'Arjun Nair', partyName: 'Tirupati Metro Rail Vendors', partyType: 'Customer', timestamp: '6 days ago', message: 'Inspectors ne sample cable pass kar diya hai.', extractedSignal: 'Technical clearance achieved', signalCategory: 'Lead' },
  { id: 'WA-43', contactName: 'Vikash Jindal', partyName: 'Jindal Wire & Polymers', partyType: 'Supplier', timestamp: '4 days ago', message: 'Aapka annual volume 28L cross kar gaya, special slab activate kar raha hoon.', extractedSignal: 'Unlocked preferred distributor pricing', signalCategory: 'Supply' },
  { id: 'WA-44', contactName: 'Manish Doshi', partyName: 'Polycab Authorised Hub West', partyType: 'Supplier', timestamp: '1 week ago', message: 'Credit note ₹18,500 quarterly rebate ka ledger mein credit ho gaya.', extractedSignal: 'Reconcile ledger credit', signalCategory: 'Supply' },
  { id: 'WA-45', contactName: 'Rohan Kulkarni', partyName: 'L&T Switchgear Regional', partyType: 'Supplier', timestamp: '1 week ago', message: 'New 4P isolator stock arrived at Pune depot.', extractedSignal: 'Available for Navrang urgent panel PO', signalCategory: 'Supply' },
  { id: 'WA-46', contactName: 'Sandeep Kapoor', partyName: 'Havells Industrial Depot', partyType: 'Supplier', timestamp: '2 weeks ago', message: 'Q4 ceiling fan booking slab open hai, 5% early lift discount.', extractedSignal: 'Matches Vardhman Trade Links 80-pc inquiry', signalCategory: 'Opportunity' },
  { id: 'WA-47', contactName: 'Tarun Parekh', partyName: 'Anchor Panasonic Wholesaler', partyType: 'Supplier', timestamp: '5 days ago', message: 'Modular switches 48-hour delivery guaranteed in Ahmedabad & Surat.', extractedSignal: 'Fast fulfillment for Patel Enterprises', signalCategory: 'Supply' },
  { id: 'WA-48', contactName: 'Vikram Deshmukh', partyName: 'Metro Buildcon Infra', partyType: 'Lead', timestamp: '6 days ago', message: 'Bandra commercial project ke liye trusted cable partner chahiye.', extractedSignal: 'High lifetime value EPC prospect', signalCategory: 'Lead' },
  { id: 'WA-49', contactName: 'Suresh Gupta', partyName: 'Laxmi Hardware Traders', partyType: 'Customer', timestamp: '2 weeks ago', message: 'Sir thoda adjust kar lo, agle mahine sab clear kar dunga.', extractedSignal: 'Repeated deferral pattern detected', signalCategory: 'Credit' },
  { id: 'WA-50', contactName: 'Harshad Patel', partyName: 'Patel Enterprises', partyType: 'Customer', timestamp: '2 weeks ago', message: 'INV-2066 ka ₹1,48,000 RTGS transfer kar diya hai.', extractedSignal: 'Settled 3 days ahead of due date', signalCategory: 'Collection' },
];

export const CRITICAL_DECISIONS: CriticalDecision[] = [
  {
    id: 'DEC-01',
    priorityRank: 1,
    severity: 'Critical',
    actionTag: 'Cash Recovery',
    title: 'Recover ₹85,000 from Shree Ganesh Electricals (Customer Alpha)',
    entityName: 'Shree Ganesh Electricals',
    impactInr: 85000,
    revenuePotentialInr: 85000,
    impactLabel: '+₹85,000 Immediate Liquidity',
    riskLevel: 'Critical',
    confidence: 94,
    deadlineLabel: 'Call before 12:30 PM today',
    whyNow:
      'INV-2048 is 18 days overdue and Ramesh Agarwal requested a second 3-day extension at 09:12 AM. However, he also asked for a fresh Hinjewadi site quote—giving you high leverage to tie the new dispatch to clearing ₹85,000 today.',
    evidenceChain: [
      'Invoice INV-2048 (₹85,000) overdue by 18 days beyond Nov 16 due date',
      '2 WhatsApp promise extensions logged (9 days ago & today 09:12 AM)',
      'Active new site inquiry (WA-26) creates immediate collection leverage',
    ],
    primaryActionLabel: 'Send Leverage WhatsApp & Log Call',
    secondaryActionLabel: 'Schedule Partial UPI Link',
    draftedMessage:
      'Namaste Ramesh ji, Hinjewadi ke naye site ka quote ready hai. INV-2048 (₹85,000) 18 din se pending hai—aaj 4 PM tak NEFT clear karwa dijiye taaki naya rate & stock lock kar sakein.',
  },
  {
    id: 'DEC-03',
    priorityRank: 2,
    severity: 'Ready',
    actionTag: 'Margin Capture',
    title: 'Approve Supplier Delta — Jindal Wire & Polymers',
    entityName: 'Jindal Wire & Polymers',
    impactInr: 240000,
    revenuePotentialInr: 240000,
    impactLabel: 'Save ₹10,080 (4.2% Copper Lock)',
    riskLevel: 'Low',
    confidence: 96,
    deadlineLabel: 'Approve before 5:00 PM cutoff',
    whyNow:
      'Copper LME benchmark rises tomorrow. Jindal Wire & Polymers offered to lock yesterday’s rate on your ₹2,40,000 restock PO with 45-day credit terms, beating Finolex by 4.2% net margin and maintaining a 98% on-time delivery record.',
    evidenceChain: [
      '98% on-time fulfillment rate across last 14 orders vs 90% alternate',
      '45-day supplier credit preserves ₹2.4L working capital buffer',
      'Pre-hike copper rate lock saves ₹10,080 direct gross margin today',
    ],
    primaryActionLabel: 'Approve & Release PO-8812',
    secondaryActionLabel: 'Inspect Rate Comparison',
    draftedMessage:
      'Vikash ji, PO-8812 (₹2,40,000) purane copper rate aur 45-day terms par approve kar rahe hain. Dispatch schedule confirm kar dijiye.',
  },
  {
    id: 'DEC-05',
    priorityRank: 3,
    severity: 'Growth',
    actionTag: 'Hidden Upsell',
    title: 'Upsell Product Bundle to Patel Enterprises (Modular Switches)',
    entityName: 'Patel Enterprises',
    impactInr: 50000,
    revenuePotentialInr: 50000,
    impactLabel: '+₹50,000 High-Margin Revenue',
    riskLevel: 'Low',
    confidence: 87,
    deadlineLabel: 'Pitch before competitor quotes',
    whyNow:
      'Patel Enterprises bought ₹3.1L in wires over 60 days and just completed rough-in wiring on Tower A today. Historical pattern across builders shows 87% transition to modular switches within 7 days—and Anchor Wholesaler has matching stock ready.',
    evidenceChain: [
      'Bought ₹3,10,000 FR wires & cables with 3-day average payment velocity',
      'Harshad Patel confirmed interior finishing starts next week (WA-05)',
      'Previously expressed willingness to source switches from you (WA-29)',
    ],
    primaryActionLabel: 'Send Switchgear Bundle Quote',
    secondaryActionLabel: 'Check Anchor 48-Hr Stock',
    draftedMessage:
      'Harshad bhai, Tower A ki finishing next week start ho rahi hai—aapke liye Anchor Roma Modular Switches + Plates ka special builder combo ₹50,000 lot mein reserve kiya hai. Rate sheet bhej raha hoon.',
  },
  {
    id: 'DEC-04',
    priorityRank: 4,
    severity: 'Hold',
    actionTag: 'Risk Shield',
    title: 'Reduce Credit Limit for Laxmi Hardware Traders',
    entityName: 'Laxmi Hardware Traders',
    impactInr: 120000,
    revenuePotentialInr: 164000,
    impactLabel: 'Prevent ₹1,20,000 Bad Debt Exposure',
    riskLevel: 'Critical',
    confidence: 93,
    deadlineLabel: 'Enforce before next dispatch',
    whyNow:
      'Suresh Gupta asked for ₹1,20,000 additional material on credit yesterday, but already sits at ₹1,64,000 overdue (31 days past due on INV-2050) with a cheque return flag logged 6 days ago. Reducing credit limit prevents cascading default.',
    evidenceChain: [
      'Current balance ₹1,64,000 exceeds ₹1,50,000 credit ceiling (109% utilized)',
      'INV-2050 (₹96,000) overdue 31 days + INV-2051 (₹68,000) overdue 14 days',
      'Cheque return signal flagged in WhatsApp history (WA-30)',
    ],
    primaryActionLabel: 'Enforce Credit Reduction & Request ₹64K',
    secondaryActionLabel: 'Convert to Cash-on-Delivery',
    draftedMessage:
      'Suresh ji, account limit ₹1.5L cross ho chuka hai aur INV-2050 31 din overdue hai. ₹64,000 clear hote hi ₹1.2L ka naya lot immediately release kar denge.',
  },
  {
    id: 'DEC-02',
    priorityRank: 5,
    severity: 'High',
    actionTag: 'Revenue Protection',
    title: 'Schedule Follow Up — Metro Buildcon Infra (₹4.2L BOQ)',
    entityName: 'Metro Buildcon Infra',
    impactInr: 420000,
    revenuePotentialInr: 420000,
    impactLabel: '₹4,20,000 Order at Risk',
    riskLevel: 'Elevated',
    confidence: 91,
    deadlineLabel: 'Respond within 2 hours',
    whyNow:
      'Vikram Deshmukh sent a ₹4.2L HT cable & panel BOQ 19 hours ago and noted a competitor is 2% cheaper—but stated he will award you the PO if you guarantee 48-hour delivery. KEI Depot confirmed ex-stock availability.',
    evidenceChain: [
      '₹4,20,000 BOQ unresponded for 19 hours (WA-02)',
      'Buyer explicitly prioritizes 48-hr delivery over 2% price gap (WA-31)',
      'KEI Heavy Cable Depot confirmed 3.5C 240sqmm ex-stock readiness (WA-23)',
    ],
    primaryActionLabel: 'Send 48-Hr Guaranteed Quote',
    secondaryActionLabel: 'Reserve KEI Drum Stock',
    draftedMessage:
      'Vikram ji, Bandra BOQ (₹4.2L) ke liye 3.5C 240sqmm cable hamare Bhiwandi hub pe ready hai. 48-hour guaranteed site delivery confirm kar rahe hain—final revised quote bhej raha hoon.',
  },
];

export const OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'OPP-01',
    customerId: 'CUST-01',
    customerName: 'Shree Ganesh Electricals (Customer Alpha)',
    city: 'Pune',
    currentCategory: 'FR Copper Wires (₹4.2L/mo)',
    predictedCategory: 'Modular Switches & Plates',
    probability: 87,
    expectedRevenueInr: 52000,
    evidence: 'Hinjewadi Phase 4 wire rough-in completes this week; 87% of contractors procure switches within 6 days (WA-26 & SKU pattern).',
    recommendedPitch: 'Offer Anchor Roma 48-hr switch bundle alongside today’s ₹85,000 settlement clearance.',
  },
  {
    id: 'OPP-02',
    customerId: 'CUST-06',
    customerName: 'Kaveri Industrial Works',
    city: 'Bengaluru',
    currentCategory: 'LED Highbays & Cables',
    predictedCategory: 'Acti9 Surge Protection Devices',
    probability: 84,
    expectedRevenueInr: 38000,
    evidence: 'Reported Plant 2 voltage fluctuations in WhatsApp thread WA-08 ahead of Q2 plant audit.',
    recommendedPitch: 'Pair Schneider Acti9 SPD units with existing luminaire warranty visit.',
  },
  {
    id: 'OPP-03',
    customerId: 'CUST-08',
    customerName: 'Vardhman Trade Links',
    city: 'Indore',
    currentCategory: '6A Sockets & Switches',
    predictedCategory: 'Commercial Ceiling Fans (80 pcs)',
    probability: 81,
    expectedRevenueInr: 112000,
    evidence: 'Requested pre-summer fan rate card (WA-09); Havells 5% early-lift slab is open now.',
    recommendedPitch: 'Pass 2% early-bird rebate while retaining 3% margin gain.',
  },
  {
    id: 'OPP-04',
    customerId: 'CUST-14',
    customerName: 'Chawla Lighting & Decor',
    city: 'Gurugram',
    currentCategory: 'COB Track Spotlights',
    predictedCategory: 'Smart Dimmer Control Kits',
    probability: 78,
    expectedRevenueInr: 34000,
    evidence: 'Architect clients asking for dimmer compatibility on showroom track lights (WA-15).',
    recommendedPitch: 'Dispatch 2 demo dimmer modules with tomorrow’s stock replenishment.',
  },
  {
    id: 'OPP-05',
    customerId: 'CUST-11',
    customerName: 'Saraswati Realtech Ventures',
    city: 'Nashik',
    currentCategory: 'Phase 1 FR Wiring',
    predictedCategory: 'Tower B 120-Flat Full Electrical Package',
    probability: 76,
    expectedRevenueInr: 280000,
    evidence: 'Slab casting completed and architect approved sample board (WA-12 & WA-38).',
    recommendedPitch: 'Propose locked Q2 rate contract with 30% booking advance.',
  },
];

export interface AgentDefinition {
  id: string;
  index: string;
  name: string;
  role: string;
  description: string;
  inputs: string[];
  outputArtifact: string;
  liveTrace: string[];
}

export const COO_AGENTS: AgentDefinition[] = [
  {
    id: 'context',
    index: '01',
    name: 'Context Agent',
    role: 'Unified Business Memory',
    description: 'Builds a complete business memory from invoices, WhatsApp conversations, payments, and customer history.',
    inputs: ['50 WhatsApp Threads', '25 GST Invoices', '15 Customer Ledgers', '10 Supplier Slabs'],
    outputArtifact: 'Normalized Entity Context Graph',
    liveTrace: [
      'Linked WA-01 ("3 din aur ruk jao") to INV-2048 (₹85,000, due Nov 16) for Shree Ganesh Electricals.',
      'Correlated Patel Enterprises wire purchases (₹3.1L) with finishing-stage message WA-05.',
      'Matched KEI Heavy Cable Depot ex-stock message WA-23 to Metro Buildcon ₹4.2L BOQ.',
    ],
  },
  {
    id: 'relationship',
    index: '02',
    name: 'Relationship Intelligence Agent',
    role: 'Trust & Loyalty Sensing',
    description: 'Detects trust, loyalty, engagement, and relationship strength across informal Indian SMB communication.',
    inputs: ['Response Cadence', 'Promise Fulfillment', 'Tone & Intent', 'Tenure History'],
    outputArtifact: 'Dynamic Trust & Leverage Scores',
    liveTrace: [
      'Patel Enterprises trust score elevated to 94/100 (3-day avg payment, zero disputes).',
      'Shree Ganesh Electricals flagged for 2nd consecutive promise deferral, but high renewal intent.',
      'Laxmi Hardware trust dropped to 41/100 after cheque-return deferral signal (WA-30).',
    ],
  },
  {
    id: 'risk',
    index: '03',
    name: 'Risk Intelligence Agent',
    role: 'Credit & Revenue Threat Shield',
    description: 'Identifies risky customers, bad-debt exposure, and supplier delivery threats before cash gets locked.',
    inputs: ['Credit Utilization', 'DSO Drift', 'Bounce Signals', 'Supplier On-Time Rate'],
    outputArtifact: 'Exposure Guardrails & Threat Alerts',
    liveTrace: [
      'Blocked ₹1,20,000 new credit for Laxmi Hardware (109% limit utilized, 31d overdue).',
      'Flagged ₹4,20,000 revenue threat on Metro Buildcon (unanswered 19 hrs vs 2% cheaper rival).',
      'Downgraded Shakti PVC Conduit reliability after 3rd consecutive dispatch delay.',
    ],
  },
  {
    id: 'decision',
    index: '04',
    name: 'Decision Engine',
    role: 'Executive Priority Synthesis',
    description: 'Determines exactly what the business owner should do next, ranked by financial impact and urgency.',
    inputs: ['Cash Flow Impact', 'Margin Upside', 'Risk Weight', 'Time Sensitivity'],
    outputArtifact: "Today's 5 Critical Decisions",
    liveTrace: [
      'Ranked #1: Recover ₹85,000 from Shree Ganesh Electricals using Hinjewadi quote leverage.',
      'Ranked #3: Lock ₹2,40,000 Jindal Wire PO today to capture 4.2% pre-hike copper margin.',
      'Ranked #5: Trigger ₹50,000 Modular Switch upsell to Patel Enterprises before competitor entry.',
    ],
  },
  {
    id: 'action',
    index: '05',
    name: 'Action Planner',
    role: 'Zero-Friction Execution',
    description: 'Converts decisions into immediate, one-click actions—WhatsApp drafts, PO approvals, and credit holds.',
    inputs: ['Approved Decision', 'Preferred Channel', 'Payment Terms', 'Owner Sign-Off'],
    outputArtifact: 'Ready-to-Execute Action Payloads',
    liveTrace: [
      'Prepared Hinglish WhatsApp recovery message + UPI link for Shree Ganesh Electricals.',
      'Drafted 48-hr guaranteed dispatch commitment quote for Metro Buildcon Infra.',
      'Queued PO-8812 release memo for Jindal Wire & Polymers with 45-day credit terms.',
    ],
  },
];

export interface MemoryNode {
  id: string;
  label: string;
  entityType: 'Customer' | 'Invoice' | 'Delay' | 'Supplier' | 'Risk' | 'Decision' | 'Opportunity';
  metric: string;
  accent: string;
  whyAiDecided: string;
  evidenceRef: string;
  decisionAction: string;
}

export interface MemoryChain {
  id: string;
  title: string;
  subtitle: string;
  nodes: MemoryNode[];
}

export const MEMORY_CHAINS: MemoryChain[] = [
  {
    id: 'chain-alpha',
    title: 'Working Capital & Supplier Lock Graph',
    subtitle: 'Customer Alpha → Invoice #204 → Late Payment → Supplier Delta → Risk Alert → Decision Recommendation',
    nodes: [
      {
        id: 'm1',
        label: 'Customer Alpha · Shree Ganesh',
        entityType: 'Customer',
        metric: '₹4.2L/mo buyer',
        accent: '#00D4FF',
        whyAiDecided:
          'Long-standing Pune electrical contractor with 76/100 relationship health who just asked for a Hinjewadi Phase 4 quotation—creating non-confrontational leverage.',
        evidenceRef: 'Ledger CUST-01 · WA-26 Hinjewadi Inquiry',
        decisionAction: 'Preserve relationship while tying new quote to old settlement.',
      },
      {
        id: 'm2',
        label: 'Invoice #204 · INV-2048',
        entityType: 'Invoice',
        metric: '₹85,000 due',
        accent: '#00D4FF',
        whyAiDecided:
          '120 coils of FR copper wire billed Nov 2 crossed the 14-day settlement term and sits 18 days overdue.',
        evidenceRef: 'Tally Sync INV-2048 · Due Nov 16',
        decisionAction: 'Pin INV-2048 as Priority #1 collection anchor.',
      },
      {
        id: 'm3',
        label: 'Late Payment Signal',
        entityType: 'Delay',
        metric: '2nd extension',
        accent: '#FFB649',
        whyAiDecided:
          'Context Engine matched today’s 09:12 AM WhatsApp deferral ("3 din aur ruk jao") with a prior missed Monday promise logged 9 days ago.',
        evidenceRef: 'WA-01 (09:12 AM) + WA-27 (9 days ago)',
        decisionAction: 'Prevent a 3rd rollover by requesting NEFT UTR today.',
      },
      {
        id: 'm4',
        label: 'Supplier Delta · Jindal Wire',
        entityType: 'Supplier',
        metric: '₹2.4L PO lock',
        accent: '#A855F7',
        whyAiDecided:
          'Supplier Delta offered to lock pre-hike LME copper pricing (₹18,000 blended margin savings) on 45-day credit terms if PO confirms before 5:00 PM.',
        evidenceRef: 'WA-03 Copper Rate Lock · 45d terms',
        decisionAction: 'Stage Supplier Delta approval alongside recovery.',
      },
      {
        id: 'm5',
        label: 'Risk Alert · Cash Squeeze',
        entityType: 'Risk',
        metric: 'Exposure flagged',
        accent: '#FFB649',
        whyAiDecided:
          'Committing ₹2.4L restock without recovering ₹85,000 today pushes 14-day working capital reserve below minimum buffer.',
        evidenceRef: 'Risk Intelligence Cross-Entity Simulation',
        decisionAction: 'Sequence collection before afternoon PO release.',
      },
      {
        id: 'm6',
        label: 'Decision Recommendation',
        entityType: 'Decision',
        metric: '92% confidence',
        accent: '#00FF99',
        whyAiDecided:
          'Synthesizing Customer Alpha’s Hinjewadi demand with INV-2048 and Supplier Delta’s 5 PM window yields an immediate high-impact two-step move.',
        evidenceRef: 'Decision Engine Priority #1 + #2',
        decisionAction: 'Recover ₹85,000 at 11:30 AM, then approve Supplier Delta PO.',
      },
    ],
  },
  {
    id: 'chain-laxmi',
    title: 'Bad-Debt Contagion Prevention Graph',
    subtitle: 'Laxmi Hardware → INV-2050 → Cheque Flag → Stock Redirect → Risk Alert → Credit Reduction',
    nodes: [
      {
        id: 'l1',
        label: 'Laxmi Hardware Traders',
        entityType: 'Customer',
        metric: '41/100 health',
        accent: '#FFB649',
        whyAiDecided:
          'Retail wholesaler in Surat showing deteriorating payment discipline over 45 days despite urgent restock requests.',
        evidenceRef: 'Ledger CUST-03 · Health 41/100',
        decisionAction: 'Downgrade from open credit to controlled release.',
      },
      {
        id: 'l2',
        label: 'Invoice #2050 & #2051',
        entityType: 'Invoice',
        metric: '₹1,64,000 unpaid',
        accent: '#00D4FF',
        whyAiDecided:
          'Two stacked open invoices remain unsettled simultaneously, pushing total receivables past the ₹1,50,000 ceiling.',
        evidenceRef: 'INV-2050 (31d) + INV-2051 (14d)',
        decisionAction: 'Hold fresh dispatch until ₹64,000 partial clears.',
      },
      {
        id: 'l3',
        label: 'Late Payment & Bounce',
        entityType: 'Delay',
        metric: '31d overdue',
        accent: '#FFB649',
        whyAiDecided:
          'WhatsApp thread WA-30 explicitly asked not to re-deposit a bounced cheque, followed by a ₹1.2L credit request.',
        evidenceRef: 'WA-30 Bounce Flag + WA-04 Request',
        decisionAction: 'Block automatic credit expansion.',
      },
      {
        id: 'l4',
        label: 'Anchor Stock Allocation',
        entityType: 'Supplier',
        metric: 'Redirect stock',
        accent: '#A855F7',
        whyAiDecided:
          'Instead of locking ₹1.2L inventory with high-risk Laxmi Hardware, Action Planner reallocates cartons to high-trust buyers.',
        evidenceRef: 'SUP-06 Anchor 48-Hr Allocation',
        decisionAction: 'Re-route carton bundle to strong-tier accounts.',
      },
      {
        id: 'l5',
        label: 'Risk Alert · ₹1.2L Exposure',
        entityType: 'Risk',
        metric: 'Critical limit',
        accent: '#FFB649',
        whyAiDecided:
          'Extending ₹1.2L today pushes exposure to ₹2.84L (189% of safe limit).',
        evidenceRef: 'Exposure Guardrail Rule #4',
        decisionAction: 'Flag immediate credit ceiling reduction.',
      },
      {
        id: 'l6',
        label: 'Decision Recommendation',
        entityType: 'Decision',
        metric: '93% confidence',
        accent: '#00FF99',
        whyAiDecided:
          'Reducing credit limit and requesting ₹64K settlement shields working capital while leaving a clear path to resume supply.',
        evidenceRef: 'Decision Engine Priority #4',
        decisionAction: 'Enforce Credit Hold & convert to UPI advance.',
      },
    ],
  },
  {
    id: 'chain-patel',
    title: 'High-Trust Cross-Sell Discovery Graph',
    subtitle: 'Customer Alpha → Wire Velocity → Finishing Stage → Anchor Hub → Opportunity → +₹52K Upsell',
    nodes: [
      {
        id: 'p1',
        label: 'Customer Alpha · Wire Account',
        entityType: 'Customer',
        metric: '₹4.2L/mo volume',
        accent: '#00D4FF',
        whyAiDecided:
          'High-frequency copper wire buyer across multiple Pune commercial sites with consistent repeat coil orders.',
        evidenceRef: 'CUST-01 · 120 Coil Repeat Cadence',
        decisionAction: 'Track downstream electrical fit-out milestones.',
      },
      {
        id: 'p2',
        label: 'Invoice #2072 Settled',
        entityType: 'Invoice',
        metric: '₹1,18,000 paid',
        accent: '#00D4FF',
        whyAiDecided:
          'Previous Hinjewadi wire lot settled cleanly, confirming project billing cycle completion.',
        evidenceRef: 'INV-2072 Historical Ledger',
        decisionAction: 'Score transition from wiring to finishing SKU phase.',
      },
      {
        id: 'p3',
        label: 'Finishing Stage Detected',
        entityType: 'Opportunity',
        metric: '87% switch match',
        accent: '#00FF99',
        whyAiDecided:
          'Site wire consumption dropped 40% week-over-week—a reliable signal that internal wall conduit wiring is done and switches are next.',
        evidenceRef: 'Superlinked SKU Transition Pattern',
        decisionAction: 'Trigger switch bundle pitch before competitor quotes.',
      },
      {
        id: 'p4',
        label: 'Anchor Panasonic Hub',
        entityType: 'Supplier',
        metric: '48-hr dispatch',
        accent: '#A855F7',
        whyAiDecided:
          'Anchor Wholesaler confirmed Roma switch cartons ready for 48-hr delivery ahead of supplier price revision.',
        evidenceRef: 'WA-21 + WA-47 Supplier Readiness',
        decisionAction: 'Reserve ₹52,000 switch bundle inventory.',
      },
      {
        id: 'p5',
        label: 'Margin Window Alert',
        entityType: 'Risk',
        metric: '4% price hike',
        accent: '#FFB649',
        whyAiDecided:
          'Havells/Anchor revisions hit next week; pitching today locks higher margin for both distributor and buyer.',
        evidenceRef: 'WA-19 Supplier Price Revision Signal',
        decisionAction: 'Include pre-hike lock in WhatsApp quote.',
      },
      {
        id: 'p6',
        label: 'Decision Recommendation',
        entityType: 'Decision',
        metric: '87% confidence',
        accent: '#00FF99',
        whyAiDecided:
          'Combining wire recovery with a pre-hike ₹52,000 switch bundle turns collection into immediate margin growth.',
        evidenceRef: 'Opportunity Discovery OPP-01',
        decisionAction: 'Send ₹52,000 Modular Switch Bundle Quote.',
      },
    ],
  },
];

export interface TimelineHorizon {
  id: 'yesterday' | 'today' | 'tomorrow' | 'future';
  horizonLabel: string;
  headline: string;
  statusText: string;
  accent: string;
  amountLabel: string;
  agentOwner: string;
  summary: string;
  milestones: Array<{
    time: string;
    action: string;
    outcome: string;
  }>;
}

export const TIMELINE_HORIZONS: TimelineHorizon[] = [
  {
    id: 'yesterday',
    horizonLabel: 'Yesterday',
    headline: 'Recovered ₹80,000',
    statusText: 'Completed Cycle',
    accent: '#00FF99',
    amountLabel: '+₹80,000 Settled',
    agentOwner: 'Action Planner + Context Agent',
    summary:
      'AI COO detected milestone clearance on Navrang & Deccan accounts and executed timed WhatsApp nudges—unlocking ₹80,000 ahead of weekend banking cutoff.',
    milestones: [
      { time: '11:15 AM', action: 'Sent invoice + RTGS reminder to Navrang Cables', outcome: 'Confirmed same-day settlement' },
      { time: '03:40 PM', action: 'Flagged Metro Buildcon ₹4.2L BOQ arrival', outcome: 'Matched KEI Bhiwandi drum stock' },
      { time: '06:10 PM', action: 'Blocked automatic dispatch to Laxmi Hardware', outcome: 'Prevented ₹1.2L over-limit exposure' },
    ],
  },
  {
    id: 'today',
    horizonLabel: 'Today',
    headline: 'Priority Follow-up',
    statusText: 'Active Mission Control',
    accent: '#00D4FF',
    amountLabel: '₹85,000 Recovery',
    agentOwner: 'Decision Engine + Risk Intelligence',
    summary:
      'Morning War Room prioritizes tying Shree Ganesh Electricals’ new Hinjewadi quote to INV-2048 recovery, alongside Supplier Delta PO approval.',
    milestones: [
      { time: '11:30 AM', action: 'Follow up Customer Alpha (Shree Ganesh Electricals)', outcome: 'Recover ₹85,000 via Hinjewadi leverage' },
      { time: '01:00 PM', action: 'Send 48-hr guaranteed quote to Metro Buildcon', outcome: 'Protect ₹4,20,000 EPC order' },
      { time: '04:30 PM', action: 'Approve Supplier Delta before 5 PM cutoff', outcome: 'Save ₹18,000 on copper rate lock' },
    ],
  },
  {
    id: 'tomorrow',
    horizonLabel: 'Tomorrow',
    headline: 'New Opportunity',
    statusText: 'Staged Execution',
    accent: '#A855F7',
    amountLabel: '+₹52,000 Switch Upsell',
    agentOwner: 'Opportunity Radar + Action Planner',
    summary:
      'Proactively pitches modular switches to Customer Alpha as Hinjewadi wire rough-in completes, and verifies Bharat Infra’s PWD cheque signing.',
    milestones: [
      { time: '09:30 AM', action: 'Send 87% affinity Switch Bundle to Customer Alpha', outcome: 'Capture ₹52,000 finishing-stage demand' },
      { time: '12:00 PM', action: 'Verify Bharat Infra PWD cheque signing (INV-2054)', outcome: 'Expected ₹1,45,000 collection' },
      { time: '03:00 PM', action: 'Lock Anchor Roma 48-hr stock allocation', outcome: 'Beat 4% supplier price revision' },
    ],
  },
  {
    id: 'future',
    horizonLabel: 'Future',
    headline: 'Growth Recommendation',
    statusText: 'Strategic Horizon (30d)',
    accent: '#00FF99',
    amountLabel: '+₹4.5L Quarterly Lift',
    agentOwner: 'AI COO Strategic Engine',
    summary:
      'Shifts working capital from slow-paying retail credit into high-velocity EPC rate contracts with Saraswati Realtech, Patel Enterprises, and Metro Buildcon.',
    milestones: [
      { time: 'Week 2', action: 'Propose Q2 locked rate contract to Saraswati Realtech', outcome: 'Secure ₹2,80,000 Tower B pipeline' },
      { time: 'Week 3', action: 'Shift 20% copper volume to Supplier Delta 45d terms', outcome: 'Free ₹1.8L net working capital' },
      { time: 'Day 30', action: 'Expand Schneider SPD cross-sell across factory accounts', outcome: 'Compress DSO from 42d to 26d' },
    ],
  },
];

export interface RelationshipCategory {
  id: 'strong' | 'growing' | 'weak' | 'at_risk';
  label: string;
  scoreValue: number;
  count: number;
  accent: string;
  strategy: string;
  customerIds: string[];
}

export const RELATIONSHIP_CATEGORIES: RelationshipCategory[] = [
  {
    id: 'strong',
    label: 'Strong Relationships',
    scoreValue: 92,
    count: 6,
    accent: '#00FF99',
    strategy: 'Fast-track credit & pitch high-margin modular switch and automation bundles.',
    customerIds: ['CUST-02', 'CUST-12', 'CUST-05', 'CUST-08', 'CUST-06', 'CUST-14'],
  },
  {
    id: 'growing',
    label: 'Growing Relationships',
    scoreValue: 84,
    count: 4,
    accent: '#00D4FF',
    strategy: 'Protect 48-hour delivery SLAs and lock Q2 rate contracts before competitors quote.',
    customerIds: ['CUST-04', 'CUST-11', 'CUST-15', 'CUST-09'],
  },
  {
    id: 'weak',
    label: 'Weak Relationships',
    scoreValue: 64,
    count: 3,
    accent: '#FFB649',
    strategy: 'Tie fresh site quotations directly to clearing 14–19 day overdue milestone bills.',
    customerIds: ['CUST-01', 'CUST-07', 'CUST-13'],
  },
  {
    id: 'at_risk',
    label: 'At Risk Relationships',
    scoreValue: 44,
    count: 2,
    accent: '#EF4444',
    strategy: 'Reduce credit ceiling immediately and convert new dispatches to UPI advance / COD.',
    customerIds: ['CUST-03', 'CUST-10'],
  },
];

export interface IntelligenceFeedEvent {
  id: string;
  stage: 'COLLECT' | 'UNDERSTAND' | 'DECIDE' | 'ACT';
  message: string;
  detail: string;
  accent: string;
}

export const AI_THINKING_FEED: IntelligenceFeedEvent[] = [
  {
    id: 'feed-1',
    stage: 'COLLECT',
    message: 'Analyzing Customer Alpha...',
    detail: 'Correlated WA-01 payment promise with INV-2048 (₹85,000)',
    accent: '#00D4FF',
  },
  {
    id: 'feed-2',
    stage: 'UNDERSTAND',
    message: 'Risk pattern detected...',
    detail: 'Laxmi Hardware hit 109% credit limit + cheque return flag',
    accent: '#FFB649',
  },
  {
    id: 'feed-3',
    stage: 'COLLECT',
    message: 'Checking payment history...',
    detail: 'Patel Enterprises settled INV-2066 3 days ahead of due date',
    accent: '#00D4FF',
  },
  {
    id: 'feed-4',
    stage: 'UNDERSTAND',
    message: 'Relationship health updated...',
    detail: 'Portfolio relationship index calibrated to 84%',
    accent: '#00FF99',
  },
  {
    id: 'feed-5',
    stage: 'DECIDE',
    message: 'Opportunity discovered...',
    detail: '87% probability Customer Alpha buys Switches (₹52,000)',
    accent: '#00FF99',
  },
  {
    id: 'feed-6',
    stage: 'ACT',
    message: 'Decision generated...',
    detail: 'Priority #1: Recover ₹85,000 + lock Supplier Delta ₹18K savings',
    accent: '#A855F7',
  },
];

export function formatInr(amount: number): string {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString('en-IN');
  return amount < 0 ? `-₹${formatted}` : `₹${formatted}`;
}
