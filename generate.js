import { generateConnection } from './generators/connection.js';
import { schema, gameRules, map } from './schema/basic.js';
import { mandatoryContent } from './schema/mandatory.js';
import { generateBuffer } from './generators/buffer.js';
import { contentCountLimits } from './schema/limits.js';
import { generateSpawn } from './generators/spawn.js';
import { generateSide } from './generators/side.js';
import { zoneLayouts } from './schema/layouts.js';
import { generateHub } from './generators/hub.js';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { roadName, bufferName, spawnName, ROAD_TO_HUB_WITH_PORTAL_GUARD, sideRoadName } from './constants.js';
import { ROAD_TO_BUFFER_GUARD, HUB_NAME, PLAYERS_COUNT, SIDES_ENABLED, ROAD_TO_HUB_GUARD, ROAD_TO_SIDE_GUARD } from './constants.js';

const zones = [];
const connections = [];
const buffers = {};

const result = {
  ...schema,
  gameRules,
  zoneLayouts,
  contentCountLimits,
  mandatoryContent,
  variants: [{ ...map, zones, connections }],
};

for (var playerIndex = 1; playerIndex <= PLAYERS_COUNT; playerIndex++) {
  const playerSpawn = generateSpawn(playerIndex);
  zones.push(playerSpawn);

  const firstPlayerIndex = playerIndex + (playerIndex % 2 === 1 ? 0 : -1);
  const secondPlayerIndex = playerIndex + (playerIndex % 2 === 0 ? 0 : 1);
  let buffer = buffers[firstPlayerIndex + secondPlayerIndex];

  if (!buffer) {
    buffer = generateBuffer(firstPlayerIndex, secondPlayerIndex);
    buffers[firstPlayerIndex + secondPlayerIndex] = buffer;
    const roadIndex = `${firstPlayerIndex}${secondPlayerIndex}`;
    const roadToHUB = generateConnection(roadIndex, buffer.name, HUB_NAME, 'Direct', ROAD_TO_HUB_GUARD, 0.2);
    connections.push(roadToHUB);
    zones.push(buffer);
  }

  const roadToBuffer = generateConnection(playerIndex, playerSpawn.name, buffer.name, 'Direct', ROAD_TO_BUFFER_GUARD, 0.2);
  connections.push(roadToBuffer);
}

if (SIDES_ENABLED && PLAYERS_COUNT === 8) {
  const sides = {};
  for (var buffer of Object.values(buffers)) {
    const players = buffer.name.split('-')[1].split('');
    const firstPlayerGroup = players.map((v) => parseInt(v) + (['1', '5'].includes(players[0]) ? 0 : -2)).join('');
    const secondPlayerGroup = players.map((v) => parseInt(v) + (['1', '5'].includes(players[0]) ? 2 : 0)).join('');
    // console.log({ firstPlayerGroup, secondPlayerGroup, players });
    const roadIndex = `${firstPlayerGroup}${secondPlayerGroup}`;
    let side = sides[roadIndex];

    if (!side) {
      side = generateSide(firstPlayerGroup, secondPlayerGroup);
      const roadToHub = generateConnection(roadIndex, side.name, HUB_NAME, 'Portal', ROAD_TO_HUB_WITH_PORTAL_GUARD, 0.2);
      connections.push(roadToHub);
      sides[roadIndex] = side;
      zones.push(side);
    }

    const roadToSide = generateConnection(players.join(''), buffer.name, side.name, 'Portal', ROAD_TO_SIDE_GUARD, 0.2);
    buffer.roads.push({ from: { type: 'MainObject', args: ['0'] }, to: { type: 'Connection', args: [sideRoadName(players.join(''))] } });
    connections.push(roadToSide);
  }
}

const hub = generateHub(Object.values(buffers));
zones.push(hub);

const fileName = SIDES_ENABLED ? 'Prisma-with-sides.rmg.json' : 'Prisma.rmg.json';
writeFileSync(join('./build', fileName), JSON.stringify(result, null, 2));
