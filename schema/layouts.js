const zoneLayoutSpawns = {
  name: 'zone_layout_spawns',
  obstaclesFill: 0.48,
  obstaclesFillVoid: 0.48,
  lakesFill: 0.2,
  elevationClusterScale: 0.16,
  roadClusterArea: 160,
  guardedEncounterResourceFractions: { countBounds: [], fractions: [0.66] },
  elevationModes: [
    { weight: 2, minElevatedFraction: 0.2, maxElevatedFraction: 0.4 },
    { weight: 1, minElevatedFraction: 0.6, maxElevatedFraction: 0.8 },
  ],

  ambientPickupDistribution: {
    repulsion: 1,
    noise: 0.3,
    roadAttraction: 0.5,
    obstacleAttraction: 0,
    groupSizeWeights: [4, 1, 1],
  },
};

const zoneLayoutCenter = {
  name: 'zone_layout_center',
  obstaclesFill: 0.36,
  obstaclesFillVoid: 0.36,
  lakesFill: 0.2,
  elevationClusterScale: 0.16,
  roadClusterArea: 160,
  guardedEncounterResourceFractions: { countBounds: [], fractions: [0.5] },
  elevationModes: [
    { weight: 2, minElevatedFraction: 0.2, maxElevatedFraction: 0.4 },
    { weight: 1, minElevatedFraction: 0.6, maxElevatedFraction: 0.8 },
  ],
  ambientPickupDistribution: {
    repulsion: 1.0,
    noise: 0.3,
    roadAttraction: 0.5,
    obstacleAttraction: 0,
    groupSizeWeights: [4, 1, 1],
  },
};

const zoneLayoutBuffer = {
  name: 'zone_layout_buffer',
  obstaclesFill: 0.36,
  obstaclesFillVoid: 0.36,
  lakesFill: 0.3,
  elevationClusterScale: 0.16,
  roadClusterArea: 160,
  guardedEncounterResourceFractions: { countBounds: [], fractions: [0.66] },
  elevationModes: [
    { weight: 2, minElevatedFraction: 0.2, maxElevatedFraction: 0.4 },
    { weight: 1, minElevatedFraction: 0.6, maxElevatedFraction: 0.8 },
  ],

  ambientPickupDistribution: {
    repulsion: 1,
    noise: 0.3,
    roadAttraction: 0.5,
    obstacleAttraction: 0.0,
    groupSizeWeights: [4, 1, 1],
  },
};

const zoneLayoutSide = {
  ...zoneLayoutBuffer,
  name: 'zone_layout_side',
};

export const zoneLayouts = [zoneLayoutSpawns, zoneLayoutCenter, zoneLayoutBuffer, zoneLayoutSide];
