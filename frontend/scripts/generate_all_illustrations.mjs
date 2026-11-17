import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('frontend/public/images');
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

// Brand Tokens
const NAVY_950 = '#0A1A2E';
const NAVY_900 = '#102844';
const NAVY_800 = '#1A3A63';
const NAVY_700 = '#264F82';
const AZURE_500 = '#1F6FEB';
const AZURE_400 = '#4C93FF';
const TINT = '#EAF2FF';
const AMBER = '#FFC857';
const TEAL = '#12B5A6';
const VIOLET = '#7C5CFF';
const EMERALD = '#1FAE6B';
const ORANGE = '#FF8A3D';
const MAGENTA = '#E0508F';
const BORDER = '#DDE4EE';
const WHITE = '#FFFFFF';

// Helper for drop shadow filter
const filterDef = `
  <defs>
    <filter id="navyShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#0A1A2E" flood-opacity="0.14" />
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0A1A2E" flood-opacity="0.08" />
    </filter>
    <filter id="subtleShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#0A1A2E" flood-opacity="0.08" />
    </filter>
    <linearGradient id="bgNavy" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${NAVY_900}" />
      <stop offset="100%" stop-color="${NAVY_950}" />
    </linearGradient>
    <linearGradient id="azureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${AZURE_400}" />
      <stop offset="100%" stop-color="${AZURE_500}" />
    </linearGradient>
  </defs>
`;

const illustrations = [
  // ── 1. SIX CORE PILLARS (1200x1200) ──
  {
    name: 'pillar-resume',
    width: 1200,
    height: 1200,
    svg: `<svg viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1200" rx="40" fill="url(#bgNavy)" />
      <!-- Grid Lines -->
      <g stroke="${NAVY_800}" stroke-width="1.5" stroke-dasharray="8 8" opacity="0.6">
        <line x1="200" y1="0" x2="200" y2="1200" />
        <line x1="600" y1="0" x2="600" y2="1200" />
        <line x1="1000" y1="0" x2="1000" y2="1200" />
        <line x1="0" y1="300" x2="1200" y2="300" />
        <line x1="0" y1="600" x2="1200" y2="600" />
        <line x1="0" y1="900" x2="1200" y2="900" />
      </g>
      <!-- Layered Paper Sheets -->
      <rect x="360" y="240" width="480" height="660" rx="20" fill="${NAVY_800}" filter="url(#navyShadow)" opacity="0.7" />
      <rect x="330" y="270" width="480" height="660" rx="20" fill="${NAVY_700}" filter="url(#navyShadow)" opacity="0.85" />
      <rect x="300" y="300" width="480" height="660" rx="20" fill="${WHITE}" filter="url(#navyShadow)" />
      
      <!-- Architectural Resume Geometry on Top Sheet -->
      <rect x="350" y="360" width="220" height="24" rx="4" fill="${NAVY_900}" />
      <rect x="350" y="400" width="140" height="12" rx="3" fill="${AZURE_500}" />
      <!-- Rulers & Accent Marks in Action Azure #1F6FEB -->
      <line x1="350" y1="440" x2="730" y2="440" stroke="${BORDER}" stroke-width="2" />
      <rect x="350" y="470" width="380" height="8" rx="2" fill="${TINT}" />
      <rect x="350" y="490" width="340" height="8" rx="2" fill="${TINT}" />
      <rect x="350" y="510" width="360" height="8" rx="2" fill="${TINT}" />

      <!-- Section Block 2 with STAR tags -->
      <rect x="350" y="550" width="180" height="16" rx="4" fill="${NAVY_900}" />
      <rect x="350" y="580" width="380" height="80" rx="8" fill="#F4F7FB" stroke="${BORDER}" stroke-width="1.5" />
      <circle cx="375" cy="620" r="8" fill="${AZURE_500}" />
      <rect x="400" y="605" width="220" height="10" rx="2" fill="${NAVY_900}" />
      <rect x="400" y="625" width="180" height="8" rx="2" fill="#51607A}" />
      <rect x="650" y="612" width="60" height="16" rx="4" fill="${AZURE_500}" opacity="0.15" />

      <!-- Caliper Measurement Overlays -->
      <path d="M750 300 L790 300 M770 300 L770 960 M750 960 L790 960" stroke="${AZURE_500}" stroke-width="2" stroke-linecap="round" />
      <circle cx="770" cy="630" r="14" fill="${AZURE_500}" />
      <circle cx="770" cy="630" r="4" fill="${WHITE}" />
    </svg>`
  },

  {
    name: 'pillar-ats',
    width: 1200,
    height: 1200,
    svg: `<svg viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1200" rx="40" fill="url(#bgNavy)" />
      <!-- Radial Aura in Teal #12B5A6 -->
      <circle cx="600" cy="600" r="420" fill="${TEAL}" opacity="0.08" />
      <!-- Scanning Grid Stage -->
      <rect x="250" y="250" width="700" height="700" rx="24" fill="${NAVY_900}" stroke="${NAVY_800}" stroke-width="2" />
      
      <!-- Modular Token Blocks -->
      <rect x="320" y="340" width="260" height="56" rx="8" fill="${NAVY_800}" stroke="${TEAL}" stroke-width="1.5" />
      <rect x="620" y="340" width="260" height="56" rx="8" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" opacity="0.6" />
      
      <rect x="320" y="430" width="560" height="72" rx="8" fill="${NAVY_800}" stroke="${TEAL}" stroke-width="2" />
      <!-- Bounding Box Corner Brackets -->
      <path d="M312 422 H332 M312 422 V442" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" />
      <path d="M888 422 H868 M888 422 V442" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" />
      <path d="M312 510 H332 M312 510 V490" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" />
      <path d="M888 510 H868 M888 510 V490" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" />
      
      <!-- Additional Row -->
      <rect x="320" y="534" width="360" height="56" rx="8" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" opacity="0.6" />
      <rect x="710" y="534" width="170" height="56" rx="8" fill="${NAVY_800}" stroke="${TEAL}" stroke-width="1.5" />
      
      <rect x="320" y="622" width="560" height="56" rx="8" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" opacity="0.6" />
      <rect x="320" y="710" width="420" height="56" rx="8" fill="${NAVY_800}" stroke="${TEAL}" stroke-width="1.5" />

      <!-- Horizontal Scan Beam with Soft Glow -->
      <line x1="200" y1="570" x2="1000" y2="570" stroke="${TEAL}" stroke-width="3" />
      <rect x="200" y="550" width="800" height="40" fill="${TEAL}" opacity="0.12" filter="url(#subtleShadow)" />
      <!-- Scan Head Node -->
      <circle cx="600" cy="570" r="12" fill="${TEAL}" />
      <circle cx="600" cy="570" r="5" fill="${WHITE}" />
    </svg>`
  },

  {
    name: 'pillar-career',
    width: 1200,
    height: 1200,
    svg: `<svg viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1200" rx="40" fill="url(#bgNavy)" />
      <!-- Concentric Polygonal Radar Rings in Violet #7C5CFF -->
      <circle cx="600" cy="600" r="420" stroke="${NAVY_800}" stroke-width="1.5" />
      <circle cx="600" cy="600" r="300" stroke="${NAVY_800}" stroke-width="1.5" />
      <circle cx="600" cy="600" r="180" stroke="${NAVY_800}" stroke-width="1.5" />
      <circle cx="600" cy="600" r="60" stroke="${NAVY_800}" stroke-width="1.5" />
      
      <!-- 6 Axes -->
      <line x1="600" y1="180" x2="600" y2="1020" stroke="${NAVY_800}" stroke-width="2" />
      <line x1="236" y1="390" x2="964" y2="810" stroke="${NAVY_800}" stroke-width="2" />
      <line x1="236" y1="810" x2="964" y2="390" stroke="${NAVY_800}" stroke-width="2" />
      
      <!-- Competency Polygon Fill -->
      <polygon points="600,260 880,440 840,780 600,900 360,740 320,440" fill="${VIOLET}" fill-opacity="0.25" stroke="${VIOLET}" stroke-width="3" />
      
      <!-- Active Nodes -->
      <circle cx="600" cy="260" r="10" fill="${VIOLET}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="880" cy="440" r="10" fill="${VIOLET}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="840" cy="780" r="10" fill="${VIOLET}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="600" cy="900" r="10" fill="${VIOLET}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="360" cy="740" r="10" fill="${VIOLET}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="320" cy="440" r="10" fill="${VIOLET}" stroke="${WHITE}" stroke-width="2" />
      
      <!-- Center Anchor -->
      <circle cx="600" cy="600" r="16" fill="${NAVY_900}" stroke="${AMBER}" stroke-width="3" />
      <circle cx="600" cy="600" r="6" fill="${AMBER}" />
    </svg>`
  },

  {
    name: 'pillar-skillgap',
    width: 1200,
    height: 1200,
    svg: `<svg viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1200" rx="40" fill="url(#bgNavy)" />
      <!-- Stepped Milestone Bridge -->
      <rect x="220" y="740" width="160" height="240" rx="16" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" />
      <rect x="420" y="600" width="160" height="380" rx="16" fill="${NAVY_800}" stroke="${AZURE_500}" stroke-width="2" />
      <rect x="620" y="460" width="160" height="520" rx="16" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" />
      <rect x="820" y="300" width="160" height="680" rx="16" fill="${NAVY_700}" stroke="${TEAL}" stroke-width="3" filter="url(#navyShadow)" />

      <!-- Step Elevation Indicators -->
      <line x1="300" y1="740" x2="500" y2="600" stroke="${AZURE_500}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6" />
      <line x1="500" y1="600" x2="700" y2="460" stroke="${AZURE_500}" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6" />
      <line x1="700" y1="460" x2="900" y2="300" stroke="${TEAL}" stroke-width="4" stroke-linecap="round" />

      <!-- Nodes -->
      <circle cx="300" cy="740" r="10" fill="${NAVY_800}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="500" cy="600" r="12" fill="${AZURE_500}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="700" cy="460" r="12" fill="${AZURE_500}" stroke="${WHITE}" stroke-width="2" />
      <circle cx="900" cy="300" r="16" fill="${TEAL}" stroke="${AMBER}" stroke-width="3" />
    </svg>`
  },

  {
    name: 'pillar-interview',
    width: 1200,
    height: 1200,
    svg: `<svg viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1200" rx="40" fill="url(#bgNavy)" />
      <!-- Soundwave Frequency Spectrum in Orange #FF8A3D -->
      <g fill="${ORANGE}">
        <rect x="250" y="560" width="16" height="80" rx="8" opacity="0.4" />
        <rect x="290" y="510" width="16" height="180" rx="8" opacity="0.6" />
        <rect x="330" y="440" width="16" height="320" rx="8" opacity="0.8" />
        <rect x="370" y="380" width="16" height="440" rx="8" />
        <rect x="410" y="460" width="16" height="280" rx="8" opacity="0.85" />
        <rect x="450" y="520" width="16" height="160" rx="8" opacity="0.6" />
        <rect x="490" y="470" width="16" height="260" rx="8" opacity="0.75" />
        <rect x="530" y="390" width="16" height="420" rx="8" />
        <rect x="570" y="430" width="16" height="340" rx="8" opacity="0.9" />
        <rect x="610" y="500" width="16" height="200" rx="8" opacity="0.7" />
        <rect x="650" y="450" width="16" height="300" rx="8" opacity="0.85" />
        <rect x="690" y="400" width="16" height="400" rx="8" />
        <rect x="730" y="480" width="16" height="240" rx="8" opacity="0.75" />
        <rect x="770" y="530" width="16" height="140" rx="8" opacity="0.5" />
        <rect x="810" y="570" width="16" height="60" rx="8" opacity="0.3" />
      </g>
      <!-- Question Prompt Card Frame -->
      <rect x="350" y="780" width="500" height="140" rx="18" fill="${WHITE}" filter="url(#navyShadow)" />
      <circle cx="395" cy="850" r="16" fill="${ORANGE}" />
      <rect x="430" y="830" width="260" height="14" rx="3" fill="${NAVY_900}" />
      <rect x="430" y="855" width="380" height="10" rx="2" fill="#51607A" />
      <rect x="430" y="875" width="320" height="10" rx="2" fill="#51607A" />
    </svg>`
  },

  {
    name: 'pillar-jobs',
    width: 1200,
    height: 1200,
    svg: `<svg viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1200" rx="40" fill="url(#bgNavy)" />
      <!-- Converging Match Constellation in Emerald #1FAE6B -->
      <circle cx="600" cy="600" r="360" stroke="${NAVY_800}" stroke-width="2" stroke-dasharray="10 10" />
      
      <!-- Requisition Nodes -->
      <g stroke="${EMERALD}" stroke-width="2" opacity="0.7">
        <line x1="600" y1="600" x2="350" y2="350" />
        <line x1="600" y1="600" x2="850" y2="380" />
        <line x1="600" y1="600" x2="820" y2="780" />
        <line x1="600" y1="600" x2="380" y2="820" />
      </g>
      
      <circle cx="350" cy="350" r="32" fill="${NAVY_800}" stroke="${EMERALD}" stroke-width="2" />
      <circle cx="850" cy="380" r="32" fill="${NAVY_800}" stroke="${EMERALD}" stroke-width="2" />
      <circle cx="820" cy="780" r="32" fill="${NAVY_800}" stroke="${EMERALD}" stroke-width="2" />
      <circle cx="380" cy="820" r="32" fill="${NAVY_800}" stroke="${EMERALD}" stroke-width="2" />
      
      <!-- Central Converged Match Node -->
      <circle cx="600" cy="600" r="70" fill="${EMERALD}" filter="url(#navyShadow)" />
      <circle cx="600" cy="600" r="28" fill="${WHITE}" />
      <circle cx="600" cy="600" r="10" fill="${NAVY_900}" />
    </svg>`
  },

  // ── 2. "HOW HIREVIX THINKS" 4 SPOT SET (800x800) ──
  {
    name: 'how-it-thinks-1-extract',
    width: 800,
    height: 800,
    svg: `<svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <!-- Modular Isometric Cube Breakdown -->
      <rect x="280" y="220" width="240" height="340" rx="16" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="320" y="270" width="160" height="14" rx="3" fill="${NAVY_900}" />
      <rect x="320" y="300" width="120" height="8" rx="2" fill="${AZURE_500}" />
      <rect x="320" y="330" width="160" height="6" rx="2" fill="${BORDER}" />
      <rect x="320" y="345" width="140" height="6" rx="2" fill="${BORDER}" />

      <!-- Extracted Data Nodes -->
      <rect x="520" y="340" width="70" height="70" rx="14" fill="${AZURE_500}" filter="url(#subtleShadow)" />
      <rect x="500" y="440" width="60" height="60" rx="12" fill="${TEAL}" filter="url(#subtleShadow)" />
      <rect x="220" y="400" width="56" height="56" rx="12" fill="${AMBER}" filter="url(#subtleShadow)" />

      <!-- Connector Beams -->
      <line x1="480" y1="375" x2="520" y2="375" stroke="${AZURE_500}" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="480" y1="470" x2="500" y2="470" stroke="${TEAL}" stroke-width="2" stroke-dasharray="4 4" />
      <line x1="280" y1="428" x2="276" y2="428" stroke="${AMBER}" stroke-width="2" stroke-dasharray="4 4" />
    </svg>`
  },

  {
    name: 'how-it-thinks-2-verify',
    width: 800,
    height: 800,
    svg: `<svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <!-- Verification Matrix Grid -->
      <circle cx="400" cy="400" r="260" fill="${NAVY_900}" filter="url(#navyShadow)" />
      <circle cx="400" cy="400" r="200" stroke="${NAVY_700}" stroke-width="2" />
      <!-- STAR Quad Rings -->
      <circle cx="400" cy="260" r="32" fill="${AZURE_500}" />
      <circle cx="540" cy="400" r="32" fill="${TEAL}" />
      <circle cx="400" cy="540" r="32" fill="${VIOLET}" />
      <circle cx="260" cy="400" r="32" fill="${EMERALD}" />
      
      <!-- Central Check Anchor -->
      <circle cx="400" cy="400" r="54" fill="${WHITE}" />
      <path d="M380 400 L395 415 L425 385" stroke="${NAVY_900}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>`
  },

  {
    name: 'how-it-thinks-3-score',
    width: 800,
    height: 800,
    svg: `<svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <!-- 28-Point Gauge Ring -->
      <circle cx="400" cy="400" r="240" fill="${WHITE}" filter="url(#navyShadow)" />
      <circle cx="400" cy="400" r="180" stroke="${BORDER}" stroke-width="20" stroke-linecap="round" />
      <circle cx="400" cy="400" r="180" stroke="${AMBER}" stroke-width="20" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="240" />
      
      <!-- Inner Gauge Hub -->
      <circle cx="400" cy="400" r="120" fill="${NAVY_900}" />
      <circle cx="400" cy="400" r="14" fill="${AMBER}" />
      <line x1="400" y1="400" x2="480" y2="300" stroke="${AMBER}" stroke-width="4" stroke-linecap="round" />
    </svg>`
  },

  {
    name: 'how-it-thinks-4-advise',
    width: 800,
    height: 800,
    svg: `<svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <!-- Next Best Action Compass -->
      <circle cx="400" cy="400" r="260" fill="${NAVY_900}" filter="url(#navyShadow)" />
      <circle cx="400" cy="400" r="220" stroke="${NAVY_800}" stroke-width="3" stroke-dasharray="8 8" />
      
      <!-- Forward Trajectory Arrow -->
      <path d="M400 220 L450 380 L400 350 L350 380 Z" fill="${AZURE_500}" />
      <path d="M400 580 L450 420 L400 450 L350 420 Z" fill="${NAVY_700}" />
      <circle cx="400" cy="400" r="24" fill="${AMBER}" stroke="${WHITE}" stroke-width="3" />
    </svg>`
  },

  // ── 3. INTERACTIVE SCENES (1600x1000) ──
  {
    name: 'scene-next-best-action',
    width: 1600,
    height: 1000,
    svg: `<svg viewBox="0 0 1600 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1600" height="1000" rx="32" fill="${WHITE}" stroke="${BORDER}" stroke-width="2" />
      
      <!-- Prioritized P0 Action Milestone Card -->
      <rect x="200" y="180" width="1200" height="640" rx="24" fill="${NAVY_900}" filter="url(#navyShadow)" />
      
      <rect x="280" y="260" width="140" height="32" rx="8" fill="${AMBER}" />
      <rect x="280" y="320" width="600" height="36" rx="6" fill="${WHITE}" />
      <rect x="280" y="380" width="750" height="18" rx="4" fill="${TINT}" opacity="0.8" />
      <rect x="280" y="410" width="680" height="18" rx="4" fill="${TINT}" opacity="0.8" />

      <!-- Stepped Forward Action Trigger -->
      <rect x="280" y="520" width="280" height="64" rx="14" fill="${AZURE_500}" filter="url(#subtleShadow)" />
      <circle cx="320" cy="552" r="10" fill="${WHITE}" />
      <rect x="350" y="546" width="160" height="12" rx="3" fill="${WHITE}" />

      <!-- Side Graphic: Vector Compass in Navy 800 -->
      <circle cx="1150" cy="500" r="200" stroke="${NAVY_700}" stroke-width="3" />
      <circle cx="1150" cy="500" r="140" stroke="${AZURE_500}" stroke-width="2" stroke-dasharray="6 6" />
      <circle cx="1150" cy="500" r="28" fill="${AMBER}" />
    </svg>`
  },

  {
    name: 'scene-interview-arena',
    width: 1600,
    height: 1000,
    svg: `<svg viewBox="0 0 1600 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1600" height="1000" rx="32" fill="${NAVY_900}" />
      <!-- Waveform Audio Analyzer Grid -->
      <g fill="${ORANGE}">
        <rect x="300" y="440" width="20" height="120" rx="10" />
        <rect x="340" y="380" width="20" height="240" rx="10" />
        <rect x="380" y="320" width="20" height="360" rx="10" />
        <rect x="420" y="260" width="20" height="480" rx="10" />
        <rect x="460" y="340" width="20" height="320" rx="10" />
        <rect x="500" y="400" width="20" height="200" rx="10" />
        <rect x="540" y="350" width="20" height="300" rx="10" />
        <rect x="580" y="280" width="20" height="440" rx="10" />
      </g>
      
      <!-- Question Rubric Cards -->
      <rect x="760" y="240" width="640" height="240" rx="20" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="800" y="280" width="160" height="18" rx="4" fill="${NAVY_900}" />
      <rect x="800" y="320" width="500" height="14" rx="3" fill="#51607A" />
      <rect x="800" y="350" width="440" height="14" rx="3" fill="#51607A" />
      <rect x="800" y="400" width="180" height="36" rx="8" fill="${ORANGE}" opacity="0.2" />

      <rect x="760" y="520" width="640" height="240" rx="20" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" />
      <rect x="800" y="560" width="200" height="18" rx="4" fill="${WHITE}" />
      <rect x="800" y="600" width="460" height="14" rx="3" fill="${TINT}" />
    </svg>`
  },

  // ── 4. UNIVERSITIES BAND (1600x900) ──
  {
    name: 'scene-universities-cohort',
    width: 1600,
    height: 900,
    svg: `<svg viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1600" height="900" rx="32" fill="${WHITE}" stroke="${BORDER}" stroke-width="2" />
      <!-- Minimalist Campus Architecture Lines -->
      <path d="M200 700 L400 450 L600 700 Z" fill="${NAVY_900}" opacity="0.9" />
      <path d="M600 700 L750 520 L900 700 Z" fill="${NAVY_800}" opacity="0.75" />
      <rect x="940" y="360" width="460" height="340" rx="20" fill="${WHITE}" filter="url(#navyShadow)" stroke="${BORDER}" stroke-width="2" />
      
      <!-- Cohort Readiness Chart Bars in Azure & Emerald -->
      <rect x="990" y="560" width="40" height="100" rx="8" fill="${AZURE_500}" />
      <rect x="1050" y="500" width="40" height="160" rx="8" fill="${AZURE_500}" />
      <rect x="1110" y="440" width="40" height="220" rx="8" fill="${AZURE_500}" />
      <rect x="1170" y="420" width="40" height="240" rx="8" fill="${EMERALD}" />
      <rect x="1230" y="380" width="40" height="280" rx="8" fill="${EMERALD}" />
      <circle cx="1250" cy="380" r="10" fill="${AMBER}" />
    </svg>`
  },

  // ── 5. TEMPLATE CATEGORY COVERS (1000x700) ──
  {
    name: 'cover-resume',
    width: 1000,
    height: 700,
    svg: `<svg viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1000" height="700" rx="24" fill="${NAVY_900}" />
      <rect x="300" y="80" width="400" height="540" rx="14" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="340" y="130" width="160" height="16" rx="3" fill="${NAVY_900}" />
      <rect x="340" y="160" width="100" height="8" rx="2" fill="${AZURE_500}" />
      <line x1="340" y1="185" x2="660" y2="185" stroke="${BORDER}" stroke-width="1.5" />
      <rect x="340" y="210" width="320" height="60" rx="6" fill="#F4F7FB" />
      <rect x="340" y="290" width="320" height="160" rx="6" fill="#F4F7FB" />
      <circle cx="640" cy="145" r="14" fill="${AZURE_500}" />
    </svg>`
  },

  {
    name: 'cover-cv',
    width: 1000,
    height: 700,
    svg: `<svg viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1000" height="700" rx="24" fill="${NAVY_950}" />
      <!-- Multi-page Spread -->
      <rect x="200" y="100" width="360" height="500" rx="14" fill="${WHITE}" filter="url(#navyShadow)" opacity="0.9" />
      <rect x="440" y="100" width="360" height="500" rx="14" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="480" y="150" width="140" height="16" rx="3" fill="${NAVY_900}" />
      <rect x="480" y="180" width="80" height="8" rx="2" fill="${VIOLET}" />
      <line x1="480" y1="205" x2="760" y2="205" stroke="${BORDER}" stroke-width="1.5" />
      <rect x="480" y="230" width="280" height="240" rx="6" fill="#F4F7FB" />
    </svg>`
  },

  {
    name: 'cover-cover-letter',
    width: 1000,
    height: 700,
    svg: `<svg viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1000" height="700" rx="24" fill="${NAVY_900}" />
      <rect x="280" y="80" width="440" height="540" rx="14" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="330" y="140" width="140" height="20" rx="4" fill="${NAVY_900}" />
      <rect x="330" y="200" width="340" height="10" rx="2" fill="#51607A" />
      <rect x="330" y="225" width="320" height="10" rx="2" fill="#51607A" />
      <rect x="330" y="250" width="300" height="10" rx="2" fill="#51607A" />
      <rect x="330" y="300" width="340" height="120" rx="8" fill="${TINT}" />
    </svg>`
  },

  {
    name: 'cover-job-applications',
    width: 1000,
    height: 700,
    svg: `<svg viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1000" height="700" rx="24" fill="${NAVY_900}" />
      <!-- Pipeline Kanban Preview -->
      <rect x="180" y="140" width="180" height="420" rx="12" fill="${NAVY_800}" />
      <rect x="410" y="140" width="180" height="420" rx="12" fill="${NAVY_800}" stroke="${AZURE_500}" stroke-width="2" />
      <rect x="640" y="140" width="180" height="420" rx="12" fill="${NAVY_800}" />
      <!-- Cards -->
      <rect x="425" y="170" width="150" height="80" rx="8" fill="${WHITE}" />
      <rect x="425" y="270" width="150" height="80" rx="8" fill="${WHITE}" />
    </svg>`
  },

  {
    name: 'cover-branding',
    width: 1000,
    height: 700,
    svg: `<svg viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1000" height="700" rx="24" fill="${NAVY_900}" />
      <!-- Portfolio Grid & Personal Brand Identity -->
      <rect x="200" y="160" width="280" height="380" rx="16" fill="${WHITE}" filter="url(#navyShadow)" />
      <circle cx="340" cy="250" r="44" fill="${TINT}" stroke="${AZURE_500}" stroke-width="3" />
      <rect x="250" y="320" width="180" height="14" rx="3" fill="${NAVY_900}" />
      <rect x="270" y="348" width="140" height="10" rx="2" fill="#51607A" />
      <rect x="520" y="160" width="280" height="180" rx="16" fill="${NAVY_800}" />
      <rect x="520" y="360" width="280" height="180" rx="16" fill="${NAVY_800}" stroke="${BORDER}" stroke-width="1.5" />
    </svg>`
  },

  {
    name: 'cover-summary',
    width: 1000,
    height: 700,
    svg: `<svg viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1000" height="700" rx="24" fill="${NAVY_900}" />
      <!-- Executive Summary Document -->
      <rect x="260" y="120" width="480" height="460" rx="16" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="310" y="170" width="220" height="16" rx="3" fill="${NAVY_900}" />
      <rect x="310" y="200" width="140" height="10" rx="2" fill="${AZURE_500}" />
      <line x1="310" y1="230" x2="690" y2="230" stroke="${BORDER}" stroke-width="2" />
      <rect x="310" y="260" width="380" height="10" rx="2" fill="${TINT}" />
      <rect x="310" y="285" width="360" height="10" rx="2" fill="${TINT}" />
      <rect x="310" y="310" width="320" height="10" rx="2" fill="${TINT}" />
      <circle cx="650" cy="190" r="14" fill="${AMBER}" />
    </svg>`
  },

  // ── 6. EMPTY STATES (600x600) ──
  {
    name: 'empty-resumes',
    width: 600,
    height: 600,
    svg: `<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect x="180" y="120" width="240" height="340" rx="16" fill="${WHITE}" stroke="${BORDER}" stroke-width="2" filter="url(#subtleShadow)" />
      <circle cx="300" cy="240" r="32" fill="${TINT}" />
      <path d="M300 220 V260 M280 240 H320" stroke="${AZURE_500}" stroke-width="3" stroke-linecap="round" />
      <rect x="230" y="300" width="140" height="12" rx="3" fill="${BORDER}" />
      <rect x="250" y="325" width="100" height="8" rx="2" fill="${BORDER}" />
    </svg>`
  },

  {
    name: 'empty-jobs',
    width: 600,
    height: 600,
    svg: `<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <circle cx="300" cy="300" r="180" stroke="${BORDER}" stroke-width="2" stroke-dasharray="8 8" />
      <circle cx="300" cy="300" r="120" stroke="${BORDER}" stroke-width="1.5" />
      <circle cx="300" cy="300" r="48" fill="${TINT}" />
      <circle cx="300" cy="300" r="14" fill="${AZURE_500}" />
      <line x1="300" y1="300" x2="380" y2="220" stroke="${AZURE_500}" stroke-width="3" stroke-linecap="round" />
    </svg>`
  },

  {
    name: 'empty-interviews',
    width: 600,
    height: 600,
    svg: `<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <circle cx="300" cy="300" r="160" fill="${TINT}" />
      <rect x="270" y="210" width="60" height="110" rx="30" fill="${NAVY_900}" />
      <path d="M240 280 C240 340 360 340 360 280" stroke="${NAVY_900}" stroke-width="6" stroke-linecap="round" fill="none" />
      <line x1="300" y1="340" x2="300" y2="390" stroke="${NAVY_900}" stroke-width="6" stroke-linecap="round" />
      <line x1="260" y1="390" x2="340" y2="390" stroke="${NAVY_900}" stroke-width="6" stroke-linecap="round" />
    </svg>`
  },

  {
    name: 'empty-notifications',
    width: 600,
    height: 600,
    svg: `<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect x="180" y="180" width="240" height="240" rx="24" fill="${WHITE}" stroke="${BORDER}" stroke-width="2" filter="url(#subtleShadow)" />
      <path d="M260 270 C260 230 340 230 340 270 C340 310 360 330 360 330 H240 C240 330 260 310 260 270 Z" fill="${TINT}" stroke="${AZURE_500}" stroke-width="3" />
      <circle cx="300" cy="360" r="10" fill="${AZURE_500}" />
    </svg>`
  },

  {
    name: 'empty-results',
    width: 600,
    height: 600,
    svg: `<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <!-- Magnifier with empty center -->
      <circle cx="280" cy="280" r="100" stroke="${NAVY_900}" stroke-width="12" fill="${WHITE}" />
      <line x1="350" y1="350" x2="450" y2="450" stroke="${NAVY_900}" stroke-width="18" stroke-linecap="round" />
      <line x1="240" y1="280" x2="320" y2="280" stroke="${AZURE_500}" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 6" />
    </svg>`
  },

  {
    name: 'empty-applications',
    width: 600,
    height: 600,
    svg: `<svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <!-- Empty folder tray -->
      <path d="M180 240 L260 240 L290 270 L420 270 C430 270 440 280 440 290 L440 420 C440 430 430 440 420 440 L180 440 C170 440 160 430 160 420 L160 260 C160 250 170 240 180 240 Z" fill="${TINT}" stroke="${BORDER}" stroke-width="2" />
      <line x1="220" y1="340" x2="380" y2="340" stroke="${AZURE_500}" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 8" />
      <circle cx="300" cy="380" r="8" fill="${AZURE_500}" />
    </svg>`
  },

  // ── 7. SYSTEM & ERROR PAGES (800x600) ──
  {
    name: 'system-404',
    width: 800,
    height: 600,
    svg: `<svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <circle cx="400" cy="300" r="180" fill="${TINT}" />
      <circle cx="400" cy="300" r="140" stroke="${NAVY_900}" stroke-width="3" />
      <path d="M400 190 L430 280 L400 260 L370 280 Z" fill="${AZURE_500}" />
      <path d="M400 410 L430 320 L400 340 L370 320 Z" fill="${NAVY_700}" />
      <circle cx="400" cy="300" r="12" fill="${AMBER}" stroke="${WHITE}" stroke-width="2" />
    </svg>`
  },

  {
    name: 'system-500',
    width: 800,
    height: 600,
    svg: `<svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <circle cx="350" cy="300" r="100" stroke="${NAVY_900}" stroke-width="16" stroke-dasharray="30 15" />
      <circle cx="350" cy="300" r="40" fill="${NAVY_900}" />
      <circle cx="480" cy="360" r="70" stroke="${AZURE_500}" stroke-width="12" stroke-dasharray="24 12" />
      <circle cx="480" cy="360" r="28" fill="${AZURE_500}" />
    </svg>`
  },

  {
    name: 'system-offline',
    width: 800,
    height: 600,
    svg: `<svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <path d="M260 240 C340 180 460 180 540 240" stroke="${BORDER}" stroke-width="8" stroke-linecap="round" fill="none" />
      <path d="M300 290 C360 240 440 240 500 290" stroke="${BORDER}" stroke-width="8" stroke-linecap="round" fill="none" />
      <path d="M340 340 C370 310 430 310 460 340" stroke="${AZURE_500}" stroke-width="8" stroke-linecap="round" fill="none" />
      <circle cx="400" cy="400" r="18" fill="${NAVY_900}" />
    </svg>`
  },

  {
    name: 'system-maintenance',
    width: 800,
    height: 600,
    svg: `<svg viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect x="260" y="160" width="280" height="280" rx="20" stroke="${NAVY_900}" stroke-width="3" stroke-dasharray="10 10" fill="none" />
      <rect x="310" y="210" width="180" height="180" rx="14" fill="${NAVY_900}" />
      <circle cx="400" cy="300" r="32" fill="${AMBER}" />
    </svg>`
  },

  // ── 8. AUTH SPLIT ART & SOCIAL OG (1200x630) ──
  {
    name: 'auth-split-login',
    width: 1200,
    height: 1600,
    svg: `<svg viewBox="0 0 1200 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1600" fill="url(#bgNavy)" />
      <!-- Monolith Layers -->
      <rect x="300" y="300" width="600" height="1000" rx="32" fill="${NAVY_800}" filter="url(#navyShadow)" />
      <rect x="360" y="380" width="480" height="840" rx="24" fill="${NAVY_700}" />
      <rect x="420" y="460" width="360" height="680" rx="18" fill="${WHITE}" filter="url(#navyShadow)" />
      <!-- Signal Nodes -->
      <circle cx="600" cy="560" r="36" fill="${AZURE_500}" />
      <rect x="520" y="640" width="160" height="18" rx="4" fill="${NAVY_900}" />
      <rect x="490" y="680" width="220" height="12" rx="3" fill="#51607A" />
    </svg>`
  },

  {
    name: 'auth-split-signup',
    width: 1200,
    height: 1600,
    svg: `<svg viewBox="0 0 1200 1600" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="1600" fill="url(#bgNavy)" />
      <!-- Ascending Staircase -->
      <rect x="250" y="1000" width="180" height="400" rx="16" fill="${NAVY_800}" />
      <rect x="430" y="800" width="180" height="600" rx="16" fill="${NAVY_800}" />
      <rect x="610" y="600" width="180" height="800" rx="16" fill="${NAVY_700}" />
      <rect x="790" y="400" width="180" height="1000" rx="16" fill="${AZURE_500}" filter="url(#navyShadow)" />
      <circle cx="880" cy="340" r="28" fill="${AMBER}" />
    </svg>`
  },

  {
    name: 'og-social',
    width: 1200,
    height: 630,
    svg: `<svg viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${filterDef}
      <rect width="1200" height="630" fill="url(#bgNavy)" />
      <!-- Background Hairline Grid -->
      <g stroke="${NAVY_800}" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.4">
        <line x1="300" y1="0" x2="300" y2="630" />
        <line x1="600" y1="0" x2="600" y2="630" />
        <line x1="900" y1="0" x2="900" y2="630" />
        <line x1="0" y1="315" x2="1200" y2="315" />
      </g>
      <!-- Layered Abstract Sheets -->
      <rect x="750" y="100" width="340" height="440" rx="20" fill="${NAVY_800}" filter="url(#navyShadow)" />
      <rect x="720" y="130" width="340" height="440" rx="20" fill="${WHITE}" filter="url(#navyShadow)" />
      <rect x="760" y="180" width="140" height="16" rx="3" fill="${NAVY_900}" />
      <rect x="760" y="210" width="80" height="8" rx="2" fill="${AZURE_500}" />
      <circle cx="980" cy="190" r="18" fill="${AMBER}" />
    </svg>`
  }
];

// Write all SVGs
for (const item of illustrations) {
  const filePath = path.join(OUT_DIR, `${item.name}.svg`);
  fs.writeFileSync(filePath, item.svg.trim());
  console.log(`Saved ${item.name}.svg (${item.width}x${item.height})`);
}

// Convert SVGs to WebP using sharp if available
try {
  const sharp = (await import('sharp')).default;
  for (const item of illustrations) {
    const svgPath = path.join(OUT_DIR, `${item.name}.svg`);
    const webpPath = path.join(OUT_DIR, `${item.name}.webp`);
    await sharp(svgPath)
      .resize(item.width, item.height)
      .webp({ quality: 90 })
      .toFile(webpPath);
    const stat = fs.statSync(webpPath);
    console.log(`Converted ${item.name}.webp (${Math.round(stat.size / 1024)} KB)`);
  }
  // Also convert hero-backdrop.jpg to hero-backdrop.webp if exists
  const heroJpg = path.join(OUT_DIR, 'hero-backdrop.jpg');
  if (fs.existsSync(heroJpg)) {
    const heroWebp = path.join(OUT_DIR, 'hero-backdrop.webp');
    await sharp(heroJpg).resize(2400, 1200, { fit: 'cover' }).webp({ quality: 85 }).toFile(heroWebp);
    const stat = fs.statSync(heroWebp);
    console.log(`Converted hero-backdrop.webp (${Math.round(stat.size / 1024)} KB)`);
  }
} catch (e) {
  console.log('Sharp not yet ready for webp conversion; SVGs generated successfully.');
}

