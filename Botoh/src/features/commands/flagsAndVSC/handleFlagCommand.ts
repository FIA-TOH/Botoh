import { Teams } from "../../changeGameState/teams";
import { handleAvatar, Situacions } from "../../changePlayerState/handleAvatar";
import {
  sendErrorMessage,
  sendGreenMessage,
  sendYellowMessage,
  sendRedMessage,
  sendBlueMessage,
  sendBlackMessage,
  COLORS,
} from "../../chat/chat";
import { MESSAGES } from "../../chat/messages";
import { clearDebris } from "../../debris/clearDebris";
import { clearAllAfkActivities } from "../../afk/afk";
import { getPlayerAndDiscs } from "../../playerFeatures/getPlayerAndDiscs";
import { vsc, changeVSC } from "../../safetyCar/vsc";
import { isSCActive } from "./handleSCCommand";
import { handleSpeedPenaltyCommand } from "./handleSpeedPenaltyCommand";
import {
  getRaceControlState,
  isFlagCommandArg,
  RaceControlState,
  registerIncidentDriver,
  resetRaceControlState,
  setFlagState,
} from "./raceControl";

import { getRunningPlayers } from "../../utils";
import {
  handlePresentationLapCommand,
  presentationLap,
} from "../gameState/handlePresentationLapCommand";

export function handleFlagCommand(
  byPlayer?: PlayerObject,
  args?: string[],
  room?: RoomObject
) {
  if (!room || !args) {
    return;
  }
  if (byPlayer && !byPlayer.admin) {
    sendErrorMessage(room, MESSAGES.NON_EXISTENT_COMMAND(), byPlayer.id);
    return;
  }

  if (byPlayer && !args[0]) {
    room.sendAnnouncement(
      "Correct use !flag color [playerName]",
      byPlayer.id,
      COLORS.RED
    );
    return false;
  }

  const flagChoosen = args[0]?.toLowerCase();
  if (flagChoosen === "penalty" && byPlayer) {
    handleSpeedPenaltyCommand(byPlayer, args.slice(1), room, "!flag");
    return;
  }
  if (!isFlagCommandArg(flagChoosen)) {
    if (byPlayer) {
      sendErrorMessage(room, MESSAGES.NON_EXISTENT_COMMAND(), byPlayer.id);
    }
    return;
  }

  const playerChoosen = args[1];
  let playerNumero: number | undefined;

  if (!isNaN(Number(playerChoosen))) {
    playerNumero = Number(playerChoosen);
  }

  const playersAndDiscs = getPlayerAndDiscs(room);
  let playerEscolhido: { p: PlayerObject; disc: DiscPropertiesObject }[] = [];
  const players = getRunningPlayers(playersAndDiscs);
  if (playerNumero !== undefined) {
    playerEscolhido = players.filter((p) => p.p.id === playerNumero);
  }

  if (flagChoosen === "reset") {
    if (vsc === true) {
      changeVSC();
    }
    clearAllAfkActivities();
    if (presentationLap === true) {
      handlePresentationLapCommand(undefined, ["off"], room);
    }
    resetRaceControlState();
  } else if (
    flagChoosen === "green" &&
    (
      getRaceControlState().flag !== RaceControlState.GreenFlag ||
      vsc === true ||
      presentationLap === true ||
      isSCActive()
    )
  ) {
    if (vsc === true) {
      changeVSC();
    }
    clearAllAfkActivities();
    if (presentationLap === true) {
      handlePresentationLapCommand(undefined, ["off"], room);
    }
    
    const { handleSCCommand } = require("./handleSCCommand");
    if (isSCActive()) {
      handleSCCommand(undefined, ["off"], room);
    }
    
    setFlagState(RaceControlState.GreenFlag);
    sendGreenMessage(room, MESSAGES.GREEN_FLAG());
    sendGreenMessage(room, MESSAGES.GREEN_FLAG_TWO());
    clearDebris(room);

    players.forEach((player) => {
      handleAvatar(Situacions.Flag, player.p, room, undefined, ["🟩"], [5000]);
    });
  } else if (flagChoosen === "yellow" && !isSCActive()) {
    if (playerChoosen !== undefined && (!/^\d+$/.test(playerChoosen) || playerEscolhido.length === 0)) {
      if (byPlayer) sendErrorMessage(room, MESSAGES.RACE_CONTROL_NO_TARGETS(), byPlayer.id);
      return;
    }
    setFlagState(RaceControlState.YellowFlag);
    if (playerNumero !== undefined) registerIncidentDriver(playerNumero);

    sendYellowMessage(room, MESSAGES.YELLOW_FLAG());
    sendYellowMessage(room, MESSAGES.YELLOW_FLAG_TWO());

    players.forEach((player) => {
      handleAvatar(Situacions.Flag, player.p, room, undefined, ["🟨"], [5000]);
    });
  } else if (flagChoosen === "red") {
    setFlagState(RaceControlState.RedFlag);

    sendRedMessage(room, MESSAGES.RED_FLAG());
    sendRedMessage(room, MESSAGES.RED_FLAG_TWO());

    players.forEach((player) => {
      handleAvatar(Situacions.Flag, player.p, room, undefined, ["🟥"], [5000]);
    });
  } else if (flagChoosen === "blue") {
    if (byPlayer && !playerChoosen) {
      room.sendAnnouncement("Choose a player.", byPlayer.id, COLORS.YELLOW);
      return;
    }
    if (byPlayer && playerEscolhido?.length === 0) {
      room.sendAnnouncement("Choose a valid player.", byPlayer.id, COLORS.RED);
      return;
    }
    setFlagState(RaceControlState.BlueFlag);

    sendBlueMessage(room, MESSAGES.BLUE_FLAG(playerEscolhido[0].p.name));

    sendBlueMessage(
      room,
      MESSAGES.BLUE_FLAG_TO(playerEscolhido[0].p.name),
      playerEscolhido[0].p.id
    );

    handleAvatar(
      Situacions.Flag,
      playerEscolhido[0].p,
      room,
      undefined,
      ["🟦"],
      [5000]
    );
  } else if (flagChoosen === "black") {
    if (byPlayer && !playerChoosen) {
      room.sendAnnouncement("Choose a player.", byPlayer.id, COLORS.YELLOW);
      return;
    }
    if (byPlayer && (playerEscolhido?.length === 0 || !playerEscolhido)) {
      room.sendAnnouncement("Choose a valid player.", byPlayer.id, COLORS.RED);
      return;
    }
    setFlagState(RaceControlState.BlackFlag);

    sendBlackMessage(room, MESSAGES.BLACK_FLAG(playerEscolhido[0].p.name));
    sendBlackMessage(
      room,
      MESSAGES.BLACK_FLAG_TWO(playerEscolhido[0].p.name),
      playerEscolhido[0].p.id
    );

    room.setPlayerTeam(playerEscolhido[0].p.id, Teams.SPECTATORS);

    handleAvatar(
      Situacions.Flag,
      playerEscolhido[0].p,
      room,
      undefined,
      ["⬛"],
      [5000]
    );
  }
}
