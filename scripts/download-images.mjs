/**
 * Download images from Unsplash for Voxelinity.
 * Run: node scripts/download-images.mjs
 *
 * Images are concept-specific: 3D renders, abstract geometry, tech workspaces.
 */
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';

const BASE = 'public/images';

const images = [
  {
    url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1200&h=800&fit=crop',
    dest: 'hero-3d-preview.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
    dest: 'features/text-to-3d.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop',
    dest: 'features/image-to-3d.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600&h=400&fit=crop',
    dest: 'features/pbr-textures.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=600&h=400&fit=crop',
    dest: 'features/environment-builder.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=600&h=400&fit=crop',
    dest: 'features/multi-format-export.jpg',
  },
  {
    url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop',
    dest: 'features/ai-optimization.jpg',
  },
];

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed: ${url} (${res.status})`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buffer);
  console.log(`✓ ${dest}`);
}

async function main() {
  const featuresDir = join(BASE, 'features');
  if (!existsSync(featuresDir)) await mkdir(featuresDir, { recursive: true });

  for (const img of images) {
    await download(img.url, join(BASE, img.dest));
  }
  console.log('\nAll images downloaded!');
}

main().catch(console.error);
