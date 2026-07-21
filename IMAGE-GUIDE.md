# Voxelinity — Image Guide

## Image Concept
Voxelinity uses **CSS/SVG mesh previews** for Features, Hero, and Demo — not flat stock photos.
Visuals should feel like a 3D studio: wire meshes, characters, props, environments, PBR planes.

## Image Rules (REQUIRED)
- Do NOT use ClinicPilot / healthcare / stock photo leftovers.
- Do NOT bake feature titles or marketing sentences into images.
- Prefer live SVG/CSS asset previews (`WireMesh.jsx`) over Unsplash.

## Feature Visuals (in-app, not `/public/images/features/`)
1. Text-to-3D → cube / character mesh
2. Image-to-3D → octahedron mesh
3. PBR Textures → texture plane mesh
4. Environment Builder → environment / voxel mesh
5. Multi-Format Export → cube + export badges
6. AI Optimization → octahedron mesh

## Hero
- `HeroAssetPreview` — large knight character mesh + vehicle/prop/env thumbs (SVG only)

## Avatars
- DiceBear notionists: `https://api.dicebear.com/7.x/notionists/svg?seed=NAME`

## Notes
- No medical/clinic imagery
- `/public/images/features/` should stay empty unless a true concept asset is added
