export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Elena Vance',
    role: 'Industrial Designer, San Francisco',
    rating: 5,
    quote:
      'Every piece from NOVA MART feels intentionally engineered. The Halo Desk Lamp and Aero 75 keyboard transformed my studio desk into a calm, distraction-free workspace.',
    product: 'Halo Architectural Desk Lamp',
  },
  {
    id: 't2',
    name: 'Marcus Chen',
    role: 'Product Lead, New York',
    rating: 5,
    quote:
      'The Studio Pro headphones beat flagship brands twice their price on comfort and clarity. Packaging, delivery speed, and build quality are genuinely top-tier.',
    product: 'Nova Studio Pro ANC Headphones',
  },
  {
    id: 't3',
    name: 'Sora Takahashi',
    role: 'Creative Director, Seattle',
    rating: 5,
    quote:
      'I travel weekly with the Carbon Weave Backpack and Merino Overcoat. Minimalist design with zero compromises on durability or weather protection.',
    product: 'Carbon Weave Commuter Backpack',
  },
];

export const SPECIAL_OFFER = {
  eyebrow: 'Limited Season Event',
  title: 'The Studio Edit — 20% Off Orders Over $200',
  description:
    'Upgrade your daily kit with curated reductions across flagship audio, technical outerwear, and architectural home objects. Apply code at checkout or save directly on featured markdowns.',
  promoCode: 'NOVA20',
  discountPercent: 20,
  minOrder: 200,
};

export const PROMO_CODES = {
  NOVA20: { code: 'NOVA20', percent: 20, minSubtotal: 200, label: '20% off orders $200+' },
  WELCOME10: { code: 'WELCOME10', percent: 10, minSubtotal: 0, label: '10% welcome reward' },
};
