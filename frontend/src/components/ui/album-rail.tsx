'use client';

import React, {
  forwardRef,
  useRef,
  useState,
  useEffect,
  useImperativeHandle,
  useSyncExternalStore,
} from 'react';
import * as THREE from 'three';

export interface AlbumRailItem {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
}

export interface AlbumRailProps {
  items?: AlbumRailItem[];
  startIndex?: number;
  aspect?: number;
  size?: number;
  spread?: number;
  stack?: number;
  fan?: number;
  turn?: number;
  depth?: number;
  visible?: number;
  radius?: number;
  dim?: number;
  shadow?: number;
  vinyl?: boolean;
  vinylColor?: string;
  accentColor?: string;
  rpm?: number;
  autoplay?: boolean;
  interval?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  draggable?: boolean;
  wheel?: boolean;
  captions?: boolean;
  controls?: boolean;
  backgroundColor?: string;
  paused?: boolean;
  dpr?: number;
  ariaLabel?: string;
  onIndexChange?: (index: number) => void;
  onSelect?: (item: AlbumRailItem, index: number) => void;
  onPlayChange?: (index: number, playing: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
}

export interface AlbumRailHandle {
  next: () => void;
  previous: () => void;
  goTo: (index: number) => void;
  play: () => void;
  stop: () => void;
}

const TAU = 2 * Math.PI;

const DEFAULT_ITEMS: AlbumRailItem[] = [
  {
    src: '/demo-media/abstract-amber-loop.webp',
    alt: 'Amber loop cover: tilted golden-amber loop on a grainy raspberry-purple field',
    title: 'Amber loop',
    subtitle: 'Quiet Coast',
  },
  {
    src: '/demo-media/abstract-pink-eclipse.webp',
    alt: 'Pink eclipse cover: coral-pink disc crossing a violet diagonal plane on a grainy purple field',
    title: 'Pink eclipse',
    subtitle: 'Iona Vale',
  },
  {
    src: '/demo-media/abstract-rose-balance.webp',
    alt: 'Rose balance cover: tilted raspberry rounded rectangle and tangerine disc on a rose-pink field',
    title: 'Rose balance',
    subtitle: 'Low Meridian',
  },
  {
    src: '/demo-media/abstract-coral-fold.webp',
    alt: 'Coral fold cover: broad vermilion and orange folded plane over deep plum with fine grain',
    title: 'Coral fold',
    subtitle: 'Static Gardens',
  },
  {
    src: '/demo-media/abstract-fuchsia-wave.webp',
    alt: 'Fuchsia wave cover: broad fuchsia S-shaped band with a coral gradient across deep plum',
    title: 'Fuchsia wave',
    subtitle: 'Mira Sol',
  },
  {
    src: '/demo-media/abstract-violet-steps.webp',
    alt: 'Violet steps cover: three interlocking violet and pink stepped planes with an amber edge',
    title: 'Violet steps',
    subtitle: 'The Slow Hours',
  },
  {
    src: '/demo-media/abstract-plum-ribbon.webp',
    alt: 'Plum ribbon cover: intersecting pink and plum diagonal ribbons on a coral-magenta field',
    title: 'Plum ribbon',
    subtitle: 'Hollow North',
  },
  {
    src: '/demo-media/abstract-orchid-orbit.webp',
    alt: 'Orchid orbit cover: fuchsia ring and peach crescent on a grainy orchid-purple field',
    title: 'Orchid orbit',
    subtitle: 'June Atlas',
  },
];

const clamp = (val: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, val));

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const subscribePrefersReducedMotion = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

const getPrefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const parseHex = (hex: string): [number, number, number] | null => {
  const clean = hex.trim().replace('#', '');
  if (!/^[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(clean)) return null;
  const full = clean.length === 3 ? clean.replace(/./g, (c) => c + c) : clean;
  return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
};

const srgbToLinear = (c: number): number =>
  c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

const linearSrgbToOklab = (r: number, g: number, b: number): [number, number, number] => {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const oklabToLinearSrgb = (L: number, a: number, b: number): [number, number, number] => {
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

const DEFAULT_TONE = linearSrgbToOklab(139 / 255, 92 / 255, 246 / 255);

const spring = (
  pos: number,
  vel: number,
  target: number,
  dt: number,
  speed: number,
  damping: number
): [number, number] => {
  const omega = TAU / Math.max(speed, 0.02);
  const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
  const subDt = dt / steps;
  let v = vel;
  let p = pos;
  for (let i = 0; i < steps; i++) {
    v += (omega * omega * (target - p) - 2 * damping * omega * v) * subDt;
    p += v * subDt;
  }
  return [p, v];
};

const SR_ONLY: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

const CANVAS_CONTAINER_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  touchAction: 'pan-y',
  userSelect: 'none',
  WebkitUserSelect: 'none',
  WebkitTouchCallout: 'none',
};

const FADE_COLOR = 'color-mix(in oklch, currentColor 10%, transparent)';
const TONE_VAR = 'var(--album-rail-tone, #5F4A8B)';
const colorMixTone = (percent: number) =>
  `color-mix(in oklch, ${TONE_VAR} ${percent}%, transparent)`;

const CAPTION_CONTAINER_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  flexDirection: 'column',
  alignItems: 'center',
  gap: 4,
  padding: '0 16px',
  textAlign: 'center',
  pointerEvents: 'none',
  opacity: 0,
  willChange: 'transform, opacity',
};

const TITLE_STYLE: React.CSSProperties = {
  maxWidth: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.25,
  letterSpacing: '-0.012em',
};

const SUBTITLE_STYLE: React.CSSProperties = {
  maxWidth: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: 13,
  lineHeight: 1.4,
  opacity: 0.55,
};

const CONTROLS_CONTAINER_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  top: -100,
  height: 38,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
  padding: '0 16px',
  pointerEvents: 'none',
};

const RULER_TRACK_STYLE: React.CSSProperties = {
  position: 'relative',
  width: 'min(296px, calc(100% - 80px))',
  height: 38,
  flex: '0 1 auto',
};

const SLIDER_TOUCH_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  cursor: 'ew-resize',
  touchAction: 'none',
  pointerEvents: 'auto',
  WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)',
  maskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)',
};

const CENTER_BUTTON_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: '50%',
  top: 0,
  width: 38,
  height: 38,
  marginLeft: -19,
  display: 'grid',
  placeItems: 'center',
  padding: 0,
  border: 0,
  borderRadius: 999,
  color: TONE_VAR,
  cursor: 'pointer',
  pointerEvents: 'auto',
  transition: 'background-color 420ms ease, color 420ms ease',
};

const BUTTON_ICON_STYLE: React.CSSProperties = {
  gridArea: '1 / 1',
  transition: 'opacity 200ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
};

const CENTER_TICK_STYLE: React.CSSProperties = {
  position: 'absolute',
  left: '50%',
  top: 10,
  width: 2,
  height: 18,
  marginLeft: -1,
  borderRadius: 2,
  background: TONE_VAR,
  pointerEvents: 'none',
  transition: 'background-color 420ms ease',
};

const ARROW_BUTTON_STYLE: React.CSSProperties = {
  width: 28,
  height: 28,
  flex: '0 0 auto',
  display: 'grid',
  placeItems: 'center',
  padding: 0,
  border: 0,
  borderRadius: 999,
  background: 'transparent',
  color: 'inherit',
  opacity: 0.55,
  cursor: 'pointer',
  pointerEvents: 'auto',
  transition: 'opacity 160ms ease, background-color 160ms ease',
};

// Shaders
const CARD_VERT = `
uniform vec2 uSize;
varying vec2 vUv;

void main() {
  vUv = position.xy / uSize + 0.5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CARD_FRAG = `
precision highp float;

uniform sampler2D uImage;
uniform float uImageAspect;
uniform vec2 uSize;
uniform float uLoaded;
uniform float uDim;
uniform vec3 uBackground;
uniform vec3 uPlaceholder;
varying vec2 vUv;

void main() {
  float cardAspect = uSize.x / uSize.y;
  vec2 uv = vUv - 0.5;
  if (cardAspect > uImageAspect) {
    uv.y *= uImageAspect / cardAspect;
  } else {
    uv.x *= cardAspect / uImageAspect;
  }
  uv += 0.5;
  vec3 color = texture2D(uImage, uv).rgb;
  color = mix(uPlaceholder, color, clamp(uLoaded, 0.0, 1.0));
  color = mix(color, uBackground, clamp(uDim, 0.0, 1.0));
  gl_FragColor = vec4(color, 1.0);
}
`;

const SHADOW_VERT = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SHADOW_FRAG = `
precision highp float;

uniform vec2 uSize;
uniform vec2 uBox;
uniform float uRadius;
uniform float uBlur;
uniform float uStrength;
uniform float uRound;
varying vec2 vUv;

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * uSize;
  float d = uRound > 0.5 ? length(p) - uBox.x : roundBox(p, uBox, uRadius);
  float a = 1.0 - smoothstep(-uBlur, uBlur, d);
  a *= a;
  float alpha = a * uStrength;
  if (alpha < 0.002) discard;
  gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
}
`;

const VINYL_VERT = `
varying vec2 vPos;

void main() {
  vPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const VINYL_FRAG = `
precision highp float;

uniform sampler2D uImage;
uniform float uImageAspect;
uniform float uLoaded;
uniform float uSpin;
uniform vec3 uVinyl;
uniform vec3 uPlaceholder;
uniform vec3 uBackground;
uniform float uDim;
varying vec2 vPos;

float hash(float n) {
  return fract(sin(n * 12.9898) * 43758.5453);
}

void main() {
  float r = length(vPos);
  float px = max(fwidth(r), 1e-4);
  float theta = atan(vPos.y, vPos.x);
  float label = 0.33;

  vec3 color;
  if (r < label) {
    float c = cos(uSpin);
    float s = sin(uSpin);
    vec2 q = vec2(c * vPos.x + s * vPos.y, -s * vPos.x + c * vPos.y) / label;
    vec2 uv = q * 0.5;
    if (uImageAspect > 1.0) {
      uv.x /= uImageAspect;
    } else {
      uv.y *= uImageAspect;
    }
    uv += 0.5;
    vec3 art = texture2D(uImage, uv).rgb;
    art = mix(uPlaceholder, art, clamp(uLoaded, 0.0, 1.0));
    float edge = smoothstep(label - 0.018, label - 0.004, r);
    color = art * (1.0 - 0.32 * edge);
    float hole = 1.0 - smoothstep(0.026, 0.026 + px * 1.5, r);
    color = mix(color, uBackground, hole);
  } else {
    float lead = smoothstep(label, label + 0.05, r) * (1.0 - smoothstep(0.935, 0.95, r));
    float ring = (r - 0.4) * 6.0;
    float cell = floor(ring);
    float local = fract(ring);
    float separator = (1.0 - smoothstep(0.0, 0.035 + px * 6.0, local)) * step(0.4, r) * step(r, 0.935);
    float density = clamp(px * 140.0, 0.0, 1.0);
    float groove = mix(0.5 + 0.5 * sin(r * 880.0 + hash(cell) * 6.2831), 0.5, density);
    vec3 base = uVinyl * (0.92 + 0.12 * groove * lead);
    float light = 0.86;
    float facing = abs(cos(theta + uSpin * 0.0 - light));
    float sheen = pow(facing, 26.0) + 0.45 * pow(abs(cos(theta - light - 0.32)), 70.0);
    float sheenBand = smoothstep(label + 0.02, 0.46, r) * (1.0 - smoothstep(0.9, 0.95, r));
    vec3 highlight = vec3(1.0) * sheen * sheenBand * (0.13 + 0.08 * groove);
    float rim = smoothstep(0.955, 0.99, r) * (1.0 - smoothstep(0.99, 1.0, r));
    color = base + highlight + vec3(0.06) * separator * sheenBand + vec3(0.05) * rim;
  }
  float alpha = 1.0 - smoothstep(1.0 - px * 1.2, 1.0, r);
  color = mix(color, uBackground, clamp(uDim, 0.0, 1.0));
  gl_FragColor = vec4(color * alpha, alpha);
}
`;

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

interface DomElements {
  caption: HTMLDivElement;
  title: HTMLSpanElement;
  artist: HTMLSpanElement;
  deck: HTMLDivElement;
  ruler: HTMLDivElement;
}

interface Callbacks {
  onActive: (index: number) => void;
  onSelect: (index: number) => void;
  onPlay: (index: number, playing: boolean) => void;
}

interface ImageEntry {
  image: HTMLImageElement;
  texture: THREE.Texture;
  aspect: number;
  ready: boolean;
  uploaded: boolean;
  fade: number;
  tone: [number, number, number] | null;
}

interface Sample {
  p: number;
  t: number;
}

function setupAlbumRail(
  container: HTMLDivElement,
  canvasContainer: HTMLDivElement,
  dom: DomElements,
  propsRef: React.MutableRefObject<any>,
  itemsRef: React.MutableRefObject<AlbumRailItem[]>,
  initialIndex: number,
  callbacks: Callbacks
) {
  const doc = container.ownerDocument;
  const canvas = doc.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }
  
  canvasContainer.appendChild(canvas);
  renderer.setClearColor(0, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 8000);
  const placeholderTex = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
  placeholderTex.needsUpdate = true;

  const bgColor = new THREE.Color(0, 0, 0);
  const placeholderColor = new THREE.Color(0.5, 0.5, 0.5);
  const vinylColor = new THREE.Color(0.08, 0.075, 0.09);
  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const cardSizeVec = new THREE.Vector2(300, 300);

  const cardGeom = new THREE.ShapeGeometry(new THREE.Shape(), 1);
  const planeGeom = new THREE.PlaneGeometry(1, 1);
  const circleGeom = new THREE.CircleGeometry(1.01, 160);

  const createShadowMaterial = (isRound: boolean) =>
    new THREE.ShaderMaterial({
      uniforms: {
        uSize: { value: new THREE.Vector2(1, 1) },
        uBox: { value: new THREE.Vector2(1, 1) },
        uRadius: { value: 12 },
        uBlur: { value: 24 },
        uStrength: { value: 0.3 },
        uRound: { value: isRound ? 1 : 0 },
      },
      vertexShader: SHADOW_VERT,
      fragmentShader: SHADOW_FRAG,
      transparent: true,
      premultipliedAlpha: false,
      depthWrite: false,
      depthTest: false,
    });

  const cards = Array.from({ length: 13 }, () => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uImage: { value: placeholderTex },
        uImageAspect: { value: 1 },
        uSize: { value: cardSizeVec },
        uLoaded: { value: 0 },
        uDim: { value: 0 },
        uBackground: { value: bgColor },
        uPlaceholder: { value: placeholderColor },
      },
      vertexShader: CARD_VERT,
      fragmentShader: CARD_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(cardGeom, mat);
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);

    const shade = new THREE.Mesh(planeGeom, createShadowMaterial(false));
    shade.frustumCulled = false;
    shade.visible = false;
    scene.add(shade);

    return { mesh, shade, index: 0, order: 0 };
  });

  const discMat = new THREE.ShaderMaterial({
    uniforms: {
      uImage: { value: placeholderTex },
      uImageAspect: { value: 1 },
      uLoaded: { value: 0 },
      uSpin: { value: 0 },
      uVinyl: { value: vinylColor },
      uPlaceholder: { value: placeholderColor },
      uDim: { value: 0 },
      uBackground: { value: bgColor },
    },
    vertexShader: VINYL_VERT,
    fragmentShader: VINYL_FRAG,
    side: THREE.DoubleSide,
    transparent: true,
    premultipliedAlpha: true,
    depthTest: false,
    depthWrite: false,
  });
  const discMesh = new THREE.Mesh(circleGeom, discMat);
  discMesh.frustumCulled = false;
  discMesh.visible = false;
  scene.add(discMesh);

  const discShade = new THREE.Mesh(planeGeom, createShadowMaterial(true));
  discShade.frustumCulled = false;
  discShade.visible = false;
  scene.add(discShade);

  let imageEntries: ImageEntry[] = [];
  let loadedSignature = '';
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let hasValidSize = false;
  let currentPos = initialIndex;
  let targetVelocity = 0;
  let targetPos = initialIndex;
  let lastWheelTime = 0;
  let isWheelActive = false;
  let autoplayTimer = 0;
  let userInteractionTimer = 0;
  let enterProgress = 0;
  let enterVelocity = 0;
  let isReady = false;
  let startTimestamp = 0;
  let prevFrameTime = 0;
  let discAngle = 0;
  let discSpeed = 0;
  let discSlide = 0;
  let isPlaying = false;
  let playingIndex = -1;
  let spinAngle = 0;
  let spinVelocity = 0;
  let focusedDiscIndex = initialIndex;
  let activeToneCss = '';
  const toneCanvas = doc.createElement('canvas');
  let animFrameId = 0;
  let timeoutId = 0;
  let lastScheduleTime = 0;
  let isDraggingState = false;
  let isPointerDown = false;
  let isPointerOver = false;
  let isWheelScrolling = false;
  let isPointerInside = false;
  let isHovered = false;
  let discHoverIndex = 0;
  let activeCardHover: number | null = null;
  let lastActiveIndex = NaN;
  let lastDeckTop = NaN;
  let lastCaptionY = NaN;
  let lastCaptionIndex = -1;
  let lastCaptionOpacity = NaN;
  let rulerClientWidth = 0;
  let lastToneKey = NaN;
  let dragGesture: {
    id: number;
    startX: number;
    startY: number;
    startPos: number;
    moved: boolean;
    samples: Sample[];
  } | null = null;

  const rulerTicks = Array.from({ length: 29 }, () => {
    const el = doc.createElement('span');
    el.style.cssText =
      'position:absolute;left:0;top:50%;width:1px;height:9px;margin-top:-4.5px;border-radius:1px;background:currentColor;opacity:0;will-change:transform';
    dom.ruler.appendChild(el);
    return { node: el, x: NaN, on: false };
  });

  let cachedGeomKey = '';
  const cardHoverMap = new Map<number, number>();

  const layout = {
    cardW: 300,
    cardH: 300,
    step: 180,
    lift: 0,
    labelGap: 28,
    controlsTop: 28,
    distance: 1200,
  };

  const getItemsCount = () => Math.max(itemsRef.current.length, 1);
  const wrapIndex = (i: number) => ((i % getItemsCount()) + getItemsCount()) % getItemsCount();
  const clampOrWrap = (i: number) =>
    propsRef.current.loop ? i : clamp(i, 0, getItemsCount() - 1);

  const syncImages = () => {
    const items = itemsRef.current;
    const sig = items.map((x) => x.src).join(' ');
    if (sig === loadedSignature) return;
    loadedSignature = sig;
    imageEntries.forEach((entry) => {
      entry.image.onload = null;
      entry.texture.dispose();
    });
    const len = Math.max(items.length, 1);
    const curr = wrapIndex(Math.round(currentPos));
    imageEntries = items.map((item, idx) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      const dist = Math.abs(idx - curr) % len;
      (img as any).fetchPriority = Math.min(dist, len - dist) <= 2 ? 'high' : 'low';
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.anisotropy = maxAnisotropy;

      const entry: ImageEntry = {
        image: img,
        texture: tex,
        aspect: 1,
        ready: false,
        uploaded: false,
        fade: 0,
        tone: null,
      };

      img.onload = () => {
        if (isDestroyed) return;
        const compute = () => {
          if (isDestroyed || entry.ready) return;
          entry.aspect = img.naturalWidth / Math.max(img.naturalHeight, 1);
          entry.ready = true;
          entry.tone = (() => {
            toneCanvas.width = 28;
            toneCanvas.height = 28;
            const ctx = toneCanvas.getContext('2d', { willReadFrequently: true });
            if (!ctx) return null;
            try {
              ctx.drawImage(img, 0, 0, 28, 28);
              const data = ctx.getImageData(0, 0, 28, 28).data;
              let r = 0, g = 0, b = 0, count = 0;
              for (let i = 0; i < data.length; i += 16) {
                const a = data[i + 3] / 255;
                if (a > 0.5) {
                  r += data[i];
                  g += data[i + 1];
                  b += data[i + 2];
                  count++;
                }
              }
              if (count === 0) return null;
              return [r / count / 255, g / count / 255, b / count / 255] as [number, number, number];
            } catch {
              return null;
            }
          })();
          scheduleRender();
        };
        if ('decode' in img) {
          img.decode().then(compute).catch(compute);
        } else {
          compute();
        }
      };
      img.src = item.src;
      return entry;
    });
  };

  const updatePalette = () => {
    (() => {
      const bg = propsRef.current.backgroundColor;
      if (bg && parseHex(bg)) {
        bgColor.setStyle(bg, THREE.SRGBColorSpace);
        return;
      }
      let el: HTMLElement | null = container;
      const win = doc.defaultView ?? window;
      while (el) {
        const computed = win.getComputedStyle(el).backgroundColor;
        if (computed && computed !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(computed)) {
          bgColor.setStyle(computed, THREE.SRGBColorSpace);
          return;
        }
        el = el.parentElement;
      }
      const fg = win.getComputedStyle(container).color;
      const col = new THREE.Color();
      col.setStyle(fg || '#000', THREE.SRGBColorSpace);
      bgColor.setHex(col.r + col.g + col.b > 1.5 ? 0x0a0a0a : 0xffffff, THREE.SRGBColorSpace);
    })();
    const isBright = 0.2126 * bgColor.r + 0.7152 * bgColor.g + 0.0722 * bgColor.b > 0.6;
    placeholderColor.copy(bgColor).lerp(new THREE.Color(!isBright ? 0xffffff : 0x000000), 0.08);
    const vc = propsRef.current.vinylColor;
    if (vc && parseHex(vc)) {
      vinylColor.setStyle(vc, THREE.SRGBColorSpace);
    }
  };

  const updateDimensions = () => {
    const props = propsRef.current;
    const scaleFactor = clamp(height / 620, 0.72, 1.15);
    const labelSpacing = 28 * scaleFactor;
    const ctrlTop = props.captions ? labelSpacing + 42 + 28 * scaleFactor : labelSpacing;
    const totalExtra = props.controls ? ctrlTop + 38 : props.captions ? labelSpacing + 42 : 0;
    rulerClientWidth = dom.ruler.clientWidth;
    layout.labelGap = labelSpacing;
    layout.controlsTop = ctrlTop;

    const availableH = Math.max(height - totalExtra, 0.5 * height);
    const aspect = clamp(props.aspect, 0.5, 2);
    let cardH = clamp(props.size, 0.2, 0.95) * availableH;
    const maxRatio = 0.46 + 0.3 * smoothstep(900, 360, width);
    if (cardH * aspect > width * maxRatio) {
      cardH = (width * maxRatio) / aspect;
    }
    const cardW = cardH * aspect;
    layout.cardW = cardW;
    layout.cardH = cardH;
    layout.step = cardW * clamp(props.spread, 0.1, 1.4);

    const dist = Math.max(3.1 * cardH, 600);
    layout.distance = dist;
    camera.fov = (2 * Math.atan(height / 2 / dist) * 180) / Math.PI;
    camera.aspect = width / height;
    camera.near = 0.05 * dist;
    camera.far = 6 * dist;
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    layout.lift = totalExtra / 2;
    camera.setViewOffset(width, height, 0, layout.lift, width, height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    const rad = clamp(props.radius, 0, Math.min(cardW, cardH) / 2);
    const geomKey = `${cardW.toFixed(2)}|${cardH.toFixed(2)}|${rad.toFixed(2)}`;
    if (geomKey !== cachedGeomKey) {
      cachedGeomKey = geomKey;
      const shape = new THREE.Shape();
      const x = -cardW / 2;
      const y = -cardH / 2;
      const w = cardW;
      const h = cardH;
      shape.moveTo(x + rad, y);
      shape.lineTo(x + w - rad, y);
      shape.quadraticCurveTo(x + w, y, x + w, y + rad);
      shape.lineTo(x + w, y + h - rad);
      shape.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      shape.lineTo(x + rad, y + h);
      shape.quadraticCurveTo(x, y + h, x, y + h - rad);
      shape.lineTo(x, y + rad);
      shape.quadraticCurveTo(x, y, x + rad, y);

      const newGeom = new THREE.ShapeGeometry(shape, 1);
      cards.forEach((c) => {
        c.mesh.geometry.dispose();
        c.mesh.geometry = newGeom;
      });
      cardGeom.dispose();
    }
    cardSizeVec.set(cardW, cardH);
  };

  const resize = () => {
    const rect = canvasContainer.getBoundingClientRect();
    const w = Math.max(Math.floor(rect.width), 1);
    const h = Math.max(Math.floor(rect.height), 1);
    const dpr = Math.min(window.devicePixelRatio || 1, propsRef.current.dpr || 2);
    if (w === width && h === height && dpr === pixelRatio) return false;
    width = w;
    height = h;
    pixelRatio = dpr;
    hasValidSize = w > 10 && h > 10;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    return true;
  };

  const uploadNextTexture = () => {
    const total = getItemsCount();
    const cur = wrapIndex(Math.round(currentPos));
    let bestDist = Infinity;
    let bestEntry: ImageEntry | null = null;
    for (let idx = 0; idx < imageEntries.length; idx++) {
      const entry = imageEntries[idx];
      if (!entry.ready || entry.uploaded) continue;
      const d = Math.abs(idx - cur) % total;
      const dist = Math.min(d, total - d);
      if (dist < bestDist) {
        bestDist = dist;
        bestEntry = entry;
      }
    }
    if (bestEntry) {
      renderer.initTexture(bestEntry.texture);
      bestEntry.uploaded = true;
      return true;
    }
    return false;
  };

  const calculateCardPose = (relIndex: number, animPhase: number) => {
    const props = propsRef.current;
    const absRel = Math.abs(relIndex);
    const sign = relIndex >= 0 ? 1 : -1;
    const tilt = THREE.MathUtils.degToRad(props.fan);
    const yaw = THREE.MathUtils.degToRad(props.turn);
    const depthExp = clamp(props.stack, 0.1, 1);
    const stackT = Math.pow(absRel, depthExp);
    const lateralShift = THREE.MathUtils.lerp(
      0.65 * layout.cardW,
      1.1 * layout.cardW,
      smoothstep(0.3, 2.5, absRel)
    );
    const lateral = smoothstep(0, 0.9, absRel);
    const yawAngle = -sign * yaw * smoothstep(0, 1.2, absRel);
    const scale = THREE.MathUtils.lerp(1, 0.88, smoothstep(0, 3, absRel));
    return {
      x: sign * (layout.step * stackT + lateralShift * lateral),
      y: -0.035 * layout.cardH * stackT * stackT,
      z: -layout.cardH * (0.24 + 0.46 * props.depth) * absRel,
      rz: -sign * tilt * stackT,
      ry: yawAngle,
      scale,
    };
  };

  const scheduleRender = () => {
    if (isDestroyed || isRendering || !hasValidSize) return;
    if (animFrameId) return;
    animFrameId = requestAnimationFrame(renderLoop);
  };

  const euler = new THREE.Euler();
  const mat4 = new THREE.Matrix4();
  const quat1 = new THREE.Quaternion();
  const quat2 = new THREE.Quaternion();
  const vecA = new THREE.Vector3();
  const vecB = new THREE.Vector3();
  const vecC = new THREE.Vector3();

  let isDestroyed = false;
  let isRendering = false;

  function renderLoop(timeMs: number) {
    animFrameId = 0;
    if (isDestroyed || !hasValidSize) return;
    if (!hasValidSize) {
      if (resize()) {
        updatePalette();
        updateDimensions();
      } else {
        return;
      }
    }

    const nowSec = timeMs / 1000;
    if (!startTimestamp) startTimestamp = nowSec;
    const delta = prevFrameTime ? Math.min(nowSec - prevFrameTime, 0.1) : 1 / 60;
    prevFrameTime = nowSec;

    let needsNextFrame = false;
    const props = propsRef.current;
    const reducedMotion = props.reduced;

    if (uploadNextTexture()) needsNextFrame = true;

    for (const entry of imageEntries) {
      if (entry.uploaded && entry.fade < 1) {
        entry.fade = reducedMotion || !isReady ? 1 : Math.min(1, entry.fade + delta / 0.45);
        needsNextFrame = true;
      }
    }

    if (!isReady) {
      if (!userInteractionTimer) userInteractionTimer = nowSec;
      let allLoaded = true;
      for (let offset = -2; offset <= 2; offset++) {
        const item = imageEntries[wrapIndex(Math.round(currentPos) + offset)];
        if (item && !item.uploaded) allLoaded = false;
      }
      if (allLoaded || reducedMotion || nowSec - userInteractionTimer > 1.6) {
        isReady = true;
        enterProgress = reducedMotion ? 1 : 0;
      } else {
        needsNextFrame = true;
      }
    }

    if (isReady && enterProgress < 1) {
      [enterProgress, enterVelocity] = spring(
        enterProgress,
        enterVelocity,
        1,
        delta,
        reducedMotion ? 0.05 : 1.5,
        0.92
      );
      if (Math.abs(1 - enterProgress) < 1e-4 && Math.abs(enterVelocity) < 1e-4) {
        enterProgress = 1;
        enterVelocity = 0;
      } else {
        needsNextFrame = true;
      }
    }

    const intervalVal = Math.max(props.interval, 1);
    const isPausedHover = !!dragGesture || (props.pauseOnHover && isPointerInside);
    const shouldPauseAuto = isPausedHover || nowSec < autoplayTimer || isPlaying;

    if (props.autoplay && !props.paused && !reducedMotion && getItemsCount() > 1) {
      if (shouldPauseAuto || targetVelocity === 0) {
        targetVelocity = Math.max(targetVelocity, nowSec + intervalVal * (shouldPauseAuto ? 0.6 : 1));
      } else if (nowSec >= targetVelocity) {
        targetVelocity = nowSec + intervalVal;
        targetPos =
          !props.loop && Math.round(targetPos) >= getItemsCount() - 1
            ? 0
            : clampOrWrap(Math.round(targetPos) + 1);
      }
    } else {
      targetVelocity = 0;
    }

    if (isWheelActive && nowSec - lastWheelTime > 0.14) {
      isWheelActive = false;
      targetPos = clampOrWrap(Math.round(targetPos));
    }

    if (dragGesture?.moved) {
      needsNextFrame = true;
    } else {
      [currentPos, targetVelocity] = spring(
        currentPos,
        targetVelocity,
        targetPos,
        delta,
        reducedMotion ? 0.06 : isWheelActive ? 0.6 : 0.85,
        0.88
      );
      if (Math.abs(currentPos - targetPos) < 1e-4 && Math.abs(targetVelocity) < 1e-4) {
        currentPos = targetPos;
        targetVelocity = 0;
      } else {
        needsNextFrame = true;
      }
    }

    const activeIdx = wrapIndex(Math.round(currentPos));
    if (activeIdx !== lastActiveIndex) {
      lastActiveIndex = activeIdx;
      callbacks.onActive(activeIdx);
    }

    const isNearSnap = Math.abs(currentPos - Math.round(currentPos)) < 0.04 && !dragGesture?.moved;
    if (isPlaying && (focusedDiscIndex !== wrapIndex(Math.round(targetPos)) || !props.vinyl)) {
      isPlaying = false;
      callbacks.onPlay(focusedDiscIndex, false);
    }

    const targetDiscSlide = isPlaying ? 1 : 0;
    if (Math.abs(discSlide - targetDiscSlide) > 1e-4) {
      discSlide += (targetDiscSlide - discSlide) * (1 - Math.exp(-delta / 0.22));
      needsNextFrame = true;
    } else {
      discSlide = targetDiscSlide;
    }

    const discTargetSpeed = isPlaying ? props.rpm / 60 : 0;
    discSpeed += (discTargetSpeed - discSpeed) * (1 - Math.exp(-delta / 0.35));
    if (Math.abs(discSpeed) > 1e-4 || isPlaying) {
      spinAngle = (spinAngle + discSpeed * delta * TAU) % TAU;
      needsNextFrame = true;
    }

    const discRadius = layout.cardH * 0.47;
    const maxVisibleCovers = clamp(Math.round(props.visible), 1, 6);
    const roundedPos = Math.round(currentPos);
    let cardPoolIdx = 0;
    let discCenterData: any = null;

    for (let offset = -maxVisibleCovers; offset <= maxVisibleCovers; offset++) {
      const idx = roundedPos + offset;
      if (!props.loop && (idx < 0 || idx >= getItemsCount())) continue;
      const relIdx = idx - currentPos;
      if (Math.abs(relIdx) > maxVisibleCovers + 0.6) continue;
      if (cardPoolIdx >= 13) break;

      const card = cards[cardPoolIdx++];
      card.index = idx;
      const pose = calculateCardPose(relIdx, enterProgress);
      const lateralNudge =
        discSlide * 1.25 * discRadius * (smoothstep(0, 0.6, idx - focusedDiscIndex) * 1);
      const stackFade = smoothstep(maxVisibleCovers - 0.4, maxVisibleCovers + 0.55, Math.abs(relIdx));
      const enterFade = smoothstep(0, 0.5, enterProgress * (1.4 - 0.18 * Math.abs(relIdx)));

      let hoverVal = cardHoverMap.get(idx) ?? 0;
      const isCardHovered = activeCardHover === idx ? 1 : 0;
      if (Math.abs((hoverVal += (isCardHovered - hoverVal) * (1 - Math.exp(-delta / 0.16))) - isCardHovered) > 0.001) {
        needsNextFrame = true;
      } else {
        hoverVal = isCardHovered;
      }
      cardHoverMap.set(idx, hoverVal);

      const dim = Math.max(
        stackFade,
        props.dim * smoothstep(0.35, 3.2, Math.abs(relIdx)) * (1 - 0.6 * hoverVal),
        1 - enterFade
      );

      euler.set(0, pose.ry, pose.rz);
      quat1.setFromEuler(euler);
      vecA.set(pose.x + lateralNudge, pose.y, pose.z);
      vecB.set(pose.scale, pose.scale, 1);
      mat4.compose(vecA, quat1, vecB);

      card.mesh.matrixAutoUpdate = false;
      card.mesh.matrix.copy(mat4);
      card.mesh.matrixWorldNeedsUpdate = true;
      card.mesh.visible = true;
      card.order = -Math.abs(relIdx) * 10;
      card.mesh.renderOrder = card.order;

      const cardMat = card.mesh.material as THREE.ShaderMaterial;
      const entry = imageEntries[wrapIndex(idx)];
      if (entry) {
        cardMat.uniforms.uImage.value = entry.uploaded ? entry.texture : placeholderTex;
        cardMat.uniforms.uImageAspect.value = entry.aspect;
        cardMat.uniforms.uLoaded.value = entry.fade;
      }
      cardMat.uniforms.uDim.value = dim;

      const shadowStrength = props.shadow;
      const shadeVisible = shadowStrength > 0.001 && enterFade > 0.001;
      card.shade.visible = shadeVisible;
      if (shadeVisible) {
        vecC.set(pose.x + lateralNudge, pose.y - 0.08 * layout.cardH, pose.z - 2);
        mat4.compose(vecC, quat1, vecB);
        card.shade.matrixAutoUpdate = false;
        card.shade.matrix.copy(mat4);
        card.shade.matrixWorldNeedsUpdate = true;
        card.shade.renderOrder = card.order - 0.5;

        const shadeUniforms = (card.shade.material as THREE.ShaderMaterial).uniforms;
        shadeUniforms.uSize.value.set(1.5 * layout.cardW, 1.5 * layout.cardH);
        shadeUniforms.uBox.value.set(0.49 * layout.cardW, 0.49 * layout.cardH);
        shadeUniforms.uRadius.value = clamp(props.radius, 0, layout.cardH / 2);
        shadeUniforms.uBlur.value = 0.075 * layout.cardH;
        shadeUniforms.uStrength.value = 0.55 * shadowStrength * (1 - 0.85 * dim);
      }

      if (idx === focusedDiscIndex) {
        discCenterData = {
          x: pose.x + lateralNudge,
          y: pose.y,
          z: pose.z,
          scale: pose.scale,
          order: card.order,
          dim,
        };
        quat2.copy(quat1);
      }
    }

    for (let c = cardPoolIdx; c < 13; c++) {
      cards[c].mesh.visible = false;
      cards[c].shade.visible = false;
    }

    for (const key of Array.from(cardHoverMap.keys())) {
      if (Math.abs(key - currentPos) > 13) cardHoverMap.delete(key);
    }

    const showDisc = props.vinyl && discCenterData && (discSlide > 0.5 || discSpeed > 0.001);
    discMesh.visible = !!showDisc;
    discShade.visible = !!showDisc && props.shadow > 0.001;

    if (showDisc && discCenterData) {
      const entry = imageEntries[wrapIndex(focusedDiscIndex)];
      const discScale = discRadius * discCenterData.scale;
      vecA.set(discSlide, 0, -0.5).applyQuaternion(quat2).multiplyScalar(discCenterData.scale);
      vecC.set(discCenterData.x + vecA.x, discCenterData.y + vecA.y, discCenterData.z + vecA.z);
      vecB.set(discScale, discScale, 1);
      discMesh.matrixAutoUpdate = false;
      discMesh.matrix.compose(vecC, quat2, vecB);
      discMesh.matrixWorldNeedsUpdate = true;
      discMesh.renderOrder = discCenterData.order - 0.7;

      const uniforms = (discMesh.material as THREE.ShaderMaterial).uniforms;
      uniforms.uSpin.value = spinAngle;
      uniforms.uDim.value = discCenterData.dim;
      if (entry) {
        uniforms.uImage.value = entry.uploaded ? entry.texture : placeholderTex;
        uniforms.uImageAspect.value = entry.aspect;
        uniforms.uLoaded.value = entry.uploaded ? 1 : 0;
      }
      vecA.set(discSlide, -(0.05 * discRadius), -0.75).applyQuaternion(quat2).multiplyScalar(discCenterData.scale);
      vecC.set(discCenterData.x + vecA.x, discCenterData.y + vecA.y, discCenterData.z + vecA.z);
      discShade.matrixAutoUpdate = false;
      discShade.matrix.compose(vecC, quat2, vecB);
      discShade.matrixWorldNeedsUpdate = true;
      discShade.renderOrder = discCenterData.order - 0.8;

      const shadeUniforms = (discShade.material as THREE.ShaderMaterial).uniforms;
      shadeUniforms.uSize.value.set(2.4 * discScale, 2.4 * discScale);
      shadeUniforms.uBox.value.set(discScale, discScale);
      shadeUniforms.uBlur.value = 0.08 * discScale;
      shadeUniforms.uStrength.value = 0.45 * props.shadow * (1 - 0.85 * discCenterData.dim);
    }

    // Update Tone CSS Color Variable
    if (props.accentColor === 'auto') {
      const activeEntry = imageEntries[activeIdx];
      const toneRgb = activeEntry?.tone;
      const targetTone = toneRgb ? linearSrgbToOklab(toneRgb[0], toneRgb[1], toneRgb[2]) : DEFAULT_TONE;
      const l = clamp(targetTone[0], 0.45, 0.75);
      const c = clamp(Math.hypot(targetTone[1], targetTone[2]), 0.08, 0.22);
      const h = ((Math.atan2(targetTone[2], targetTone[1]) * 180) / Math.PI + 360) % 360;
      const cssColor = `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
      if (cssColor !== activeToneCss) {
        activeToneCss = cssColor;
        container.style.setProperty('--album-rail-tone', cssColor);
      }
    } else if (props.accentColor) {
      if (props.accentColor !== activeToneCss) {
        activeToneCss = props.accentColor;
        container.style.setProperty('--album-rail-tone', props.accentColor);
      }
    }

    // Update DOM Captions & Controls Deck Positioning
    if (props.captions || props.controls) {
      const deckTopY = Math.round(height / 2 + layout.lift + layout.cardH / 2);
      if (deckTopY !== lastDeckTop) {
        lastDeckTop = deckTopY;
        if (props.captions) dom.caption.style.top = `${deckTopY + layout.labelGap}px`;
        if (props.controls) dom.deck.style.top = `${deckTopY + layout.controlsTop}px`;
      }
      if (props.captions) {
        const item = itemsRef.current[activeIdx];
        if (activeIdx !== lastCaptionIndex) {
          lastCaptionIndex = activeIdx;
          dom.title.textContent = item?.title ?? '';
          dom.artist.textContent = item?.subtitle ?? '';
        }
        const opacity = smoothstep(0.4, 0.02, Math.abs(currentPos - Math.round(currentPos)));
        if (Math.abs(opacity - lastCaptionOpacity) > 0.01) {
          lastCaptionOpacity = opacity;
          dom.caption.style.opacity = opacity.toFixed(3);
        }
      }
    }

    // Ruler Ticks
    if (props.controls && rulerClientWidth > 0) {
      const centerPos = rulerClientWidth / 2;
      const spacing = props.vinyl ? 27 : 3;
      const roundP = Math.round(currentPos);
      const halfCount = Math.floor(14.5);
      for (let o = 0; o < 29; o++) {
        const tick = rulerTicks[o];
        const tickIdx = roundP - halfCount + o;
        const tickX = centerPos + (tickIdx - currentPos) * 18;
        const isTickActive =
          (props.loop || (tickIdx >= 0 && tickIdx < getItemsCount())) &&
          tickX > 0 &&
          tickX < rulerClientWidth &&
          Math.abs(tickX - centerPos) > spacing;
        if (isTickActive !== tick.on) {
          tick.on = isTickActive;
          tick.node.style.opacity = isTickActive ? '0.34' : '0';
        }
        if (isTickActive && (Number.isNaN(tick.x) || Math.abs(tickX - tick.x) > 0.01)) {
          tick.x = tickX;
          tick.node.style.transform = `translate3d(${(tickX - 0.5).toFixed(2)}px, 0, 0)`;
        }
      }
    }

    renderer.render(scene, camera);

    if (needsNextFrame || dragGesture || isWheelActive) {
      scheduleRender();
    } else if (props.autoplay && !props.paused && !reducedMotion && !shouldPauseAuto && !isPlaying && getItemsCount() > 1) {
      timeoutId = window.setTimeout(
        () => {
          timeoutId = 0;
          scheduleRender();
        },
        1000 * Math.max(Math.max(targetVelocity, autoplayTimer) - nowSec, 0.02) + 16
      );
    }
  }

  // Raycasting & Pointer Interactions
  const raycaster = new THREE.Raycaster();
  const mouseCoord = new THREE.Vector2();

  const getIntersectedObject = (clientX: number, clientY: number) => {
    const rect = container.getBoundingClientRect();
    mouseCoord.set(
      ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
      1 - ((clientY - rect.top) / Math.max(rect.height, 1)) * 2
    );
    raycaster.setFromCamera(mouseCoord, camera);
    const visibleCards: THREE.Object3D[] = cards.filter((c) => c.mesh.visible).map((c) => c.mesh);
    if (discMesh.visible) visibleCards.push(discMesh);
    const intersects = raycaster.intersectObjects(visibleCards, false);
    let topHit: THREE.Object3D | null = null;
    for (const hit of intersects) {
      if (!topHit || hit.object.renderOrder > topHit.renderOrder) {
        topHit = hit.object;
      }
    }
    if (!topHit) return null;
    if (topHit === discMesh) return { kind: 'disc', index: focusedDiscIndex };
    const hitCard = cards.find((c) => c.mesh === topHit);
    return hitCard ? { kind: 'card', index: hitCard.index } : null;
  };

  const handlePointerDown = (e: PointerEvent) => {
    if (!propsRef.current.draggable || (e.button !== 0 && e.pointerType === 'mouse')) return;
    try {
      canvasContainer.setPointerCapture(e.pointerId);
    } catch {}
    dragGesture = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: currentPos,
      moved: false,
      samples: [{ p: currentPos, t: performance.now() }],
    };
    container.style.cursor = 'grabbing';
    scheduleRender();
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!dragGesture || dragGesture.id !== e.pointerId) {
      if (isPointerInside) {
        const hit = getIntersectedObject(e.clientX, e.clientY);
        const hitIdx = hit?.kind === 'card' ? hit.index : null;
        if (hitIdx !== activeCardHover) {
          activeCardHover = hitIdx;
          scheduleRender();
        }
      }
      return;
    }
    const dx = e.clientX - dragGesture.startX;
    if (!dragGesture.moved && Math.abs(dx) > 4) {
      dragGesture.moved = true;
    }
    const sensitivity = layout.step || 180;
    let newPos = dragGesture.startPos - dx / sensitivity;
    if (!propsRef.current.loop) {
      const maxIdx = getItemsCount() - 1;
      if (newPos < 0) newPos *= 0.35;
      else if (newPos > maxIdx) newPos = maxIdx + (newPos - maxIdx) * 0.35;
    }
    currentPos = newPos;
    targetPos = newPos;
    const now = performance.now();
    dragGesture.samples.push({ p: newPos, t: now });
    if (dragGesture.samples.length > 5) dragGesture.samples.shift();
    scheduleRender();
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (!dragGesture || dragGesture.id !== e.pointerId) return;
    try {
      if (canvasContainer.hasPointerCapture(e.pointerId)) {
        canvasContainer.releasePointerCapture(e.pointerId);
      }
    } catch {}
    if (dragGesture.moved) {
      const now = performance.now();
      const recent = dragGesture.samples.filter((s) => now - s.t < 110);
      let vel = 0;
      if (recent.length > 1 && now - recent[recent.length - 1].t < 60) {
        const dt = Math.max((recent[recent.length - 1].t - recent[0].t) / 1000, 1 / 120);
        vel = (recent[recent.length - 1].p - recent[0].p) / dt;
      }
      targetVelocity = propsRef.current.reduced ? 0 : clamp(vel, -16, 16);
      targetPos = clampOrWrap(Math.round(currentPos + 0.22 * targetVelocity));
      autoplayTimer = performance.now() / 1000 + 1.2;
      container.style.cursor = propsRef.current.draggable ? 'grab' : '';
    }
    dragGesture = null;
    scheduleRender();
  };

  const handleClick = (e: MouseEvent) => {
    const hit = getIntersectedObject(e.clientX, e.clientY);
    if (!hit) {
      if (isPlaying) setPlaying(false);
      return;
    }
    const targetIdx = Math.round(targetPos);
    if (hit.index === targetIdx) {
      callbacks.onSelect(wrapIndex(targetIdx));
      if (propsRef.current.vinyl) setPlaying(!isPlaying);
    } else {
      targetPos = clampOrWrap(hit.index);
      autoplayTimer = performance.now() / 1000 + 1.2;
      scheduleRender();
    }
  };

  const handleWheel = (e: WheelEvent) => {
    if (!propsRef.current.wheel) return;
    e.preventDefault();
    const mult = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? height : 1;
    const deltaVal = clamp(
      (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * mult,
      -240,
      240
    );
    targetPos = clampOrWrap((isWheelActive ? targetPos : Math.round(targetPos)) + deltaVal / 100);
    isWheelActive = true;
    lastWheelTime = performance.now() / 1000;
    autoplayTimer = performance.now() / 1000 + 1.2;
    scheduleRender();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.target !== container) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(getItemsCount() - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      callbacks.onSelect(wrapIndex(Math.round(targetPos)));
      if (propsRef.current.vinyl) setPlaying(!isPlaying);
    }
  };

  const step = (delta: number) => {
    targetPos = clampOrWrap(Math.round(targetPos) + delta);
    autoplayTimer = performance.now() / 1000 + 1.2;
    scheduleRender();
  };

  const goTo = (index: number) => {
    const total = getItemsCount();
    if (propsRef.current.loop) {
      const cur = wrapIndex(Math.round(targetPos));
      const diff = (((index - cur) % total) + total + Math.floor(total / 2)) % total - Math.floor(total / 2);
      targetPos = targetPos + diff;
    } else {
      targetPos = clamp(index, 0, total - 1);
    }
    autoplayTimer = performance.now() / 1000 + 1.2;
    scheduleRender();
  };

  const setPlaying = (play: boolean) => {
    if (isPlaying === play) return;
    isPlaying = play;
    focusedDiscIndex = wrapIndex(Math.round(targetPos));
    callbacks.onPlay(focusedDiscIndex, play);
    scheduleRender();
  };

  // ResizeObserver & Event Listeners
  const resizeObserver = new ResizeObserver(() => {
    if (resize()) {
      updatePalette();
      updateDimensions();
      scheduleRender();
    }
  });
  resizeObserver.observe(container);

  canvasContainer.addEventListener('pointerdown', handlePointerDown);
  canvasContainer.addEventListener('pointermove', handlePointerMove);
  canvasContainer.addEventListener('pointerup', handlePointerUp);
  canvasContainer.addEventListener('pointercancel', handlePointerUp);
  canvasContainer.addEventListener('click', handleClick);
  canvasContainer.addEventListener('wheel', handleWheel, { passive: false });
  container.addEventListener('keydown', handleKeyDown);

  container.addEventListener('pointerenter', () => {
    isPointerInside = true;
    scheduleRender();
  });
  container.addEventListener('pointerleave', () => {
    isPointerInside = false;
    activeCardHover = null;
    scheduleRender();
  });

  // Initial setup
  syncImages();
  resize();
  updatePalette();
  updateDimensions();
  scheduleRender();

  return {
    sync: () => {
      syncImages();
      resize();
      updatePalette();
      updateDimensions();
      scheduleRender();
    },
    step,
    goTo,
    setPlaying,
    destroy: () => {
      isDestroyed = true;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (timeoutId) clearTimeout(timeoutId);
      resizeObserver.disconnect();
      canvasContainer.removeEventListener('pointerdown', handlePointerDown);
      canvasContainer.removeEventListener('pointermove', handlePointerMove);
      canvasContainer.removeEventListener('pointerup', handlePointerUp);
      canvasContainer.removeEventListener('pointercancel', handlePointerUp);
      canvasContainer.removeEventListener('click', handleClick);
      canvasContainer.removeEventListener('wheel', handleWheel);
      container.removeEventListener('keydown', handleKeyDown);
      rulerTicks.forEach((t) => t.node.remove());
      imageEntries.forEach((e) => {
        e.image.onload = null;
        e.texture.dispose();
      });
      cards.forEach((c) => {
        c.mesh.material.dispose();
        c.shade.material.dispose();
      });
      discMesh.material.dispose();
      discShade.material.dispose();
      placeholderTex.dispose();
      cardGeom.dispose();
      planeGeom.dispose();
      circleGeom.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}

export const AlbumRail = forwardRef<AlbumRailHandle, AlbumRailProps>(function AlbumRail(
  {
    items = DEFAULT_ITEMS,
    startIndex = 0,
    aspect = 1,
    size = 0.62,
    spread = 0.58,
    stack = 0.5,
    fan = 6,
    turn = 22,
    depth = 0.5,
    visible = 3,
    radius = 14,
    dim = 0.45,
    shadow = 0.6,
    vinyl = true,
    vinylColor = '#131116',
    accentColor = 'auto',
    rpm = 33,
    autoplay = true,
    interval = 4,
    pauseOnHover = true,
    loop = true,
    draggable = true,
    wheel = true,
    captions = true,
    controls = true,
    backgroundColor = 'transparent',
    paused = false,
    dpr = 2,
    ariaLabel = 'Album rail. Scroll, drag or use the arrow keys to browse.',
    onIndexChange,
    onSelect,
    onPlayChange,
    className,
    style,
  },
  ref
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const artistRef = useRef<HTMLSpanElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const railInstanceRef = useRef<any>(null);

  const reducedMotion = useSyncExternalStore(
    subscribePrefersReducedMotion,
    getPrefersReducedMotion,
    () => false
  );

  const actualItems = items.length ? items : DEFAULT_ITEMS;
  const itemsRef = useRef(actualItems);
  const [initialIdx] = useState(() =>
    clamp(Math.round(startIndex), 0, Math.max(actualItems.length - 1, 0))
  );
  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentProps = {
    aspect,
    size,
    spread,
    stack,
    fan,
    turn,
    depth,
    visible,
    radius,
    dim,
    shadow,
    vinyl,
    vinylColor,
    accentColor,
    rpm,
    autoplay,
    interval,
    pauseOnHover,
    loop,
    draggable,
    wheel,
    captions,
    controls,
    backgroundColor,
    paused,
    dpr,
    reduced: reducedMotion,
  };

  const propsRef = useRef(currentProps);
  const callbacksRef = useRef({ onIndexChange, onSelect, onPlayChange });

  useEffect(() => {
    propsRef.current = currentProps;
    itemsRef.current = actualItems;
    callbacksRef.current = { onIndexChange, onSelect, onPlayChange };
    railInstanceRef.current?.sync();
  });

  useEffect(() => {
    const root = rootRef.current;
    const canvasCont = canvasContainerRef.current;
    const caption = captionRef.current;
    const title = titleRef.current;
    const artist = artistRef.current;
    const deck = deckRef.current;
    const ruler = rulerRef.current;

    if (!root || !canvasCont || !caption || !title || !artist || !deck || !ruler) return;

    const instance = setupAlbumRail(
      root,
      canvasCont,
      { caption, title, artist, deck, ruler },
      propsRef,
      itemsRef,
      initialIdx,
      {
        onActive: (idx) => {
          setActiveIndex(idx);
          callbacksRef.current.onIndexChange?.(idx);
        },
        onSelect: (idx) => {
          const item = itemsRef.current[idx];
          if (item) {
            callbacksRef.current.onSelect?.(item, idx);
            if (item.href && !propsRef.current.vinyl) {
              window.location.assign(item.href);
            }
          }
        },
        onPlay: (idx, playing) => {
          setIsPlaying(playing);
          callbacksRef.current.onPlayChange?.(idx, playing);
        },
      }
    );

    railInstanceRef.current = instance;

    return () => {
      instance?.destroy();
      railInstanceRef.current = null;
    };
  }, [initialIdx]);

  useImperativeHandle(
    ref,
    () => ({
      next: () => railInstanceRef.current?.step(1),
      previous: () => railInstanceRef.current?.step(-1),
      goTo: (idx: number) => railInstanceRef.current?.goTo(idx),
      play: () => railInstanceRef.current?.setPlaying(true),
      stop: () => railInstanceRef.current?.setPlaying(false),
    }),
    []
  );

  const bgTrim = backgroundColor.trim().toLowerCase();
  const isTransparent = !bgTrim || bgTrim === 'transparent';
  const hexRgb = !isTransparent ? parseHex(bgTrim) : null;
  const isLight =
    hexRgb && 0.2126 * hexRgb[0] + 0.7152 * hexRgb[1] + 0.0722 * hexRgb[2] > 0.6;
  const activeItem = actualItems[activeIndex] ?? actualItems[0];

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative h-full min-h-[420px] w-full overflow-hidden outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color-mix(in_oklch,currentColor_35%,transparent)]',
        className
      )}
      style={{
        backgroundColor: isTransparent ? undefined : backgroundColor,
        color: isTransparent ? 'currentColor' : isLight ? '#0a0a0a' : '#F7F5F2',
        ...style,
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <div ref={canvasContainerRef} style={CANVAS_CONTAINER_STYLE} />

      <ul style={SR_ONLY}>
        {actualItems.map((item, idx) => (
          <li key={`${item.src}-${idx}`} aria-current={idx === activeIndex ? 'true' : undefined}>
            {item.title ? `${item.title}${item.subtitle ? `, ${item.subtitle}` : ''}` : item.alt}
          </li>
        ))}
      </ul>

      <div aria-live="polite" style={SR_ONLY}>
        {activeItem ? `${activeItem.title ?? activeItem.alt}${isPlaying ? ', playing' : ''}` : ''}
      </div>

      <div
        ref={captionRef}
        aria-hidden="true"
        style={{ ...CAPTION_CONTAINER_STYLE, display: captions ? 'flex' : 'none' }}
      >
        <span ref={titleRef} style={TITLE_STYLE} />
        <span ref={artistRef} style={SUBTITLE_STYLE} />
      </div>

      <div
        ref={deckRef}
        style={{ ...CONTROLS_CONTAINER_STYLE, display: controls ? 'flex' : 'none' }}
      >
        <button
          type="button"
          aria-label="Previous album"
          onClick={() => railInstanceRef.current?.step(-1)}
          onPointerEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.background = FADE_COLOR;
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.opacity = '0.55';
            e.currentTarget.style.background = 'transparent';
          }}
          style={ARROW_BUTTON_STYLE}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div style={RULER_TRACK_STYLE}>
          <div
            ref={rulerRef}
            role="slider"
            aria-label="Albums"
            aria-valuemin={1}
            aria-valuemax={actualItems.length}
            aria-valuenow={activeIndex + 1}
            aria-valuetext={activeItem ? activeItem.title ?? activeItem.alt : undefined}
            style={SLIDER_TOUCH_STYLE}
          />
          {vinyl ? (
            <button
              type="button"
              aria-label={isPlaying ? 'Pause' : `Play ${activeItem?.title ?? 'album'}`}
              aria-pressed={isPlaying}
              onClick={() => railInstanceRef.current?.setPlaying(!isPlaying)}
              onPointerEnter={(e) => {
                if (!isPlaying) e.currentTarget.style.background = colorMixTone(30);
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.background = colorMixTone(isPlaying ? 34 : 22);
              }}
              style={{
                ...CENTER_BUTTON_STYLE,
                background: colorMixTone(isPlaying ? 34 : 22),
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                style={{
                  ...BUTTON_ICON_STYLE,
                  opacity: +!isPlaying,
                  transform: isPlaying ? 'scale(0.6)' : 'scale(1)',
                }}
              >
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                style={{
                  ...BUTTON_ICON_STYLE,
                  opacity: +!!isPlaying,
                  transform: isPlaying ? 'scale(1)' : 'scale(0.6)',
                }}
              >
                <rect x="6.5" y="5" width="3.6" height="14" rx="1.2" />
                <rect x="13.9" y="5" width="3.6" height="14" rx="1.2" />
              </svg>
            </button>
          ) : (
            <span aria-hidden="true" style={CENTER_TICK_STYLE} />
          )}
        </div>

        <button
          type="button"
          aria-label="Next album"
          onClick={() => railInstanceRef.current?.step(1)}
          onPointerEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.background = FADE_COLOR;
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.opacity = '0.55';
            e.currentTarget.style.background = 'transparent';
          }}
          style={ARROW_BUTTON_STYLE}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
});

AlbumRail.displayName = 'AlbumRail';
export default AlbumRail;
