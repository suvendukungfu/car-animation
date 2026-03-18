export const COLORS = {
  background: '#0a0a0a',
  foreground: '#ededed',
  accent: '#ffffff',
  muted: '#71717a', // zinc-500
};

export const ANIMATION_CONFIG = {
  stagger: 0.08,
  duration: 1.5,
  ease: 'power4.out',
  scrub: 1.2,
};

export const STATS_DATA = [
  { label: 'TOP SPEED', value: '325 KM/H', id: 'stat-speed' },
  { label: '0-100 KM/H', value: '3.2 SEC', id: 'stat-accel' },
  { label: 'HORSEPOWER', value: '640 CV', id: 'stat-power' },
  { label: 'ENGINE', value: 'V10 HEART', id: 'stat-engine' },
];

export const SEQUENCE_CONFIG = {
  frameCount: 31,
  path: '/images/car-sequence/',
  extension: '.jpg',
};
