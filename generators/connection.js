import { roadName } from '../constants.js';
let counter = 1;

export const generateConnection = (name, from, to, type = 'Direct', guardValue = 60000, inc = 0.1) => {
  const result = {
    name: roadName(name),
    from,
    to,
    connectionType: type,
    guardZone: from,
    guardEscape: false,
    simTurnSquad: true,
    guardValue,
    guardWeeklyIncrement: inc,
  };

  if (type === 'Portal') {
    result.portalPlacementRulesFrom = [{ type: 'Crossroads', args: [], targetMin: 0.1, targetMax: 0.3, weight: 2 }];
    result.portalPlacementRulesTo = [{ type: 'Crossroads', args: [], targetMin: 0.1, targetMax: 0.3, weight: 2 }];
    result.road = true;
  } else {
    result.guardMatchGroup = `manual_guard_conn-${counter++}`;
  }

  return result;
};
