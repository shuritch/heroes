export const schema = {
  name: 'Prisma',
  gameMode: 'Classic',
  description: 'Prisma template, cooperate or loose',
  displayWinCondition: 'win_condition_1',
  contentPools: [],
  contentLists: [],
  sizeX: 144,
  sizeZ: 144,
};

export const map = {
  orientation: { mode: 'BoundingCircle' },
  border: {
    cornerRadius: 0,
    obstaclesWidth: 3,
    obstaclesNoise: [{ amp: 1, freq: 12 }],
    waterWidth: 0,
    waterNoise: [{ amp: 1, freq: 12 }],
    waterType: 'water grass',
  },
};

export const gameRules = {
  heroCountMin: 4,
  heroCountMax: 8,
  heroCountIncrement: 1,
  heroHireBan: false,
  encounterHoles: false,
  factionLawsExpModifier: 1,
  astrologyExpModifier: 1,
  bonuses: [],
  winConditions: {
    classic: true,
    desertion: true,
    desertionDay: 3,
    desertionValue: 3000,
    heroLighting: true,
    heroLightingDay: 1,
    lostStartCity: true,
    lostStartCityDay: 3,
    lostStartHero: false,
    cityHold: false,
    cityHoldDays: 6,
  },
};
