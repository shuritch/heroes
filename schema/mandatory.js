import { SIDES_ENABLED } from '../constants.js';

const mandatorySpawn = {
  name: 'mandatory_spawn',
  content: [
    { sid: 'chimerologist' },
    { includeLists: ['content_list_building_random_hires_low_tier'] },
    { includeLists: ['content_list_building_random_hires_low_tier'] },
    { includeLists: ['content_list_building_random_hires_low_tier'] },
    { includeLists: ['content_list_building_random_hires_low_tier'] },
    { sid: 'black_tower' },
    { sid: 'black_tower' },
    {
      sid: 'fountain',
      rules: [{ type: 'Crossroads', args: [], targetMin: 0.1, targetMax: 0.2, weight: 1 }],
    },
    // { sid: 'town_gate' },
    { sid: 'remote_foothold' },
    {
      sid: 'watchtower', // Unlocks fog of war for big space
      road: false,
      rules: [
        { type: 'MainObject', args: ['0'], targetMin: 0.05, targetMax: 0.15, weight: 1 },
        { type: 'Road', args: [], targetMin: 0.05, targetMax: 0.15, weight: 1 },
      ],
    },
    {
      sid: 'mine_wood',
      isMine: true,
      rules: [
        { type: 'MainObject', args: ['0'], targetMin: 0.15, targetMax: 0.35, weight: 1 },
        { type: 'Road', args: [], targetMin: 0.05, targetMax: 0.15, weight: 1 },
      ],
    },
    {
      sid: 'mine_ore',
      isMine: true,
      rules: [{ type: 'Crossroads', args: [], targetMin: 0.1, targetMax: 0.2, weight: 1 }],
    },
    {
      sid: 'mana_well',
      rules: [{ type: 'Road', args: [], targetMin: 0.15, targetMax: 0.3, weight: 1 }],
    },
  ],
};

const mandatorySpawnNoSides = {
  name: 'mandatory_spawn',
  content: [...mandatorySpawn.content, { sid: 'sacrificial_shrine' }, { sid: 'chimerologist' }],
};

const mandatoryBuffer = {
  name: 'mandatory_buffer',
  content: [
    { includeLists: ['content_list_building_random_hires_high_tier'] },
    { includeLists: ['content_list_building_random_hires_high_tier'] },
    { includeLists: ['content_list_building_random_hires_high_tier'] },
    { sid: 'mine_crystals', isMine: true },
    { sid: 'mine_gemstones', isMine: true },
    { sid: 'mine_mercury', isMine: true },
    { sid: 'stables' }, // Stamina buff
    { sid: 'random_item_epic' },
    { sid: 'random_item_epic' },
    { sid: 'mythic_scroll_box', variant: -1 },
    { sid: 'pandora_box', variant: 12 },
    { sid: 'monty_hall', variant: 3 },
    { sid: 'monty_hall', variant: 3 }, // Select 1 of 3 artifacts
  ],
};

const mandatoryBufferNoSides = {
  name: 'mandatory_buffer',
  content: [
    ...mandatoryBuffer.content,
    { sid: 'mine_gold', isMine: true },
    { sid: 'mine_gold', isMine: true },
    { sid: 'forge' },
    {
      sid: 'market',
      isGuarded: false,
      rules: [{ type: 'Road', args: [], targetMin: 0.05, targetMax: 0.15, weight: 1 }],
    },
    {
      sid: 'alchemy_lab',
      isMine: true,
      rules: [{ type: 'Road', args: [], targetMin: 0.2, targetMax: 0.3, weight: 1 }],
    },
  ],
};

const mandatoryCenter = {
  name: 'mandatory_center',
  content: [
    { sid: 'wind_rose', soloEncounter: true, rules: [{ type: 'Crossroads', args: [], targetMin: 0.1, targetMax: 0.2, weight: 1 }] }, // Opens map
    { sid: 'mirage', soloEncounter: true }, //    Unlocks best building in city
    { sid: 'mirage', soloEncounter: true },
    { sid: 'dragon_utopia', variant: 0 },
    { sid: 'dragon_utopia', variant: 0 },
    { sid: 'dragon_utopia', variant: 1 },
    { sid: 'random_item_legendary' },
    { sid: 'random_item_legendary' },
    { sid: 'random_item_legendary' },
    { sid: 'random_item_legendary' },
    { sid: 'mythic_scroll_box', variant: -1 },
    { sid: 'mythic_scroll_box', variant: -1 },
    { sid: 'mythic_scroll_box', variant: -1 },
    { sid: 'mythic_scroll_box', variant: -1 },
  ],
};

const mandatorySide = {
  name: 'mandatory_side',
  content: [
    { sid: 'mine_gold', isMine: true },
    { sid: 'mine_gold', isMine: true },
    { sid: 'sacrificial_shrine' }, //     Exp grind
    { sid: 'chimerologist' }, //          Unit gamba
    { sid: 'forge' }, //                  Artifact trader
    {
      sid: 'market', //                   Resource trader
      isGuarded: false,
      rules: [{ type: 'Road', args: [], targetMin: 0.05, targetMax: 0.15, weight: 1 }],
    },
    {
      sid: 'alchemy_lab', //              Best resource trader
      isMine: true,
      rules: [{ type: 'Road', args: [], targetMin: 0.2, targetMax: 0.3, weight: 1 }],
    },
  ],
};

export const mandatoryContent = [
  ...(SIDES_ENABLED ? [mandatorySpawn, mandatoryBuffer, mandatorySide] : [mandatorySpawnNoSides, mandatoryBufferNoSides]),
  mandatoryCenter,
];
