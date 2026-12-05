export const BUSINESS_INFO = {
  name: 'LD-56 Knights Fencing',
  shortName: 'Knights Fencing',
  badge: 'LD-56',
  location: 'Knightdale, NC',
  serviceArea: 'Knightdale & Eastern Wake County',
  phoneDisplay: '(919) 815-3388',
  phoneHref: 'tel:+19198153388',
  hours: 'Mon–Sat: 7:30 AM – 6:00 PM',
};

export const WHY_CHOOSE_US = [
  {
    id: 'local-experts',
    title: 'Local Experts',
    description:
      'We specialize in Knightdale subdivisions and know exactly what your community requires.',
    highlight: 'Knightdale Subdivision Specialists',
  },
  {
    id: 'hoa-process',
    title: 'Hassle-Free HOA Process',
    description:
      'We handle the heavy lifting by supplying a complete layout and specification package for your submission.',
    highlight: 'Included HOA Blueprint Package',
  },
  {
    id: 'zero-guesswork',
    title: 'Zero Guesswork',
    description:
      'Know exactly what you are paying for with our transparent upfront quoting and accurate boundary checking.',
    highlight: 'Upfront Pricing & Line Verification',
  },
];

export const FENCE_STYLES = [
  {
    id: 'wood-privacy',
    name: '6ft Wood Privacy Fence',
    shortName: 'Wood Privacy',
    tagline: 'Ultimate Backyard Seclusion',
    description:
      'The classic choice for ultimate backyard seclusion. Built with premium pressure-treated boards designed to handle North Carolina humidity without warping.',
    image: '/images/style-wood-privacy.jpg',
    height: '6 ft Standard',
    maintenance: 'Low (Seal every 2–3 yrs)',
    hoaFriendly: 'Widely HOA-Approved',
    rateRange: [26, 36], // realistic installed $/linear ft range
    specs: [
      'Premium #1 pressure-treated pine pickets',
      'Concrete-set 4x4 posts built for NC clay & humidity',
      'Dog-ear or framed cap-and-trim finish options',
    ],
  },
  {
    id: 'white-vinyl',
    name: 'White Vinyl Fencing',
    shortName: 'White Vinyl',
    tagline: 'Zero Maintenance & Crisp Curb Appeal',
    description:
      'Zero maintenance, lifetime curb appeal. Completely blocks sightlines while remaining clean, crisp, and fade-resistant.',
    image: '/images/style-white-vinyl.jpg',
    height: '6 ft Tongue & Groove',
    maintenance: 'Zero Maintenance',
    hoaFriendly: 'Top Subdivision Choice',
    rateRange: [34, 46],
    specs: [
      'UV-stabilized virgin PVC that resists yellowing',
      'Aluminum-reinforced bottom rails to prevent sagging',
      'Full sightline block with matching self-closing gates',
    ],
  },
  {
    id: 'black-aluminum',
    name: 'Black Aluminum Pool Code Fence',
    shortName: 'Black Aluminum',
    tagline: 'Sleek NC Pool-Code Safety',
    description:
      'Sleek safety that meets all North Carolina structural pool codes. Enhances security without blocking a gorgeous view.',
    image: '/images/style-black-aluminum.jpg',
    height: '4.5 ft – 5 ft Pool Code',
    maintenance: 'Rust-Free Powder Coat',
    hoaFriendly: 'Pool & Pond Lot Favorite',
    rateRange: [32, 44],
    specs: [
      'Meets North Carolina structural pool barrier codes',
      'Powder-coated architectural black finish',
      'Preserves open views for pond, wooded, and corner lots',
    ],
  },
  {
    id: 'chain-link',
    name: 'Traditional Chain Link',
    shortName: 'Chain Link',
    tagline: 'Durable & Cost-Effective Enclosure',
    description:
      'Cost-effective and durable boundary demarcation. Perfect for pet containment and large yard enclosures.',
    image: '/images/style-chain-link.jpg',
    height: '4 ft – 6 ft Options',
    maintenance: 'Virtually Maintenance-Free',
    hoaFriendly: 'Great for Large & Pet Yards',
    rateRange: [18, 26],
    specs: [
      'Heavy-gauge galvanized or black vinyl-coated mesh',
      'Tightly tensioned rails for secure pet containment',
      'Ideal value for expansive backyards & side runs',
    ],
  },
];

export const LINEAR_FOOTAGE_PRESETS = [100, 150, 200, 250];

export const INSTALLATION_TIMELINES = [
  {
    value: 'Immediate',
    label: 'Immediate',
    detail: 'Ready as soon as HOA & locates clear',
  },
  {
    value: '1-2 Months',
    label: '1–2 Months',
    detail: 'Closing soon or planning spring/summer install',
  },
  {
    value: 'Planning Phase',
    label: 'Planning Phase',
    detail: 'Budgeting & reviewing HOA guidelines',
  },
];

export const TIME_SLOTS = [
  { value: 'Morning (8:00 AM – 11:00 AM)', label: 'Morning', hours: '8:00 AM – 11:00 AM' },
  { value: 'Midday (11:00 AM – 2:00 PM)', label: 'Midday', hours: '11:00 AM – 2:00 PM' },
  { value: 'Afternoon (2:00 PM – 5:00 PM)', label: 'Afternoon', hours: '2:00 PM – 5:00 PM' },
  { value: 'Saturday (9:00 AM – 12:00 PM)', label: 'Saturday', hours: '9:00 AM – 12:00 PM' },
];

export const HOA_BLUEPRINT_ITEMS = [
  'Scaled property boundary & fence line overlay',
  'Professional gate placement & swing-direction diagram',
  'Full material, height & color specification sheet',
  'Knightdale subdivision setback & pool-code notes',
];

export function calculateEstimateRange(styleId, linearFeet, gates = 1) {
  const style = FENCE_STYLES.find((s) => s.id === styleId) || FENCE_STYLES[0];
  const feet = Math.max(50, Math.min(800, Number(linearFeet) || 150));
  const gateCount = Math.max(0, Math.min(4, Number(gates) || 0));
  const gateAllowanceLow = gateCount * 220;
  const gateAllowanceHigh = gateCount * 340;

  const rawLow = feet * style.rateRange[0] + gateAllowanceLow;
  const rawHigh = feet * style.rateRange[1] + gateAllowanceHigh;

  const roundToHundred = (val) => Math.round(val / 100) * 100;
  return {
    low: roundToHundred(rawLow),
    high: roundToHundred(rawHigh),
    style,
    feet,
    gateCount,
  };
}
