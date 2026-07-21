/**
 * Pricing tiers for Voxelinity. Three tiers: Maker, Studio, Enterprise.
 * All CTAs route to /login (BUY NOW).
 */
export const pricing = [
  {
    id: 'maker',
    name: 'Maker',
    price: 29,
    priceLabel: '$29/mo',
    renderLimit: 'Up to 100 assets/month',
    features: [
      'Up to 100 3D asset generations/month',
      'Text-to-3D and Image-to-3D',
      'glTF and OBJ export',
      'Standard quality meshes',
      'PBR texture generation',
      'Community support',
    ],
    highlighted: false,
    ctaText: 'BUY NOW',
  },
  {
    id: 'studio',
    name: 'Studio',
    price: 79,
    priceLabel: '$79/mo',
    renderLimit: 'Up to 500 assets/month',
    features: [
      'Up to 500 3D asset generations/month',
      'Everything in Maker',
      'All export formats (glTF/FBX/OBJ/USD)',
      'High-quality mesh optimization',
      'Environment Builder access',
      'LOD auto-generation',
      'Priority support',
    ],
    highlighted: true,
    ctaText: 'BUY NOW',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    priceLabel: 'Custom',
    renderLimit: 'Unlimited assets',
    features: [
      'Unlimited 3D asset generations',
      'Everything in Studio',
      'Custom model training on your style',
      'API access for pipeline integration',
      'Dedicated account manager',
      'SSO & team management',
      'Custom export configurations',
      'White-label option',
    ],
    highlighted: false,
    ctaText: 'BUY NOW',
  },
];

export default pricing;

/**
 * Feature comparison matrix across tiers.
 */
export const comparison = [
  {
    label: 'Monthly asset generations',
    maker: '100',
    studio: '500',
    enterprise: 'Unlimited',
  },
  {
    label: 'Text-to-3D',
    maker: true,
    studio: true,
    enterprise: true,
  },
  {
    label: 'Image-to-3D',
    maker: true,
    studio: true,
    enterprise: true,
  },
  {
    label: 'PBR Textures',
    maker: true,
    studio: true,
    enterprise: true,
  },
  {
    label: 'Environment Builder',
    maker: false,
    studio: true,
    enterprise: true,
  },
  {
    label: 'Export formats',
    maker: 'glTF, OBJ',
    studio: 'glTF, FBX, OBJ, USD',
    enterprise: 'All + custom',
  },
  {
    label: 'Mesh optimization',
    maker: 'Standard',
    studio: 'Advanced',
    enterprise: 'Advanced + custom',
  },
  {
    label: 'LOD generation',
    maker: false,
    studio: true,
    enterprise: true,
  },
  {
    label: 'API access',
    maker: false,
    studio: false,
    enterprise: true,
  },
  {
    label: 'Custom model training',
    maker: false,
    studio: false,
    enterprise: true,
  },
  {
    label: 'Team members',
    maker: '1',
    studio: '5',
    enterprise: 'Unlimited',
  },
  {
    label: 'Support',
    maker: 'Community',
    studio: 'Priority',
    enterprise: 'Dedicated manager',
  },
];

/**
 * Frequently asked questions for the pricing page.
 */
export const faqs = [
  {
    q: 'Is there a free trial?',
    a: 'There is no free trial — instead you can test the AI live on our home page with the interactive 3D asset generator demo. When you are ready, pick a plan and start generating production-ready 3D assets immediately.',
  },
  {
    q: 'What 3D formats can I export?',
    a: 'Maker plan supports glTF and OBJ. Studio and Enterprise plans support all major formats including glTF, FBX, OBJ, and USD. Enterprise customers can also request custom export configurations for proprietary pipelines.',
  },
  {
    q: 'Can I use generated assets commercially?',
    a: 'Absolutely. All assets generated on any paid plan come with full commercial rights. You own the output and can use it in games, films, products, or any commercial project without attribution.',
  },
  {
    q: 'What is the quality of generated meshes?',
    a: 'Voxelinity generates production-grade meshes with clean topology, proper UV unwrapping, and optimized polygon counts. Studio and Enterprise plans include advanced mesh optimization and automatic LOD generation for game-ready assets.',
  },
  {
    q: 'Can I integrate Voxelinity into my pipeline?',
    a: 'Enterprise plans include full API access for pipeline integration. Connect Voxelinity to your existing tools — Unreal Engine, Unity, Blender, Maya, or custom pipelines — and generate assets programmatically.',
  },
  {
    q: 'What happens if I exceed my monthly limit?',
    a: 'You can upgrade your plan at any time. Additional asset packs are also available as add-ons. Enterprise customers have unlimited generations with no caps.',
  },
  {
    q: 'Do you offer a money-back guarantee?',
    a: 'Yes. Every plan includes a 14-day money-back guarantee. If Voxelinity does not meet your production needs, contact support within 14 days of your first payment for a full refund.',
  },
];
