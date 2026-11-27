import { round1Map } from './round1Map'
import { round2Map } from './round2Map'
import { round3Map } from './round3Map'

export const MAPS_BY_ROUND = {
  1: round1Map,
  2: round2Map,
  3: round3Map,
}

export function getMapForRound(roundNumber) {
  return MAPS_BY_ROUND[Number(roundNumber)] || round1Map
}

export default MAPS_BY_ROUND
