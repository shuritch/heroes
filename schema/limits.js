const limitsSpawn = {
  name: 'content_limits_spawn',
  limits: [
    { sid: 'random_hire_1', maxCount: 3 },
    { sid: 'random_hire_2', maxCount: 3 },
    { sid: 'random_hire_3', maxCount: 3 },
    { sid: 'random_hire_4', maxCount: 3 },
    { sid: 'random_hire_5', maxCount: 3 },
    { sid: 'random_hire_6', maxCount: 3 },
    { sid: 'random_hire_7', maxCount: 3 },

    { sid: 'beer_fountain', maxCount: 1 },
    { sid: 'quixs_path', maxCount: 1 },
    { sid: 'mysterious_stone', maxCount: 0 },
    { sid: 'gardener', maxCount: 1 },
    { sid: 'pile_of_books', maxCount: 1 },
    { sid: 'stables', maxCount: 0 },

    { sid: 'crystal_trail', maxCount: 1 },
    { sid: 'black_tower', maxCount: 4 },
    { sid: 'tear_of_truth', maxCount: 0 },
    { sid: 'fountain', maxCount: 1 },
    { sid: 'fountain_2', maxCount: 1 },
    { sid: 'mana_well', maxCount: 1 },
    { sid: 'huntsmans_camp', maxCount: 1 },

    { sid: 'market', maxCount: 0 },
    { sid: 'tavern', maxCount: 0 },
    { sid: 'forge', maxCount: 0 },
    { sid: 'celestial_sphere', maxCount: 1 },
    { sid: 'arena', maxCount: 0 },
    { sid: 'sacrificial_shrine', maxCount: 0 },
    { sid: 'chimerologist', maxCount: 0 },
    { sid: 'wise_owl', maxCount: 2 },
    { sid: 'circus', maxCount: 2 },
    { sid: 'infernal_cirque', maxCount: 2 },
    { sid: 'university', maxCount: 1 },
    { sid: 'tree_of_abundance', maxCount: 0 },

    { sid: 'insaras_eye', maxCount: 1 },
    { sid: 'watchtower', maxCount: 1 },
    { sid: 'flattering_mirror', maxCount: 1 },
    { sid: 'wind_rose', maxCount: 0 },
    { sid: 'college_of_wonder', maxCount: 0 },
    { sid: 'unstable_ruins', maxCount: 1 },
  ],
};

const limitsBuffer = {
  name: 'content_limits_buffer',
  limits: [
    { sid: 'sacrificial_shrine', variant: -1, maxCount: 0 },
    { sid: 'chimerologist', variant: -1, maxCount: 0 },
    { sid: 'stables', variant: -1, maxCount: 1 },
    { sid: 'insaras_eye', variant: -1, maxCount: 2 },
    { sid: 'monty_hall', variant: 3, maxCount: 3 },
    { sid: 'watchtower', variant: -1, maxCount: 0 },
    { sid: 'crystal_trail', variant: -1, maxCount: 1 },
    { sid: 'tear_of_truth', variant: -1, maxCount: 1 },
    { sid: 'celestial_sphere', variant: -1, maxCount: 1 },
  ],
};

const limitsSide = {
  ...limitsBuffer,
  name: 'content_limits_side',
};

const limitsCenter = {
  name: 'content_limits_center',
  limits: [
    { sid: 'sacrificial_shrine', variant: -1, maxCount: 1 },
    { sid: 'chimerologist', variant: -1, maxCount: 1 },
    { sid: 'watchtower', variant: -1, maxCount: 0 },
  ],
};

export const contentCountLimits = [limitsSpawn, limitsBuffer, limitsSide, limitsCenter];
