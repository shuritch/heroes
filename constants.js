export const HUB_NAME = 'HUB';
export const PLAYERS_COUNT = 8;
export const SIDES_ENABLED = false;

// -- ROADS --
export const ROAD_TO_BUFFER_GUARD = 20_000;
export const ROAD_TO_SIDE_GUARD = 45_000;
export const ROAD_TO_HUB_WITH_PORTAL_GUARD = 80_000;
export const ROAD_TO_HUB_GUARD = 100_000;

// -- CITY --
export const SPAWN_CITY_GUARD = 10_000;
export const SPAWN_CITY_GUARD_RATE = 0.1;

export const BUFFER_CITY_GUARD = 30_000;
export const BUFFER_CITY_GUARD_RATE = 0.15;

export const SIDE_CITY_GUARD = 60_000;
export const SIDE_CITY_GUARD_RATE = 0.15;

export const HUB_CITY_GUARD = 150_000;
export const HUB_CITY_GUARD_RATE = 0.1;

// -- TREASURE --
export const GUARDED_TREASURE_SPAWN = 120_000;
export const GUARDED_TREASURE_PA_SPAWN = 3_250;
export const UNGUARDED_TREASURE_SPAWN = 25_000;
export const UNGUARDED_TREASURE_PA_SPAWN = 0;

export const GUARDED_TREASURE_BUFFER = 275_000;
export const GUARDED_TREASURE_PA_BUFFER = 7_500;
export const UNGUARDED_TREASURE_BUFFER = 25_000;
export const UNGUARDED_TREASURE_PA_BUFFER = 0;

export const GUARDED_TREASURE_SIDE = 500_000;
export const GUARDED_TREASURE_PA_SIDE = 10_000;
export const UNGUARDED_TREASURE_SIDE = 25_000;
export const UNGUARDED_TREASURE_PA_SIDE = 0;

export const GUARDED_TREASURE_HUB = 2_000_000;
export const GUARDED_TREASURE_PA_HUB = 40_000;
export const UNGUARDED_TREASURE_HUB = 0;
export const UNGUARDED_TREASURE_PA_HUB = 0;

export const roadName = (name) => `ROAD-${name}`;
export const sideRoadName = (name) => `ROAD-SIDE-${name}`;
export const spawnName = (name) => `SPAWN-${name}`;
export const bufferName = (name) => `BUFFER-${name}`;
export const sideName = (name) => `SIDE-${name}`;
