export const ROUTES = {
  home: '/',
  cart: '/cart',
  address: '/checkout/address',
  payment: '/checkout/payment',
  verification: '/checkout/verification',
  confirmation: '/checkout/confirmation',
}

export const STORE_NOTIFICATION_EMAIL = 'store@example.com'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const products = [
  {
    id: 'nimbus-headphones',
    name: 'Nimbus Noise-Cancel Headphones',
    department: 'Electronics',
    price: 129,
    originalPrice: 179,
    rating: 4.4,
    reviews: 2341,
    badge: 'Limited time deal',
    description: 'Wireless over-ear headphones with adaptive audio and a 30-hour battery.',
    delivery: 'FREE delivery tomorrow',
    stock: 'In stock',
    accent: '#5c7a96',
    accentSoft: '#d9e6f0',
  },
  {
    id: 'compact-air-fryer',
    name: 'Compact Air Fryer Pro',
    department: 'Home',
    price: 89,
    originalPrice: 129,
    rating: 4.6,
    reviews: 1812,
    badge: 'Best seller',
    description: 'Six preset modes, quick heat circulation, and a family-size 5.5qt basket.',
    delivery: 'FREE delivery Friday',
    stock: 'In stock',
    accent: '#d48852',
    accentSoft: '#f6dcc6',
  },
  {
    id: 'ergonomic-desk-lamp',
    name: 'Ergonomic Desk Lamp',
    department: 'Office',
    price: 32,
    originalPrice: 46,
    rating: 4.5,
    reviews: 947,
    badge: 'Amazon-style pick',
    description: 'Color-tunable LED desk lamp with USB-C charging and swivel arm.',
    delivery: 'FREE delivery tomorrow',
    stock: 'In stock',
    accent: '#60726f',
    accentSoft: '#dbe4e2',
  },
  {
    id: 'velocity-sneakers',
    name: 'Velocity Running Sneakers',
    department: 'Fashion',
    price: 58,
    originalPrice: 78,
    rating: 4.3,
    reviews: 1604,
    badge: 'Top brand',
    description: 'Breathable trainers with cushioned midsoles and everyday wear support.',
    delivery: 'FREE delivery Saturday',
    stock: 'Only 7 left',
    accent: '#9f6b7f',
    accentSoft: '#f1dbe4',
  },
  {
    id: 'daily-skincare-set',
    name: 'Daily Skincare Set',
    department: 'Beauty',
    price: 24,
    originalPrice: 35,
    rating: 4.7,
    reviews: 1211,
    badge: 'Trending',
    description: 'Cleanser, serum, and barrier cream bundled for quick daily routines.',
    delivery: 'FREE delivery Friday',
    stock: 'In stock',
    accent: '#c59f78',
    accentSoft: '#f4e4d5',
  },
  {
    id: 'story-box',
    name: 'Kids Story Box Set',
    department: 'Books & Toys',
    price: 19,
    originalPrice: 29,
    rating: 4.8,
    reviews: 675,
    badge: 'Gift favorite',
    description: 'Illustrated bedtime stories packed in a keepsake box for younger readers.',
    delivery: 'FREE delivery Friday',
    stock: 'In stock',
    accent: '#6280b1',
    accentSoft: '#dce5f7',
  },
  {
    id: 'gaming-mouse',
    name: 'Pulse RGB Gaming Mouse',
    department: 'Electronics',
    price: 39,
    originalPrice: 59,
    rating: 4.5,
    reviews: 2089,
    badge: 'Hot release',
    description: 'Ultra-light wired mouse with custom DPI settings and programmable buttons.',
    delivery: 'FREE delivery tomorrow',
    stock: 'In stock',
    accent: '#7a5d9c',
    accentSoft: '#e6dff2',
  },
  {
    id: 'smart-water-bottle',
    name: 'Smart Water Bottle',
    department: 'Fitness',
    price: 35,
    originalPrice: 49,
    rating: 4.2,
    reviews: 839,
    badge: 'New arrival',
    description: 'Glowing hydration reminders, double-wall insulation, and app syncing.',
    delivery: 'FREE delivery Saturday',
    stock: 'In stock',
    accent: '#4f928f',
    accentSoft: '#d7efec',
  },
  {
    id: 'ceramic-pan',
    name: 'Ceramic Cookware Pan',
    department: 'Home',
    price: 42,
    originalPrice: 62,
    rating: 4.4,
    reviews: 1438,
    badge: 'Great for kitchen',
    description: 'Non-stick ceramic pan with induction-safe base and cool-touch handle.',
    delivery: 'FREE delivery Friday',
    stock: 'In stock',
    accent: '#738856',
    accentSoft: '#dfe8d1',
  },
  {
    id: 'trail-backpack',
    name: 'Trail Travel Backpack',
    department: 'Fashion',
    price: 54,
    originalPrice: 74,
    rating: 4.6,
    reviews: 1903,
    badge: 'Most wished for',
    description: 'Water-resistant backpack with shoe compartment and padded laptop sleeve.',
    delivery: 'FREE delivery tomorrow',
    stock: 'In stock',
    accent: '#7c6655',
    accentSoft: '#e7ddd5',
  },
  {
    id: 'tablet-stand',
    name: 'Folding Tablet Stand',
    department: 'Office',
    price: 18,
    originalPrice: 28,
    rating: 4.5,
    reviews: 1104,
    badge: 'Under $25',
    description: 'Aluminum tablet stand with adjustable height for video calls and streaming.',
    delivery: 'FREE delivery tomorrow',
    stock: 'In stock',
    accent: '#6b7a84',
    accentSoft: '#dce4ea',
  },
  {
    id: 'portable-speaker',
    name: 'Portable Bluetooth Speaker',
    department: 'Electronics',
    price: 47,
    originalPrice: 69,
    rating: 4.3,
    reviews: 1722,
    badge: 'Weekend deal',
    description: 'Compact speaker with punchy bass, IPX7 splash resistance, and 14-hour playtime.',
    delivery: 'FREE delivery Saturday',
    stock: 'In stock',
    accent: '#476c89',
    accentSoft: '#d4e4f0',
  },
]

export const spotlightSections = [
  {
    title: 'Upgrade your workspace',
    department: 'Office',
    copy: 'Desk lighting, stands, and accessories built for long workdays.',
  },
  {
    title: 'Refresh your home',
    department: 'Home',
    copy: 'Kitchen tools and home gadgets with strong review counts.',
  },
  {
    title: 'Move with less effort',
    department: 'Fashion',
    copy: 'Travel bags and everyday footwear with fast-shipping tags.',
  },
  {
    title: 'Everyday entertainment',
    department: 'Electronics',
    copy: 'Top-performing audio and gaming accessories at deal pricing.',
  },
]

export const perks = [
  {
    title: 'Fast shipping',
    copy: 'Most items are tagged for next-day or two-day delivery.',
  },
  {
    title: 'Deal-led discovery',
    copy: 'Savings, original prices, and badges stay visible while shopping.',
  },
  {
    title: 'Dense browsing',
    copy: 'Search, department filters, and sorting reduce friction immediately.',
  },
]

export const quickLinks = [
  "Today's Deals",
  'Customer Service',
  'Registry',
  'Gift Cards',
  'Sell',
  'Best Sellers',
]

export const stats = [
  { label: 'Deals live today', value: '1,200+' },
  { label: 'Products with fast delivery', value: '82%' },
  { label: 'Average shopper rating', value: '4.5/5' },
]

export const createEmptyShippingForm = () => ({
  fullName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
})

export const createEmptyPaymentForm = () => ({
  method: 'Card via Stripe',
  billingName: '',
  billingEmail: '',
  billingZip: '',
  orderNotes: '',
  secureAcknowledgement: false,
})

export const createEmptyVerificationForm = () => ({
  code: '',
  confirmTestMode: false,
})

export const formatCurrency = (value) => currencyFormatter.format(value)

export const getDiscountPercent = (product) =>
  Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

export const getRatingLabel = (rating) => `Rating ${rating.toFixed(1)}/5`

export const buildOrderMailto = (order) => {
  const lines = [
    `Order number: ${order.orderNumber}`,
    `Placed at: ${order.placedAt}`,
    '',
    'Customer details',
    `Name: ${order.shipping.fullName}`,
    `Email: ${order.shipping.email}`,
    `Phone: ${order.shipping.phone}`,
    `Address 1: ${order.shipping.addressLine1}`,
    `Address 2: ${order.shipping.addressLine2 || '-'}`,
    `City: ${order.shipping.city}`,
    `State: ${order.shipping.state}`,
    `Postal code: ${order.shipping.postalCode}`,
    `Country: ${order.shipping.country}`,
    '',
    'Payment step',
    `Method: ${order.payment.method}`,
    `Billing name: ${order.payment.billingName}`,
    `Billing email: ${order.payment.billingEmail}`,
    `Billing ZIP: ${order.payment.billingZip}`,
    `Order notes: ${order.payment.orderNotes || '-'}`,
    `Verification status: ${order.verificationStatus}`,
    '',
    'Items',
    ...order.items.map(
      (item) =>
        `- ${item.name} x${item.quantity} (${formatCurrency(item.price * item.quantity)})`,
    ),
    '',
    `Subtotal: ${formatCurrency(order.subtotal)}`,
    `Savings: ${formatCurrency(order.totalSavings)}`,
    '',
    'Note: This demo does not collect raw card numbers, CVV, or OTP codes.',
  ]

  return `mailto:${STORE_NOTIFICATION_EMAIL}?subject=${encodeURIComponent(
    `Order ${order.orderNumber}`,
  )}&body=${encodeURIComponent(lines.join('\n'))}`
}
