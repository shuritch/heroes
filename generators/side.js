import { sideName, sideRoadName, SIDE_CITY_GUARD, SIDE_CITY_GUARD_RATE } from '../constants.js';
import { GUARDED_TREASURE_SIDE, GUARDED_TREASURE_PA_SIDE, UNGUARDED_TREASURE_SIDE, UNGUARDED_TREASURE_PA_SIDE } from '../constants.js';

export const generateSide = (firstPlayerGroup, secondPlayerGroup) => ({
  name: sideName(`${firstPlayerGroup}${secondPlayerGroup}`),
  size: 0.75,
  layout: 'zone_layout_side',
  zoneBiome: { type: 'FromList', args: ['Grass', 'Snow', 'Lava', 'Deathland', 'Dirt'] },
  contentBiome: { type: 'FromList', args: ['Grass', 'Snow', 'Lava', 'Deathland', 'Dirt'] },
  metaObjectsBiome: { type: 'FromList', args: ['Grass', 'Snow', 'Lava', 'Deathland', 'Dirt'] },
  crossroadsPosition: 0.5,

  guardCutoffValue: 1000,
  guardRandomization: 0.05,
  guardMultiplier: 1.2,
  guardWeeklyIncrement: 0.2,
  guardReactionDistribution: [2, 2, 1, 1, 0, 0],
  // guardReactionDistribution: [0, 10, 10, 20, 10, 0],
  diplomacyModifier: -0.5,

  guardedContentPool: [
    'classic_template_pool_random_t4_item',
    'classic_template_pool_random_t4_pandora',
    'classic_template_pool_random_t4_hire',
    'classic_template_pool_random_t4_unit_bank',
    'classic_template_pool_random_t4_res_bank',
    'classic_template_pool_random_t4_stat',
    'classic_template_pool_random_t4_magic',
    'classic_template_pool_random_t2_pandora',
  ],
  unguardedContentPool: [
    'classic_template_pool_random_unguarded_t4_item',
    'classic_template_pool_random_unguarded_t4_pandora',
    'classic_template_pool_random_unguarded_t4_hire',
    'classic_template_pool_random_unguarded_t4_unit_bank',
    'classic_template_pool_random_unguarded_t4_res_bank',
    'classic_template_pool_random_unguarded_t4_stat',
    'classic_template_pool_random_unguarded_t4_magic',
    'classic_template_pool_random_unguarded_t2_pandora',
  ],

  resourcesContentPool: ['content_pool_general_resources_start_zone_medium'],
  mandatoryContent: ['mandatory_side'],
  contentCountLimits: ['content_limits_side'],
  guardedContentValue: GUARDED_TREASURE_SIDE,
  guardedContentValuePerArea: GUARDED_TREASURE_PA_SIDE,
  unguardedContentValue: UNGUARDED_TREASURE_SIDE,
  unguardedContentValuePerArea: UNGUARDED_TREASURE_PA_SIDE,
  resourcesValue: 12500,
  resourcesValuePerArea: 0,

  mainObjects: [
    {
      type: 'City',
      guardChance: 1,
      guardValue: SIDE_CITY_GUARD,
      guardWeeklyIncrement: SIDE_CITY_GUARD_RATE,
      buildingsConstructionSid: 'rich_buildings_construction',
      faction: { type: 'FromList', args: [] },
      placement: 'Center',
    },
  ],

  roads: [
    { from: { type: 'MainObject', args: ['0'] }, to: { type: 'Connection', args: [sideRoadName(firstPlayerGroup)] } },
    { from: { type: 'MainObject', args: ['0'] }, to: { type: 'Connection', args: [sideRoadName(secondPlayerGroup)] } },
    { from: { type: 'MainObject', args: ['0'] }, to: { type: 'Connection', args: [sideRoadName(`${firstPlayerGroup}${secondPlayerGroup}`)] } },
  ],
});
