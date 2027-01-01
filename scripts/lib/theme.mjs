// Two palettes, one per GitHub theme: neutrals plus a single ember accent.
// Every text colour (fg, muted, accent) is at least 4.5:1 on canvas, well and both ends of sky.

export const themes = {
  dark: {
    name: 'dark',
    fg: '#e6edf3',
    muted: '#9da7b3',
    line: '#30363d',
    well: '#151b23',
    accent: '#ff9466',
    sky: ['#07090d', '#131922'],
    heat: ['#1c2129', '#4a2a20', '#7d4230', '#b8623f', '#ff9466', '#ffd0b8'],
  },
  light: {
    name: 'light',
    fg: '#1f2328',
    muted: '#59636e',
    line: '#d1d9e0',
    well: '#f6f8fa',
    accent: '#b0410e',
    sky: ['#eef1f4', '#fbfaf8'],
    heat: ['#eaeef2', '#fbd5c2', '#f3a67f', '#de7440', '#b0410e', '#6b2506'],
  },
};
