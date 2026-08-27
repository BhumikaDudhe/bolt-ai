// Visual identity presets for BOLT so the same character reads consistently
// across light and dark mode -- only materials change, never the geometry.

export const robotThemes = {
  light: {
    body: '#f7f5fb',
    bodyShadow: '#e7e2f3',
    face: '#1c2233',
    faceGlow: '#5ce6cf',
    accent: '#c9c2f0',
    accentSoft: '#f3c9df',
    joint: '#5ce6cf',
    ambient: '#ffffff',
    rimLight: '#8b83e8',
  },
  dark: {
    body: '#1b2740',
    bodyShadow: '#0e1727',
    face: '#050a14',
    faceGlow: '#38bdf8',
    accent: '#756cf6',
    accentSoft: '#56cdba',
    joint: '#38bdf8',
    ambient: '#1c2b45',
    rimLight: '#756cf6',
  },
};

export const eyeShapes = {
  idle: { scaleY: 1, curve: 0.4 },
  happy: { scaleY: 0.7, curve: 0.9 },
  mentor: { scaleY: 0.9, curve: 0.6 },
};
