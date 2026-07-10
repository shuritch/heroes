import { HUB_NAME, roadName, HUB_CITY_GUARD, HUB_CITY_GUARD_RATE } from '../constants.js';
import { GUARDED_TREASURE_HUB, GUARDED_TREASURE_PA_HUB, UNGUARDED_TREASURE_HUB, UNGUARDED_TREASURE_PA_HUB } from '../constants.js';

export const generateHub = (buffers) => ({
  name: HUB_NAME,
  size: 3,
  layout: 'zone_layout_center',
  zoneBiome: { type: 'FromList', args: ['Sand'] },
  contentBiome: { type: 'FromList', args: ['Sand'] },
  metaObjectsBiome: { type: 'FromList', args: ['Sand'] },
  crossroadsPosition: 0.5,

  guardCutoffValue: 1000,
  guardRandomization: 0.05,
  guardMultiplier: 1.6,
  guardWeeklyIncrement: 0.15,
  // guardReactionDistribution: [0, 10, 10, 20, 10, 0],
  guardReactionDistribution: [3, 2, 0, 0, 0, 0],
  diplomacyModifier: -1,

  guardedContentPool: [
    'classic_template_pool_random_t5_item',
    'classic_template_pool_random_t5_pandora',
    'classic_template_pool_random_t5_unit_bank',
    'classic_template_pool_random_t5_stat',
    'classic_template_pool_random_t5_magic',
    'classic_template_pool_random_t2_pandora',
  ],
  unguardedContentPool: ['classic_template_pool_random_unguarded_t5_item'],
  resourcesContentPool: ['content_pool_general_resources_start_zone_rich'],
  mandatoryContent: ['mandatory_center'],
  contentCountLimits: ['content_limits_center'],
  guardedContentValue: GUARDED_TREASURE_HUB,
  guardedContentValuePerArea: GUARDED_TREASURE_PA_HUB,
  unguardedContentValue: UNGUARDED_TREASURE_HUB,
  unguardedContentValuePerArea: UNGUARDED_TREASURE_PA_HUB,
  resourcesValue: 0,
  resourcesValuePerArea: 0,

  mainObjects: [
    {
      type: 'City',
      guardChance: 1.0,
      guardValue: HUB_CITY_GUARD,
      guardWeeklyIncrement: HUB_CITY_GUARD_RATE,
      buildingsConstructionSid: 'rich_buildings_construction',
      faction: { type: 'FromList', args: [] },
      placement: 'Center',
    },
  ],

  roads: buffers.map(({ name }) => ({
    from: { type: 'MainObject', args: ['0'] },
    to: { type: 'Connection', args: [roadName(name.split('-')[1])] },
  })),
});
