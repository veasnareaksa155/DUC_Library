import { defineStore } from 'pinia';
import { ref } from 'vue';

export const PRESET_ACCENTS = [
  { id: 'default', name: 'Default', hex: null },
  { id: 'indigo', name: 'Indigo', hex: '#6366F1' },
  { id: 'blue', name: 'Ocean Blue', hex: '#2563EB' },
  { id: 'emerald', name: 'Emerald', hex: '#10B981' },
  { id: 'violet', name: 'Violet', hex: '#8B5CF6' },
  { id: 'rose', name: 'Rose', hex: '#F43F5E' },
  { id: 'amber', name: 'Amber', hex: '#F59E0B' },
  { id: 'teal', name: 'Teal', hex: '#14B8A6' }
];

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function adjustHex(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const toHex = (v) => clamp(v).toString(16).padStart(2, '0');
  return `#${toHex(r + amount)}${toHex(g + amount)}${toHex(b + amount)}`;
}

const ACCENT_CSS_VARS = [
  '--accent-primary',
  '--accent-primary-hover',
  '--accent-gold',
  '--accent-gold-soft',
  '--accent-gradient',
  '--border-highlight',
  '--nav-active-bg',
  '--nav-active-text'
];

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(localStorage.getItem('duc_theme') !== 'light');
  const accentColor = ref(localStorage.getItem('duc_accent_color') || 'default');

  function applyTheme(dark) {
    if (dark) {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }

  function applyAccentColor(color) {
    const root = document.documentElement;
    if (!color || color === 'default') {
      ACCENT_CSS_VARS.forEach(v => root.style.removeProperty(v));
      return;
    }

    const { r, g, b } = hexToRgb(color);
    const hoverHex = adjustHex(color, isDark.value ? 18 : -18);
    const soft = `rgba(${r}, ${g}, ${b}, 0.14)`;

    root.style.setProperty('--accent-primary', color);
    root.style.setProperty('--accent-primary-hover', hoverHex);
    root.style.setProperty('--accent-gold', color);
    root.style.setProperty('--accent-gold-soft', soft);
    root.style.setProperty('--accent-gradient', `linear-gradient(135deg, ${color} 0%, ${hoverHex} 100%)`);
    root.style.setProperty('--border-highlight', color);
    root.style.setProperty('--nav-active-bg', soft);
    root.style.setProperty('--nav-active-text', color);
  }

  function toggleTheme() {
    setTheme(!isDark.value);
  }

  function setTheme(dark) {
    isDark.value = dark;
    const themeName = dark ? 'dark' : 'light';
    localStorage.setItem('duc_theme', themeName);
    applyTheme(dark);
    applyAccentColor(accentColor.value);
  }

  function setAccentColor(color) {
    const val = color || 'default';
    accentColor.value = val;
    localStorage.setItem('duc_accent_color', val);
    applyAccentColor(val);
  }

  // Initialize theme and accent on load
  applyTheme(isDark.value);
  applyAccentColor(accentColor.value);

  return {
    isDark,
    accentColor,
    toggleTheme,
    applyTheme,
    setTheme,
    setAccentColor
  };
});
