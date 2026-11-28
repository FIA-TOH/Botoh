import { playerList } from "../../changePlayerState/playerList";
import { sendErrorMessage, sendSuccessMessage } from "../../chat/chat";
import { MESSAGES } from "../../chat/messages";
import { isRaceControlSpeedPenaltyActive, setRaceControlSpeedPenalty } from "./raceControl";

export function handleSpeedPenaltyCommand(
  byPlayer: PlayerObject,
  args: string[],
  room: RoomObject,
  command: "!flag" | "!sc",
) {
  if (!isRaceControlSpeedPenaltyActive()) {
    sendErrorMessage(room, MESSAGES.RACE_CONTROL_PENALTY_INACTIVE(), byPlayer.id);
    return;
  }

  const action = args[0]?.toLowerCase();
  const target = args[1]?.toLowerCase();
  const isCategory = target === "gt" || target === "hyper";
  if (args.length !== 2 || (action !== "on" && action !== "off") ||
      (!isCategory && !/^\d+$/.test(target ?? ""))) {
    sendErrorMessage(room, MESSAGES.RACE_CONTROL_PENALTY_USAGE(command), byPlayer.id);
    return;
  }

  const players = room.getPlayerList().filter(player =>
    isCategory ? playerList[player.id]?.category === target : player.id === Number(target),
  );
  if (players.length === 0) {
    sendErrorMessage(room, MESSAGES.RACE_CONTROL_NO_TARGETS(), byPlayer.id);
    return;
  }

  players.forEach(player => setRaceControlSpeedPenalty(player.id, action === "on"));
  sendSuccessMessage(room, MESSAGES.RACE_CONTROL_PENALTY_UPDATED(players.length), byPlayer.id);
}
