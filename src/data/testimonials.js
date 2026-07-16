/**
 * Customer testimonials for Voxelinity — from game devs, 3D artists, and studio directors.
 * Western names only. Avatars use DiceBear "notionists" (clean professional line-art).
 */
const avatar = (seed) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(seed)}`;

export const testimonials = [
  {
    quote:
      'Voxelinity cut our asset pipeline from weeks to hours. I described a full medieval village and had export-ready models in under 10 minutes. The topology is clean enough for production.',
    name: 'Michael Anderson',
    role: 'Game Developer',
    company: 'USA',
    avatar: avatar('Michael Anderson'),
  },
  {
    quote:
      'As a 3D artist, I was skeptical. But the quality of the PBR textures and mesh detail blew me away. I use it for rapid prototyping now and refine from there — saves me days per asset.',
    name: 'Sarah Thompson',
    role: '3D Artist',
    company: 'UK',
    avatar: avatar('Sarah Thompson'),
  },
  {
    quote:
      'We integrated Voxelinity into our studio pipeline and it transformed how we handle environment art. One prompt generates a full scene that used to take a team of artists a week.',
    name: 'Daniel Walker',
    role: 'Studio Director',
    company: 'Canada',
    avatar: avatar('Daniel Walker'),
  },
  {
    quote:
      'The environment builder is incredible for level design. I generate base environments, tweak them in engine, and ship levels in half the time. Game dev has never been this fast.',
    name: 'Emma Richardson',
    role: 'Environment Designer',
    company: 'Australia',
    avatar: avatar('Emma Richardson'),
  },
  {
    quote:
      'For our indie game, Voxelinity is like having a full art team. Characters, props, vehicles — all generated from descriptions and exported straight to Unity. The low-poly style is perfect.',
    name: 'James Carter',
    role: 'Indie Dev',
    company: 'USA',
    avatar: avatar('James Carter'),
  },
  {
    quote:
      'The multi-format export is a lifesaver for VFX work. I generate hero props in USD, bring them into Houdini, and they integrate seamlessly with our existing pipeline. Topology is production-grade.',
    name: 'Olivia Bennett',
    role: 'VFX Supervisor',
    company: 'UK',
    avatar: avatar('Olivia Bennett'),
  },
];

export default testimonials;
