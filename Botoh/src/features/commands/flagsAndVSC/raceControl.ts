export enum RaceControlState {
  GreenFlag = "green",
  YellowFlag = "yellow",
  RedFlag = "red",
  BlueFlag = "blue",
  BlackFlag = "black",
  VirtualSafetyCar = "vsc",
  SafetyCar = "sc",
}

export type FlagState =
  | RaceControlState.GreenFlag
  | RaceControlState.YellowFlag
  | RaceControlState.RedFlag
  | RaceControlState.BlueFlag
  | RaceControlState.BlackFlag;

export type NeutralizationState =
  | RaceControlState.VirtualSafetyCar
  | RaceControlState.SafetyCar;

export type FlagCommandArg = FlagState | "reset";

const FLAG_STATES = new Set<FlagState>([
  RaceControlState.GreenFlag,
  RaceControlState.YellowFlag,
  RaceControlState.RedFlag,
  RaceControlState.BlueFlag,
  RaceControlState.BlackFlag,
]);

export interface RaceControlSnapshot {
  flag: FlagState;
  neutralization: NeutralizationState | null;
}

const raceControlState: RaceControlSnapshot = {
  flag: RaceControlState.GreenFlag,
  neutralization: null,
};

const incidentDrivers = new Set<number>();
const speedPenaltyOverrides = new Map<number, boolean>();

export function isRaceControlSpeedPenaltyActive(): boolean {
  return raceControlState.flag === RaceControlState.YellowFlag ||
    raceControlState.neutralization !== null;
}

export function registerIncidentDriver(playerId: number): void {
  incidentDrivers.add(playerId);
}

export function setRaceControlSpeedPenalty(playerId: number, enabled: boolean): void {
  speedPenaltyOverrides.set(playerId, enabled);
}

export function shouldApplyRaceControlSpeedPenalty(playerId: number, isLapped: boolean): boolean {
  return speedPenaltyOverrides.get(playerId) ?? (!incidentDrivers.has(playerId) && !isLapped);
}

function clearSpeedPenaltyOverrides(): void {
  incidentDrivers.clear();
  speedPenaltyOverrides.clear();
}

export function getRaceControlState(): Readonly<RaceControlSnapshot> {
  return raceControlState;
}

export function setFlagState(flag: FlagState): void {
  raceControlState.flag = flag;
  if (!isRaceControlSpeedPenaltyActive()) clearSpeedPenaltyOverrides();
}

export function setNeutralizationState(
  neutralization: NeutralizationState | null
): void {
  raceControlState.neutralization = neutralization;
  if (!isRaceControlSpeedPenaltyActive()) clearSpeedPenaltyOverrides();
}

export function resetRaceControlState(): void {
  raceControlState.flag = RaceControlState.GreenFlag;
  raceControlState.neutralization = null;
  clearSpeedPenaltyOverrides();
}

export function isFlagState(value: string): value is FlagState {
  return FLAG_STATES.has(value as FlagState);
}

export function isFlagCommandArg(value: string): value is FlagCommandArg {
  return value === "reset" || isFlagState(value);
}
