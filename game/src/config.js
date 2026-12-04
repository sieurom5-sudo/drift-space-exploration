// Game configuration: constants for the star system, ship physics, fuel and rendering.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

export const STAR_COLOR = '#fdf8e6';
export const SHIP_COLOR = '#7ecbff';
export const SHIP_THRUST_COLOR = '#ffd466';
export const STARFIELD_COLOR = '#d8e2ff';

export const FUEL_MAX = 1000;
export const FUEL_START = 700;
export const FUEL_DRAIN_PER_SEC = 12;      // fuel used while thrusting
export const FUEL_IDLE_DRAIN_PER_SEC = 1;  // slow leak while drifting
export const REFUEL_RATE = 40;             // fuel gained per second near a planet
export const REFUEL_DIST = 120;            // distance to a planet surface for refuel

export const SHIP_ACCEL = 500;
export const SHIP_MAX_SPEED = 420;
export const SHIP_DAMPING = 0.985;
export const SHIP_ROT_SPEED = 3.2;
export const SHIP_RADIUS = 10;

export const PLANET_MIN_R = 40;
export const PLANET_MAX_R = 110;
export const PLANET_COUNT = 8;
export const SYSTEM_SIZE = 4200;

export const DISCOVER_DIST = 150;          // distance to count as "discovered"
export const STAR_DIST = 60;               // distance to central star

export const BG_COLOR_TOP = '#020408';
export const BG_COLOR_BOT = '#0a0d1a';

// Planet palette: name, color, size hint, description
export const PLANET_TYPES = [
  { name: 'Aethel', color: '#ff7b7b', size: 0.8, desc: 'A rust-red desert world with ancient canyons.' },
  { name: 'Boreas', color: '#7bc8ff', size: 1.1, desc: 'An ice giant with deep blue storms.' },
  { name: 'Caelum', color: '#ffd466', size: 0.7, desc: 'A small volcanic moon, sulfur-yellow.' },
  { name: 'Drake', color: '#b388ff', size: 1.0, desc: 'A purple gas planet with swirling bands.' },
  { name: 'Eos', color: '#7bff9d', size: 0.9, desc: 'A green garden world with clear oceans.' },
  { name: 'Fomal', color: '#ff9d7b', size: 0.6, desc: 'A scorched orange rock, airless.' },
  { name: 'Glim', color: '#c4c4ff', size: 1.2, desc: 'A pale ice moon with cratered highlands.' },
  { name: 'Halo', color: '#ffd4ff', size: 0.5, desc: 'A tiny pink dwarf at the system edge.' },
];
