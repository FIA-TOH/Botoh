import { calculateGripMultiplierForConditions } from "../grip/multiplierConditions";
import { PlayerInfo } from "../../changePlayerState/playerList";
import { constants } from "../constants";
import { isCrashWallSlowdownActive } from "../crashWallDetector";
import { isWECModeEnabled } from "../../changeGameState/wecMode";
import { vsc } from "../../safetyCar/vsc";

export function calculateTotalGripMultiplier(
  p: PlayerObject,
  disc: DiscPropertiesObject,
  playerInfo: PlayerInfo,
  effectiveSlipstream: number,
  currentTime: number,
  room: RoomObject,
  hasVscSpeedPenalty = vsc,
) {
  const norm = Math.hypot(disc.xspeed, disc.yspeed);

  const isUsingERS = disc.damping === 0.986 || disc.damping === 0.9905;
  const isIncoherentErs = playerInfo.kers <= 0 && isUsingERS;

  let gripMultiplier = calculateGripMultiplierForConditions(
    p,
    playerInfo.tires,
    playerInfo.wear,
    norm,
    disc,
    effectiveSlipstream,
    isIncoherentErs,
    isUsingERS,
    room,
    hasVscSpeedPenalty,
  );

  if (gripMultiplier == null) {
    return 0;
  }

  if (
    !isWECModeEnabled() &&
    playerInfo.cutPenaltyEndTime && 
    playerInfo.cutPenaltyMultiplier &&
    currentTime <= playerInfo.cutPenaltyEndTime
  ) {
    gripMultiplier *= playerInfo.cutPenaltyMultiplier;
  }

  if (playerInfo.isManagingTyres) {
    gripMultiplier -= constants.MANAGE_TYRES_PENALTY;
  }
  if (playerInfo.isTyreBlowed) {
    gripMultiplier -= constants.TYRES_BLOWED;
  }
  if (isCrashWallSlowdownActive(p.id)) {
    gripMultiplier -= constants.CRASH_WALL_SLOWDOWN_PENALTY;
  }

  const carDamage = Math.max(0, Math.min(100, playerInfo.carDamage ?? 0));
  if (carDamage > 0) {
    const damageRatio = carDamage / 100;
    gripMultiplier -=
      Math.pow(damageRatio, constants.DAMAGE_PENALTY_EXPONENT) *
      constants.TOTAL_DAMAGE_PENALTY;
  }

  return gripMultiplier;
}
