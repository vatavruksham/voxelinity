/**
 * Feature catalog for Voxelinity — AI 3D Asset Generation.
 * Visuals are CSS/SVG meshes rendered in the UI (no flat stock photos).
 */
export const features = [
  {
    id: 'text-to-3d',
    title: 'Text-to-3D',
    description:
      'Describe any object, character, or scene in plain text and watch Voxelinity generate a fully detailed 3D model in seconds.',
    icon: 'Type',
    visual: 'cube',
    category: 'Core AI',
  },
  {
    id: 'image-to-3d',
    title: 'Image-to-3D',
    description:
      'Upload a sketch, photo, or concept art — Voxelinity reconstructs production-ready geometry with materials and proportions.',
    icon: 'ImagePlus',
    visual: 'octa',
    category: 'Core AI',
  },
  {
    id: 'pbr-textures',
    title: 'PBR Texture Generation',
    description:
      'Generate albedo, normal, roughness, and metallic maps from text. Tile-ready and optimized for Unreal and Unity.',
    icon: 'Palette',
    visual: 'voxel',
    category: 'Textures',
  },
  {
    id: 'environment-builder',
    title: 'Environment Builder',
    description:
      'Create complete 3D environments — forests, cities, interiors, sci-fi landscapes — from a single prompt.',
    icon: 'Mountain',
    visual: 'voxel',
    category: 'Environments',
  },
  {
    id: 'multi-format-export',
    title: 'Multi-Format Export',
    description:
      'Export glTF, FBX, OBJ, or USD optimized for engines, film pipelines, AR/VR, and 3D printing.',
    icon: 'Download',
    visual: 'cube',
    category: 'Pipeline',
  },
  {
    id: 'ai-optimization',
    title: 'AI Optimization',
    description:
      'Automatic mesh optimization, LOD generation, and polygon reduction without quality loss.',
    icon: 'Zap',
    visual: 'octa',
    category: 'Optimization',
  },
];

export default features;
