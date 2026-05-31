// All content sourced from the real hatchandtrade.com site.
export const brand = {
  name: 'Hatch & Trade',
  product: 'EtsyBoostPro',
  tagline: 'Boost your Etsy shop with smarter SEO',
  sub: 'AI-powered visibility tools for Etsy sellers who want real growth, not guesswork.',
  promise: 'Get Found. Get Clicks. Get Sales.',
  copyright: '© 2026 by Hatch & Trade, All Rights Reserved.',
  vatNote: 'All prices include VAT.',
};

export const contact = {
  legalName: 'Hatch & Trade',
  owner: 'Jared Leevanus Hournbuckle',
  street: 'Jacobistraße 33',
  city: '61348 Bad Homburg',
  country: 'Germany',
  phone: '+49 6172 2655625',
  email: 'info.hatchandtrade@gmail.com',
  website: 'www.hatchandtrade.com',
  vat: 'DE367684571',
};

export const social = [
  { name: 'Facebook', href: 'https://www.facebook.com/HatchandTrade' },
  { name: 'Instagram', href: 'https://www.instagram.com/hatchandtrade/' },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Shop', href: '/shop' },
  { label: 'Contact', href: '/contact' },
];

export const pillars = [
  {
    n: '01',
    title: 'Get Found Faster',
    body: 'Strategic keyword mapping and Etsy category targeting that boost listing visibility.',
    tint: 'bg-card-sky',
    image: '/assets/dashboard.png',
  },
  {
    n: '02',
    title: 'Convert More Clicks',
    body: 'Optimized titles, tags, and descriptions turn casual browsers into paying customers.',
    tint: 'bg-card-blush',
    image: '/assets/shop-tune.jpg',
  },
  {
    n: '03',
    title: 'Grow With Confidence',
    body: 'Custom reports and SEO insights help you track progress, refine your shop, and scale sustainably.',
    tint: 'bg-card-moss',
    image: '/assets/lifestyle.webp',
  },
];

export const included = [
  'Keyword & SEO Optimization',
  'Personalized Listing Review',
  'Shop Visibility Audit',
  'Action Plan for Immediate Results',
  'Post-Delivery Support (1 free revision)',
];

export const addOns = [
  { title: 'Extra Listing Credit', body: 'Add another optimized listing to any package.' },
  { title: 'Reply Pack', body: '25 conversion-focused Etsy message templates.' },
  { title: 'Mini Audit Pro', body: 'Condensed audit insights for a fast second opinion.' },
];

// "Done-for-you vs DIY", real content from the About page
export const approach = [
  {
    title: 'Done-for-You SEO',
    body: 'Instead of reading Etsy’s checklists, we rewrite your titles, tags, and descriptions with AI-backed research and proven conversion language.',
  },
  {
    title: 'Professional Audits',
    body: 'Instead of automated “needs work” flags, we provide tailored recommendations for your shop’s branding, visuals, and homepage messaging.',
  },
  {
    title: 'Smart Reply Packs',
    body: 'Instead of generic quick replies, we give you polished, conversion-focused scripts that build trust and turn conversations into sales.',
  },
  {
    title: 'Growth Systems',
    body: 'Instead of scattered tips, we create a step-by-step playbook with competitor insights, keyword strategy, and ongoing support.',
  },
];

export const trustStats = [
  { label: 'Delivery window', value: '24-36', suffix: 'h', body: 'Your Shop Read lands in your inbox within a day and a half, not weeks.' },
  { label: 'Clarity guarantee', value: '7', suffix: 'day', body: 'Understand what’s blocking buyers and your next test, or get refunded.' },
  { label: 'Included revision', value: '1', suffix: 'free', body: 'Every EtsyBoostPro package includes one complimentary revision.' },
  { label: 'Strategy engine', value: 'AI', suffix: '+ human', body: 'Real-time trend, search-pattern, and buyer-behavior analysis, applied by a human.' },
];

export type Product = {
  slug: string;
  name: string;
  price: number;
  salePrice?: number;
  badge?: string;
  image: string;
  categories: string[]; // all-products, top-3, micro-services, recommended
  short: string;
  intro: string;
  bullets: string[];
  bestFor: string[];
};

export const products: Product[] = [
  {
    slug: 'etsy-shop-read',
    name: 'Why isn’t your Etsy shop selling?',
    price: 99,
    badge: 'Shop Read',
    image: '/assets/product-shop-read.png',
    categories: ['all-products', 'top-3', 'recommended'],
    short: 'A clear, buyer-first diagnosis of exactly what’s stopping people from buying, and the single best thing to test next.',
    intro:
      'If you’re getting views or favorites but sales feel random, the problem usually isn’t effort, it’s that buyers are hesitating for a specific reason you can’t see from inside your own shop. This is a Shop Read: not an audit, not a template pack, not execution. It’s a clear, buyer-first diagnosis in plain English.',
    bullets: [
      'What’s stopping people from buying',
      'Why it’s happening',
      'The single best thing to test next, and how to tell if it worked',
      'Structured as BLOCKER → WHY → NEXT BEST TEST → SUCCESS METRIC',
      'Delivered by email in 24-36 hours',
      '1 shop + up to 3 listings',
      '7-Day Clarity Guarantee',
    ],
    bestFor: [
      'Sellers who don’t want more ideas, they want the right one',
      'Shops already getting views or favorites but random sales',
      'Anyone who tried SEO tweaks, photo changes, and rewrites and still feels stuck',
    ],
  },
  {
    slug: 'certainty-calm-bundle',
    name: 'Certainty & Calm Bundle',
    price: 54,
    salePrice: 49,
    badge: 'Bundle',
    image: '/assets/product-bundle.png',
    categories: ['all-products'],
    short: 'Fix buyer hesitation before checkout and buyer panic after purchase, two trust tools in one download.',
    intro:
      'Fix buyer hesitation before checkout and buyer panic after purchase. This bundle includes two Etsy buyer-trust tools in one download: the Certainty Copy Pack and the Post-Purchase Scripts.',
    bullets: [
      '7 Etsy description blocks that reinforce your photos',
      '7 Etsy buyer-message scripts for delays, tracking gaps, and review asks',
      'Trigger map',
      'Simple install-and-use structure',
    ],
    bestFor: [
      'Clearer listing copy',
      'Calmer buyer communication',
      'Fewer repeated buyer questions',
      'A smoother buyer experience before and after the sale',
    ],
  },
  {
    slug: 'post-purchase-scripts',
    name: 'Post-Purchase Scripts',
    price: 27,
    image: '/assets/product-post-purchase.jpg',
    categories: ['all-products'],
    short: 'Fewer “Where is it?” messages, fewer cancellations, and fewer shaky reviews after the sale.',
    intro:
      'A practical Etsy support pack for sellers who want fewer “Where is it?” messages, fewer cancellations, and fewer shaky reviews after the sale. 7 paste-ready Etsy message scripts designed to keep buyers calm during the post-purchase window.',
    bullets: [
      '7 Etsy message scripts for the full post-purchase window',
      'An Install Map matching each buyer moment to the right message',
      'Order confirmation + timeline lock, label created, no-scan reassurance',
      '“Where is it?” reply, confirmed delay options, delivered check-in',
      'A review ask without guilt or pressure',
      'A clean 14-day test plan',
    ],
    bestFor: [
      'Sellers seeing WISMO (“where is my order”) messages',
      'Shops with cancellations during shipping delays',
      'Anyone wanting calmer, consistent post-sale communication',
    ],
  },
  {
    slug: 'certainty-copy-pack',
    name: 'Certainty Copy Pack',
    price: 27,
    image: '/assets/product-copy-pack.jpg',
    categories: ['all-products'],
    short: 'When your photos are doing their job but buyers still need a little more reassurance before they order.',
    intro:
      'A fast, practical Etsy listing add-on for sellers whose photos are doing their job, but buyers still need a little more reassurance before they order. 7 paste-ready Etsy description blocks designed to remove hesitation after the click.',
    bullets: [
      '7 Etsy description blocks that remove buyer hesitation',
      'A clear Block Install Map showing where each section goes',
      'A filled example so you can sanity-check your own listing',
      'Templates: the 2-line opener, what-arrives clarity, quality proof',
      'Shipping & timing, review proof, risk reducer, variations guidance',
      'An install checklist and 72-hour test plan',
    ],
    bestFor: [
      'Listings that get clicks but weak checkout behavior',
      'Sellers who feel their listing leaves buyers unsure',
      'Anyone who wants clearer words without rewriting everything',
    ],
  },
  {
    slug: 'clicks-to-orders',
    name: 'Clicks to Orders',
    price: 7,
    image: '/assets/product-clicks.jpg',
    categories: ['all-products'],
    short: 'A skimmable fix for the exact 10-photo sequence that turns traffic into sales.',
    intro:
      'A fast, skimmable Etsy listing fix for sellers who are getting traffic but not enough sales. If shoppers are clicking and then leaving, the problem is often not more SEO, it’s what they see after the click. This gives you the exact 10-photo sequence to reduce buyer guessing and build confidence fast.',
    bullets: [
      'The full 10-photo Etsy listing sequence',
      'A breakdown of what each photo should prove',
      'The first-screen trust logic that keeps buyers scrolling',
      'A simple way to reorganize current photos without redesigning',
      'A clear 72-hour test plan',
    ],
    bestFor: [
      'Listings that get views but weak sales',
      'Sellers tired of guessing what to fix next',
      'Anyone who doesn’t want to reshoot their whole product line',
    ],
  },
  {
    slug: 'first-screen-risk-scan',
    name: 'First-Screen Risk Scan',
    price: 0,
    badge: 'Free',
    image: '/assets/product-risk-scan.jpg',
    categories: ['all-products'],
    short: 'A free 5-minute listing check that spots where trust breaks after the click.',
    intro:
      'A free 5-minute Etsy listing check for sellers who are getting clicks but not enough orders. If shoppers are landing on your listing and still not buying, this helps you spot where trust is breaking after the click.',
    bullets: [
      'Catch first-screen trust gaps that make shoppers pause or leave',
      'See what feels unclear and where buyer confidence drops',
      'Know what to fix first instead of guessing',
      'A fast diagnostic before changing everything',
    ],
    bestFor: [
      'Shops that get traffic but weak sales',
      'Sellers tired of random tweaks',
      'Anyone wanting a fast, free starting point',
    ],
  },
];

export const categories = [
  { slug: 'all-products', label: 'All Products' },
  { slug: 'top-3', label: 'Top 3' },
  { slug: 'micro-services', label: 'Micro Services' },
  { slug: 'recommended', label: 'Recommended' },
];

export const legalPages = [
  { slug: 'imprint', title: 'Legal Notice (Impressum)', file: 'imprint' },
  { slug: 'terms', title: 'Terms & Conditions (AGB)', file: 'terms' },
  { slug: 'privacy', title: 'Privacy Policy', file: 'privacy' },
  { slug: 'refund-policy', title: 'Refund Policy', file: 'refund' },
  { slug: 'right-of-withdrawal', title: 'Right of Withdrawal', file: 'withdrawal' },
];

export function formatPrice(n: number) {
  if (n === 0) return 'Free';
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(n);
}
