/**
 * Voxelinity leadership team — Amsterdam-based, founded 2024.
 * Avatars use DiceBear "notionists" (clean professional line-art), seeded by name.
 */
const avatar = (seed) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(seed)}`;

export const team = [
  {
    name: 'Lucas de Vries',
    title: 'CEO & Co-Founder',
    photo: avatar('Lucas de Vries'),
    bio: 'Lucas spent a decade in game development before founding Voxelinity. After watching studios burn months on 3D asset pipelines, he set out to make professional 3D content creation instant and accessible to everyone.',
  },
  {
    name: 'Maya Kowalski',
    title: 'CTO & Co-Founder',
    photo: avatar('Maya Kowalski'),
    bio: 'Maya is a machine learning researcher specializing in 3D generative models and neural radiance fields. She leads the AI engine that transforms text and images into production-ready 3D geometry.',
  },
  {
    name: 'Thomas Berg',
    title: 'Head of 3D',
    photo: avatar('Thomas Berg'),
    bio: 'Thomas brings 15 years of experience from AAA game studios. He ensures every model Voxelinity generates meets the topology, UV, and material standards required for real-time engines and film pipelines.',
  },
  {
    name: 'Sophia Laurent',
    title: 'VP Product',
    photo: avatar('Sophia Laurent'),
    bio: 'Sophia is a product leader with deep experience in creative tools. She bridges the gap between AI research and the workflows that game developers, 3D artists, and studios actually use day-to-day.',
  },
];

export default team;
