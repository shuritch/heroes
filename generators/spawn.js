import { HUB_NAME, roadName, spawnName, SPAWN_CITY_GUARD, SPAWN_CITY_GUARD_RATE } from '../constants.js';
import { GUARDED_TREASURE_SPAWN, GUARDED_TREASURE_PA_SPAWN, UNGUARDED_TREASURE_SPAWN, UNGUARDED_TREASURE_PA_SPAWN } from '../constants.js';

export const generateSpawn = (playerIndex) => ({
  name: spawnName(playerIndex),
  size: 1.5,
  layout: 'zone_layout_spawns',
  zoneBiome: { type: 'MatchMainObject', args: ['0'] },
  contentBiome: { type: 'MatchMainObject', args: ['0'] },
  metaObjectsBiome: { type: 'MatchMainObject', args: ['0'] },
  crossroadsPosition: 0,

  guardCutoffValue: 1500,
  guardRandomization: 0.05,
  guardMultiplier: 1,
  guardWeeklyIncrement: 0.2,
  // guardReactionDistribution: [60, 20, 10, 10, 2, 0],
  guardReactionDistribution: [3, 2, 1, 0, 0, 0],
  diplomacyModifier: 0,

  guardedContentPool: [
    'classic_template_pool_random_t2_item',
    'classic_template_pool_random_t2_hire',
    'classic_template_pool_random_t2_res_bank',
    'classic_template_pool_random_t2_stat',
    'classic_template_pool_random_t2_magic',
    'classic_template_pool_random_t3_item',
    'classic_template_pool_random_t3_stat',
    'classic_template_pool_random_t3_hire',
  ],
  unguardedContentPool: [
    'classic_template_pool_random_unguarded_t2_item',
    'classic_template_pool_random_unguarded_t2_hire',
    'classic_template_pool_random_unguarded_t2_res_bank',
    'classic_template_pool_random_unguarded_t2_stat',
    'classic_template_pool_random_unguarded_t2_magic',
    'classic_template_pool_random_unguarded_t3_item',
    'classic_template_pool_random_unguarded_t3_stat',
    'classic_template_pool_random_unguarded_t3_magic',
    'classic_template_pool_random_unguarded_t3_hire',
  ],

  resourcesContentPool: ['content_pool_general_resources_start_zone_poor'],
  mandatoryContent: ['mandatory_spawn'],
  contentCountLimits: ['content_limits_spawn'],
  guardedContentValue: GUARDED_TREASURE_SPAWN,
  guardedContentValuePerArea: GUARDED_TREASURE_PA_SPAWN,
  unguardedContentValue: UNGUARDED_TREASURE_SPAWN,
  unguardedContentValuePerArea: UNGUARDED_TREASURE_PA_SPAWN,
  resourcesValue: 12500,
  resourcesValuePerArea: 0,

  mainObjects: [
    {
      type: 'Spawn',
      spawn: `Player${playerIndex}`,
      placement: 'Uniform',
    },
    {
      type: 'City',
      faction: { type: 'Match', args: ['0'] },
      guardChance: 1,
      guardValue: SPAWN_CITY_GUARD,
      guardWeeklyIncrement: SPAWN_CITY_GUARD_RATE,
      buildingsConstructionSid: 'poor_buildings_construction',
      placement: 'Uniform',
    },
  ],
  roads: [
    { from: { type: 'MainObject', args: ['0'] }, to: { type: 'MandatoryContent', args: ['name_remote_foothold_1'] } },
    { from: { type: 'MainObject', args: ['0'] }, to: { type: 'MainObject', args: ['1'] } },
    { from: { type: 'MainObject', args: ['0'] }, to: { type: 'Connection', args: [roadName(playerIndex)] } },
  ],
});
