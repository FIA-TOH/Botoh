export let vsc = false;
export let vscStartTime: number | undefined;
export let vscDuration: number | undefined;
export let vscAutoDeployed = false;
export let vscExtended = false;
export let vscTriggeredByPlayer: number | undefined;
let shouldRollSafetyCarAfterVSC = false;
import { clearPlayerAfkActivity, isPlayerMovingAtComeBackSpeed } from "../afk/afk";
import { Teams } from "../changeGameState/teams";
import { getEffectiveLeagueScuderiaId, playerList } from "../changePlayerState/playerList";
import {
  getRaceControlState,
  RaceControlState,
  registerIncidentDriver,
  setNeutralizationState,
} from "../commands/flagsAndVSC/raceControl";

export function changeVSC() {
  vsc = !vsc;
  if (getRaceControlState().neutralization !== RaceControlState.SafetyCar) {
    setNeutralizationState(vsc ? RaceControlState.VirtualSafetyCar : null);
  }
}

export function deployVSCAutomatically(room: any, playerId?: number) {
  if (vsc) return;
  
  vscDuration = 10 + Math.random() * 5;
  vscAutoDeployed = true;
  vscTriggeredByPlayer = playerId;
  shouldRollSafetyCarAfterVSC = false;
  
  const scores = room.getScores();
  if (scores) {
    vscStartTime = scores.time;
  }
  
  changeVSC();
  if (playerId !== undefined) registerIncidentDriver(playerId);

  const { resetAllAfkCounters } = require("../afk/afk");
  resetAllAfkCounters(room);
  
  const { sendYellowMessage } = require("../chat/chat");
  const { MESSAGES } = require("../chat/messages");
  sendYellowMessage(room, MESSAGES.VSC_DEPLOYED());
}

export function deployVSCForPlayerLeave(room: any) {
  if (vsc) return;

  vscDuration = 8 + Math.random() * 10;
  vscAutoDeployed = true;
  vscTriggeredByPlayer = undefined;
  shouldRollSafetyCarAfterVSC = true;

  const scores = room.getScores();
  if (scores) {
    vscStartTime = scores.time;
  }

  changeVSC();

  const { resetAllAfkCounters } = require("../afk/afk");
  resetAllAfkCounters(room);

  const { sendYellowMessage } = require("../chat/chat");
  const { MESSAGES } = require("../chat/messages");
  sendYellowMessage(room, MESSAGES.VSC_DEPLOYED());
}

export function clearVSCTriggerPlayer(playerId: number) {
  if (vscTriggeredByPlayer === playerId) {
    vscTriggeredByPlayer = undefined;
  }
}

export function isPitStopBlockedByVSCForPlayer(playerId: number): boolean {
  if (!vsc || vscTriggeredByPlayer === undefined) return false;

  const triggeringScuderiaId = getEffectiveLeagueScuderiaId(
    playerList[vscTriggeredByPlayer],
  );
  const playerScuderiaId = getEffectiveLeagueScuderiaId(playerList[playerId]);

  return (
    triggeringScuderiaId !== null &&
    playerScuderiaId !== null &&
    playerScuderiaId === triggeringScuderiaId
  );
}

export function checkVSCDuration(room: any) {
  if (!vsc || !vscAutoDeployed || vscStartTime === undefined || vscDuration === undefined) {
    return;
  }
  
  const scores = room.getScores();
  if (!scores) return;
  
  const elapsedTime = scores.time - vscStartTime;
  
  if (elapsedTime >= vscDuration) {
    if (vscTriggeredByPlayer !== undefined) {
      const triggeredPlayer = room
        .getPlayerList()
        .find((player: PlayerObject) => player.id === vscTriggeredByPlayer);

      if (
        triggeredPlayer?.team === Teams.RUNNERS &&
        !isPlayerMovingAtComeBackSpeed(vscTriggeredByPlayer, room)
      ) {
        room.setPlayerTeam(vscTriggeredByPlayer, Teams.SPECTATORS);
      }
      clearPlayerAfkActivity(vscTriggeredByPlayer);
    }
    
    const shouldDeploySafetyCar =
      shouldRollSafetyCarAfterVSC && Math.random() < 0.25;

    changeVSC();

    if (shouldDeploySafetyCar) {
      const { handleSCCommand } = require("../commands/flagsAndVSC/handleSCCommand");
      handleSCCommand(undefined, ["on"], room, vscTriggeredByPlayer);
    } else {
      const { sendGreenMessage } = require("../chat/chat");
      const { MESSAGES } = require("../chat/messages");
      sendGreenMessage(room, MESSAGES.GREEN_FLAG());
      sendGreenMessage(room, MESSAGES.GREEN_FLAG_TWO());
    }

    const { resetAllAfkCounters } = require("../afk/afk");
    resetAllAfkCounters(room);
    
    vscAutoDeployed = false;
    vscStartTime = undefined;
    vscDuration = undefined;
    vscExtended = false;
    vscTriggeredByPlayer = undefined;
    shouldRollSafetyCarAfterVSC = false;
  }
}

export function extendVSCDuration() {
  if (!vsc || vscExtended) return;
  
  vscExtended = true;
  vscDuration = (vscDuration || 0) + 20;
}

export function resetVSCState() {
  vsc = false;
  setNeutralizationState(null);
  vscAutoDeployed = false;
  vscStartTime = undefined;
  vscDuration = undefined;
  vscExtended = false;
  vscTriggeredByPlayer = undefined;
  shouldRollSafetyCarAfterVSC = false;
}
