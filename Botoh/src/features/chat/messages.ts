import en_messages from "../../locales/messages/en.json";
import es_messages from "../../locales/messages/es.json";
import fr_messages from "../../locales/messages/fr.json";
import tr_messages from "../../locales/messages/tr.json";
import pt_messages from "../../locales/messages/pt.json";
import { playerList } from "../changePlayerState/playerList";
import { DEFAULT_LANGUAGE, Language } from "./language";

export function getPlayerLanguage(playerID: number): Language {
  if (playerID === null) return DEFAULT_LANGUAGE;
  if (!playerList[playerID]) return DEFAULT_LANGUAGE;
  return playerList[playerID].language;
}

export type LocalizedMessageFunction = {
  [key in Language]: string;
};

function replaceTemplateString(
  template: string,
  variables: Record<string, string>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, v) => variables[v] || "");
}

export const MESSAGES = {
  RACE_CONTROL_PENALTY_USAGE: (command: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.RACE_CONTROL_PENALTY_USAGE, { command }),
    pt: replaceTemplateString(pt_messages.RACE_CONTROL_PENALTY_USAGE, { command }),
    es: replaceTemplateString(es_messages.RACE_CONTROL_PENALTY_USAGE, { command }),
    fr: replaceTemplateString(fr_messages.RACE_CONTROL_PENALTY_USAGE, { command }),
    tr: replaceTemplateString(tr_messages.RACE_CONTROL_PENALTY_USAGE, { command }),
  }),
  RACE_CONTROL_PENALTY_INACTIVE: (): LocalizedMessageFunction => ({
    en: en_messages.RACE_CONTROL_PENALTY_INACTIVE,
    pt: pt_messages.RACE_CONTROL_PENALTY_INACTIVE,
    es: es_messages.RACE_CONTROL_PENALTY_INACTIVE,
    fr: fr_messages.RACE_CONTROL_PENALTY_INACTIVE,
    tr: tr_messages.RACE_CONTROL_PENALTY_INACTIVE,
  }),
  RACE_CONTROL_NO_TARGETS: (): LocalizedMessageFunction => ({
    en: en_messages.RACE_CONTROL_NO_TARGETS,
    pt: pt_messages.RACE_CONTROL_NO_TARGETS,
    es: es_messages.RACE_CONTROL_NO_TARGETS,
    fr: fr_messages.RACE_CONTROL_NO_TARGETS,
    tr: tr_messages.RACE_CONTROL_NO_TARGETS,
  }),
  RACE_CONTROL_PENALTY_UPDATED: (count: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.RACE_CONTROL_PENALTY_UPDATED, { count: String(count) }),
    pt: replaceTemplateString(pt_messages.RACE_CONTROL_PENALTY_UPDATED, { count: String(count) }),
    es: replaceTemplateString(es_messages.RACE_CONTROL_PENALTY_UPDATED, { count: String(count) }),
    fr: replaceTemplateString(fr_messages.RACE_CONTROL_PENALTY_UPDATED, { count: String(count) }),
    tr: replaceTemplateString(tr_messages.RACE_CONTROL_PENALTY_UPDATED, { count: String(count) }),
  }),
  BANKING_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.BANKING_USAGE, es: es_messages.BANKING_USAGE,
    fr: fr_messages.BANKING_USAGE, tr: tr_messages.BANKING_USAGE, pt: pt_messages.BANKING_USAGE,
  }),
  BANKING_CONFIG_USAGE: (fields: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BANKING_CONFIG_USAGE, { fields }),
    es: replaceTemplateString(es_messages.BANKING_CONFIG_USAGE, { fields }),
    fr: replaceTemplateString(fr_messages.BANKING_CONFIG_USAGE, { fields }),
    tr: replaceTemplateString(tr_messages.BANKING_CONFIG_USAGE, { fields }),
    pt: replaceTemplateString(pt_messages.BANKING_CONFIG_USAGE, { fields }),
  }),
  BANKING_STATUS: (enabled: boolean, settings: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BANKING_STATUS, { state: enabled ? "on" : "off", settings }),
    es: replaceTemplateString(es_messages.BANKING_STATUS, { state: enabled ? "on" : "off", settings }),
    fr: replaceTemplateString(fr_messages.BANKING_STATUS, { state: enabled ? "on" : "off", settings }),
    tr: replaceTemplateString(tr_messages.BANKING_STATUS, { state: enabled ? "on" : "off", settings }),
    pt: replaceTemplateString(pt_messages.BANKING_STATUS, { state: enabled ? "on" : "off", settings }),
  }),
  WEC_TIME_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.WEC_TIME_USAGE, es: es_messages.WEC_TIME_USAGE,
    fr: fr_messages.WEC_TIME_USAGE, tr: tr_messages.WEC_TIME_USAGE, pt: pt_messages.WEC_TIME_USAGE,
  }),
  WEC_RACE_FORMAT: (seconds: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.WEC_RACE_FORMAT, { seconds: String(seconds), minutes: String(Math.floor(seconds / 60)), remainder: String(seconds % 60) }),
    es: replaceTemplateString(es_messages.WEC_RACE_FORMAT, { seconds: String(seconds), minutes: String(Math.floor(seconds / 60)), remainder: String(seconds % 60) }),
    fr: replaceTemplateString(fr_messages.WEC_RACE_FORMAT, { seconds: String(seconds), minutes: String(Math.floor(seconds / 60)), remainder: String(seconds % 60) }),
    tr: replaceTemplateString(tr_messages.WEC_RACE_FORMAT, { seconds: String(seconds), minutes: String(Math.floor(seconds / 60)), remainder: String(seconds % 60) }),
    pt: replaceTemplateString(pt_messages.WEC_RACE_FORMAT, { seconds: String(seconds), minutes: String(Math.floor(seconds / 60)), remainder: String(seconds % 60) }),
  }),
  WEC_24_HOURS_COMPLETED: (): LocalizedMessageFunction => ({
    en: en_messages.WEC_24_HOURS_COMPLETED,
    es: es_messages.WEC_24_HOURS_COMPLETED,
    fr: fr_messages.WEC_24_HOURS_COMPLETED,
    tr: tr_messages.WEC_24_HOURS_COMPLETED,
    pt: pt_messages.WEC_24_HOURS_COMPLETED,
  }),
  WEC_FINAL_LAP: (playerName: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.WEC_FINAL_LAP, { playerName }),
    es: replaceTemplateString(es_messages.WEC_FINAL_LAP, { playerName }),
    fr: replaceTemplateString(fr_messages.WEC_FINAL_LAP, { playerName }),
    tr: replaceTemplateString(tr_messages.WEC_FINAL_LAP, { playerName }),
    pt: replaceTemplateString(pt_messages.WEC_FINAL_LAP, { playerName }),
  }),
  WEC_TIME_REMAINING: (minutes: number, seconds: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.WEC_TIME_REMAINING, { minutes: String(minutes), seconds: String(seconds) }),
    es: replaceTemplateString(es_messages.WEC_TIME_REMAINING, { minutes: String(minutes), seconds: String(seconds) }),
    fr: replaceTemplateString(fr_messages.WEC_TIME_REMAINING, { minutes: String(minutes), seconds: String(seconds) }),
    tr: replaceTemplateString(tr_messages.WEC_TIME_REMAINING, { minutes: String(minutes), seconds: String(seconds) }),
    pt: replaceTemplateString(pt_messages.WEC_TIME_REMAINING, { minutes: String(minutes), seconds: String(seconds) }),
  }),
  CATEGORY_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.CATEGORY_USAGE,
    es: es_messages.CATEGORY_USAGE,
    fr: fr_messages.CATEGORY_USAGE,
    tr: tr_messages.CATEGORY_USAGE,
    pt: pt_messages.CATEGORY_USAGE,
  }),
  CATEGORY_WEC_ONLY: (): LocalizedMessageFunction => ({
    en: en_messages.CATEGORY_WEC_ONLY,
    es: es_messages.CATEGORY_WEC_ONLY,
    fr: fr_messages.CATEGORY_WEC_ONLY,
    tr: tr_messages.CATEGORY_WEC_ONLY,
    pt: pt_messages.CATEGORY_WEC_ONLY,
  }),
  CATEGORY_CLEARED: (): LocalizedMessageFunction => ({
    en: en_messages.CATEGORY_CLEARED,
    es: es_messages.CATEGORY_CLEARED,
    fr: fr_messages.CATEGORY_CLEARED,
    tr: tr_messages.CATEGORY_CLEARED,
    pt: pt_messages.CATEGORY_CLEARED,
  }),
  CATEGORY_DEFINED: (category: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CATEGORY_DEFINED, { category }),
    es: replaceTemplateString(es_messages.CATEGORY_DEFINED, { category }),
    fr: replaceTemplateString(fr_messages.CATEGORY_DEFINED, { category }),
    tr: replaceTemplateString(tr_messages.CATEGORY_DEFINED, { category }),
    pt: replaceTemplateString(pt_messages.CATEGORY_DEFINED, { category }),
  }),
  CHANGE_MAP_SUCCESS: (mapName: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CHANGE_MAP_SUCCESS, {
      mapName: mapName,
    }),
    es: replaceTemplateString(es_messages.CHANGE_MAP_SUCCESS, {
      mapName: mapName,
    }),
    fr: replaceTemplateString(fr_messages.CHANGE_MAP_SUCCESS, {
      mapName: mapName,
    }),
    tr: replaceTemplateString(tr_messages.CHANGE_MAP_SUCCESS, {
      mapName: mapName,
    }),
    pt: replaceTemplateString(pt_messages.CHANGE_MAP_SUCCESS, {
      mapName: mapName,
    }),
  }),
  CHANGE_MAP_FAILURE: (): LocalizedMessageFunction => ({
    en: en_messages.CHANGE_MAP_FAILURE,
    es: es_messages.CHANGE_MAP_FAILURE,
    fr: fr_messages.CHANGE_MAP_FAILURE,
    tr: tr_messages.CHANGE_MAP_FAILURE,
    pt: pt_messages.CHANGE_MAP_FAILURE,
  }),
  BEST_TIME: (playerName: string, time: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BEST_TIME, {
      playerName: playerName,
      time: time,
    }),
    es: replaceTemplateString(es_messages.BEST_TIME, {
      playerName: playerName,
      time: time,
    }),
    fr: replaceTemplateString(fr_messages.BEST_TIME, {
      playerName: playerName,
      time: time,
    }),
    tr: replaceTemplateString(tr_messages.BEST_TIME, {
      playerName: playerName,
      time: time,
    }),
    pt: replaceTemplateString(pt_messages.BEST_TIME, {
      playerName: playerName,
      time: time,
    }),
  }),
  STARTING_TRAINING_LAP: (): LocalizedMessageFunction => ({
    en: en_messages.STARTING_TRAINING_LAP,
    es: es_messages.STARTING_TRAINING_LAP,
    fr: fr_messages.STARTING_TRAINING_LAP,
    tr: tr_messages.STARTING_TRAINING_LAP,
    pt: pt_messages.STARTING_TRAINING_LAP,
  }),
  TIME_TO_TRAIN: (): LocalizedMessageFunction => ({
    en: en_messages.TIME_TO_TRAIN,
    es: es_messages.TIME_TO_TRAIN,
    fr: fr_messages.TIME_TO_TRAIN,
    tr: tr_messages.TIME_TO_TRAIN,
    pt: pt_messages.TIME_TO_TRAIN,
  }),
  TIRES_PERCENTAGE: (percentage: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TIRES_PERCENTAGE, {
      percentage: percentage,
    }),
    es: replaceTemplateString(es_messages.TIRES_PERCENTAGE, {
      percentage: percentage,
    }),
    fr: replaceTemplateString(fr_messages.TIRES_PERCENTAGE, {
      percentage: percentage,
    }),
    tr: replaceTemplateString(tr_messages.TIRES_PERCENTAGE, {
      percentage: percentage,
    }),
    pt: replaceTemplateString(pt_messages.TIRES_PERCENTAGE, {
      percentage: percentage,
    }),
  }),
  RR_ENABLED: (): LocalizedMessageFunction => ({
    en: en_messages.RR_ENABLED,
    es: es_messages.RR_ENABLED,
    fr: fr_messages.RR_ENABLED,
    tr: tr_messages.RR_ENABLED,
    pt: pt_messages.RR_ENABLED,
  }),
  RR_DISABLED: (): LocalizedMessageFunction => ({
    en: en_messages.RR_DISABLED,
    es: es_messages.RR_DISABLED,
    fr: fr_messages.RR_DISABLED,
    tr: tr_messages.RR_DISABLED,
    pt: pt_messages.RR_DISABLED,
  }),
  TYRES_DISABLED: (): LocalizedMessageFunction => ({
    en: en_messages.TYRES_DISABLED,
    es: es_messages.TYRES_DISABLED,
    fr: fr_messages.TYRES_DISABLED,
    tr: tr_messages.TYRES_DISABLED,
    pt: pt_messages.TYRES_DISABLED,
  }),
  ADMIN_ALREADY_IN_ROOM: (): LocalizedMessageFunction => ({
    en: en_messages.ADMIN_ALREADY_IN_ROOM,
    es: es_messages.ADMIN_ALREADY_IN_ROOM,
    fr: fr_messages.ADMIN_ALREADY_IN_ROOM,
    tr: tr_messages.ADMIN_ALREADY_IN_ROOM,
    pt: pt_messages.ADMIN_ALREADY_IN_ROOM,
  }),
  ADMIN_ONLY: (): LocalizedMessageFunction => ({
    en: en_messages.ADMIN_ONLY,
    es: es_messages.ADMIN_ONLY,
    fr: fr_messages.ADMIN_ONLY,
    tr: tr_messages.ADMIN_ONLY,
    pt: pt_messages.ADMIN_ONLY,
  }),
  CONFIG_MISSING_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.CONFIG_MISSING_ARGUMENT,
    es: es_messages.CONFIG_MISSING_ARGUMENT,
    fr: fr_messages.CONFIG_MISSING_ARGUMENT,
    tr: tr_messages.CONFIG_MISSING_ARGUMENT,
    pt: pt_messages.CONFIG_MISSING_ARGUMENT,
  }),
  CONFIG_INVALID_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.CONFIG_INVALID_ARGUMENT,
    es: es_messages.CONFIG_INVALID_ARGUMENT,
    fr: fr_messages.CONFIG_INVALID_ARGUMENT,
    tr: tr_messages.CONFIG_INVALID_ARGUMENT,
    pt: pt_messages.CONFIG_INVALID_ARGUMENT,
  }),
  CONFIG_SUCCESS: (configType: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CONFIG_SUCCESS, {
      configType: configType,
    }),
    es: replaceTemplateString(es_messages.CONFIG_SUCCESS, {
      configType: configType,
    }),
    fr: replaceTemplateString(fr_messages.CONFIG_SUCCESS, {
      configType: configType,
    }),
    tr: replaceTemplateString(tr_messages.CONFIG_SUCCESS, {
      configType: configType,
    }),
    pt: replaceTemplateString(pt_messages.CONFIG_SUCCESS, {
      configType: configType,
    }),
  }),
  EVENT_MISSING_ARGUMENT: (events: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.EVENT_MISSING_ARGUMENT, { events }),
    es: replaceTemplateString(es_messages.EVENT_MISSING_ARGUMENT, { events }),
    fr: replaceTemplateString(fr_messages.EVENT_MISSING_ARGUMENT, { events }),
    tr: replaceTemplateString(tr_messages.EVENT_MISSING_ARGUMENT, { events }),
    pt: replaceTemplateString(pt_messages.EVENT_MISSING_ARGUMENT, { events }),
  }),
  EVENT_INVALID_ARGUMENT: (
    eventName: string,
    events: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.EVENT_INVALID_ARGUMENT, {
      eventName,
      events,
    }),
    es: replaceTemplateString(es_messages.EVENT_INVALID_ARGUMENT, {
      eventName,
      events,
    }),
    fr: replaceTemplateString(fr_messages.EVENT_INVALID_ARGUMENT, {
      eventName,
      events,
    }),
    tr: replaceTemplateString(tr_messages.EVENT_INVALID_ARGUMENT, {
      eventName,
      events,
    }),
    pt: replaceTemplateString(pt_messages.EVENT_INVALID_ARGUMENT, {
      eventName,
      events,
    }),
  }),
  EVENT_SUCCESS: (eventName: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.EVENT_SUCCESS, { eventName }),
    es: replaceTemplateString(es_messages.EVENT_SUCCESS, { eventName }),
    fr: replaceTemplateString(fr_messages.EVENT_SUCCESS, { eventName }),
    tr: replaceTemplateString(tr_messages.EVENT_SUCCESS, { eventName }),
    pt: replaceTemplateString(pt_messages.EVENT_SUCCESS, { eventName }),
  }),
  BLUE_FLAGS_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.BLUE_FLAGS_USAGE,
    es: es_messages.BLUE_FLAGS_USAGE,
    fr: fr_messages.BLUE_FLAGS_USAGE,
    tr: tr_messages.BLUE_FLAGS_USAGE,
    pt: pt_messages.BLUE_FLAGS_USAGE,
  }),
  BLUE_FLAGS_SUCCESS: (enabled: boolean): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BLUE_FLAGS_SUCCESS, {
      enabled: enabled.toString(),
    }),
    es: replaceTemplateString(es_messages.BLUE_FLAGS_SUCCESS, {
      enabled: enabled.toString(),
    }),
    fr: replaceTemplateString(fr_messages.BLUE_FLAGS_SUCCESS, {
      enabled: enabled.toString(),
    }),
    tr: replaceTemplateString(tr_messages.BLUE_FLAGS_SUCCESS, {
      enabled: enabled.toString(),
    }),
    pt: replaceTemplateString(pt_messages.BLUE_FLAGS_SUCCESS, {
      enabled: enabled.toString(),
    }),
  }),
  TYRE_WEAR_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.TYRE_WEAR_USAGE,
    es: es_messages.TYRE_WEAR_USAGE,
    fr: fr_messages.TYRE_WEAR_USAGE,
    tr: tr_messages.TYRE_WEAR_USAGE,
    pt: pt_messages.TYRE_WEAR_USAGE,
  }),
  TYRE_WEAR_SUCCESS: (enabled: boolean): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRE_WEAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    es: replaceTemplateString(es_messages.TYRE_WEAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    fr: replaceTemplateString(fr_messages.TYRE_WEAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    tr: replaceTemplateString(tr_messages.TYRE_WEAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    pt: replaceTemplateString(pt_messages.TYRE_WEAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
  }),
  TEAM_COMMAND_CONFIG_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.TEAM_COMMAND_CONFIG_USAGE,
    es: es_messages.TEAM_COMMAND_CONFIG_USAGE,
    fr: fr_messages.TEAM_COMMAND_CONFIG_USAGE,
    tr: tr_messages.TEAM_COMMAND_CONFIG_USAGE,
    pt: pt_messages.TEAM_COMMAND_CONFIG_USAGE,
  }),
  TEAM_COMMAND_CONFIG_SUCCESS: (enabled: boolean): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TEAM_COMMAND_CONFIG_SUCCESS, {
      enabled: enabled.toString(),
    }),
    es: replaceTemplateString(es_messages.TEAM_COMMAND_CONFIG_SUCCESS, {
      enabled: enabled.toString(),
    }),
    fr: replaceTemplateString(fr_messages.TEAM_COMMAND_CONFIG_SUCCESS, {
      enabled: enabled.toString(),
    }),
    tr: replaceTemplateString(tr_messages.TEAM_COMMAND_CONFIG_SUCCESS, {
      enabled: enabled.toString(),
    }),
    pt: replaceTemplateString(pt_messages.TEAM_COMMAND_CONFIG_SUCCESS, {
      enabled: enabled.toString(),
    }),
  }),
  PIT_MISSING_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.PIT_MISSING_ARGUMENT,
    es: es_messages.PIT_MISSING_ARGUMENT,
    fr: fr_messages.PIT_MISSING_ARGUMENT,
    tr: tr_messages.PIT_MISSING_ARGUMENT,
    pt: pt_messages.PIT_MISSING_ARGUMENT,
  }),
  PIT_INVALID_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.PIT_INVALID_ARGUMENT,
    es: es_messages.PIT_INVALID_ARGUMENT,
    fr: fr_messages.PIT_INVALID_ARGUMENT,
    tr: tr_messages.PIT_INVALID_ARGUMENT,
    pt: pt_messages.PIT_INVALID_ARGUMENT,
  }),
  PIT_SUCCESS: (pitType: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.PIT_SUCCESS, {
      pitType: pitType,
    }),
    es: replaceTemplateString(es_messages.PIT_SUCCESS, {
      pitType: pitType,
    }),
    fr: replaceTemplateString(fr_messages.PIT_SUCCESS, {
      pitType: pitType,
    }),
    tr: replaceTemplateString(tr_messages.PIT_SUCCESS, {
      pitType: pitType,
    }),
    pt: replaceTemplateString(pt_messages.PIT_SUCCESS, {
      pitType: pitType,
    }),
  }),
  SCUDERIA_AVATAR_MISSING_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.SCUDERIA_AVATAR_MISSING_ARGUMENT,
    es: es_messages.SCUDERIA_AVATAR_MISSING_ARGUMENT,
    fr: fr_messages.SCUDERIA_AVATAR_MISSING_ARGUMENT,
    tr: tr_messages.SCUDERIA_AVATAR_MISSING_ARGUMENT,
    pt: pt_messages.SCUDERIA_AVATAR_MISSING_ARGUMENT,
  }),
  SCUDERIA_AVATAR_INVALID_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.SCUDERIA_AVATAR_INVALID_ARGUMENT,
    es: es_messages.SCUDERIA_AVATAR_INVALID_ARGUMENT,
    fr: fr_messages.SCUDERIA_AVATAR_INVALID_ARGUMENT,
    tr: tr_messages.SCUDERIA_AVATAR_INVALID_ARGUMENT,
    pt: pt_messages.SCUDERIA_AVATAR_INVALID_ARGUMENT,
  }),
  SCUDERIA_AVATAR_SUCCESS: (enabled: boolean): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.SCUDERIA_AVATAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    es: replaceTemplateString(es_messages.SCUDERIA_AVATAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    fr: replaceTemplateString(fr_messages.SCUDERIA_AVATAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    tr: replaceTemplateString(tr_messages.SCUDERIA_AVATAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
    pt: replaceTemplateString(pt_messages.SCUDERIA_AVATAR_SUCCESS, {
      enabled: enabled.toString(),
    }),
  }),
  AVAILABLE_COMMANDS: (): LocalizedMessageFunction => ({
    en: en_messages.AVAILABLE_COMMANDS,
    es: es_messages.AVAILABLE_COMMANDS,
    fr: fr_messages.AVAILABLE_COMMANDS,
    tr: tr_messages.AVAILABLE_COMMANDS,
    pt: pt_messages.AVAILABLE_COMMANDS,
  }),
  NON_ADMIN_COMMANDS: (): LocalizedMessageFunction => ({
    en: en_messages.NON_ADMIN_COMMANDS,
    es: es_messages.NON_ADMIN_COMMANDS,
    fr: fr_messages.NON_ADMIN_COMMANDS,
    tr: tr_messages.NON_ADMIN_COMMANDS,
    pt: pt_messages.NON_ADMIN_COMMANDS,
  }),
  LAPS_ON_CURRENT_TIRE: (currentLaps: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LAPS_ON_CURRENT_TIRE, {
      currentLaps: currentLaps.toString(),
    }),
    es: replaceTemplateString(es_messages.LAPS_ON_CURRENT_TIRE, {
      currentLaps: currentLaps.toString(),
    }),
    fr: replaceTemplateString(fr_messages.LAPS_ON_CURRENT_TIRE, {
      currentLaps: currentLaps.toString(),
    }),
    tr: replaceTemplateString(tr_messages.LAPS_ON_CURRENT_TIRE, {
      currentLaps: currentLaps.toString(),
    }),
    pt: replaceTemplateString(pt_messages.LAPS_ON_CURRENT_TIRE, {
      currentLaps: currentLaps.toString(),
    }),
  }),
  WEAR_ON_CURRENT_TIRE: (
    remainingPercentage: number,
  ): LocalizedMessageFunction => {
    if (remainingPercentage <= 0) {
      return {
        en: en_messages.FLAT_TYRE,
        es: es_messages.FLAT_TYRE,
        fr: fr_messages.FLAT_TYRE,
        tr: tr_messages.FLAT_TYRE,
        pt: pt_messages.FLAT_TYRE,
      };
    } else if (remainingPercentage <= 5) {
      return {
        en: en_messages.FIVE_PERCENTAGE_TYRES,
        es: es_messages.FIVE_PERCENTAGE_TYRES,
        fr: fr_messages.FIVE_PERCENTAGE_TYRES,
        tr: tr_messages.FIVE_PERCENTAGE_TYRES,
        pt: pt_messages.FIVE_PERCENTAGE_TYRES,
      };
    } else if (remainingPercentage <= 10) {
      return {
        en: en_messages.TEN_PERCENTAGE_TYRES,
        es: es_messages.TEN_PERCENTAGE_TYRES,
        fr: fr_messages.TEN_PERCENTAGE_TYRES,
        tr: tr_messages.TEN_PERCENTAGE_TYRES,
        pt: pt_messages.TEN_PERCENTAGE_TYRES,
      };
    } else if (remainingPercentage <= 25) {
      return {
        en: en_messages.TWENTYFIVE_PERCENTAGE_TYRES,
        es: es_messages.TWENTYFIVE_PERCENTAGE_TYRES,
        fr: fr_messages.TWENTYFIVE_PERCENTAGE_TYRES,
        tr: tr_messages.TWENTYFIVE_PERCENTAGE_TYRES,
        pt: pt_messages.TWENTYFIVE_PERCENTAGE_TYRES,
      };
    } else if (remainingPercentage <= 40) {
      return {
        en: en_messages.FOURTHY_PERCENTAGE_TYRES,
        es: es_messages.FOURTHY_PERCENTAGE_TYRES,
        fr: fr_messages.FOURTHY_PERCENTAGE_TYRES,
        tr: tr_messages.FOURTHY_PERCENTAGE_TYRES,
        pt: pt_messages.FOURTHY_PERCENTAGE_TYRES,
      };
    } else if (remainingPercentage <= 60) {
      return {
        en: en_messages.SIXTHY_PERCENTAGE_TYRES,
        es: es_messages.SIXTHY_PERCENTAGE_TYRES,
        fr: fr_messages.SIXTHY_PERCENTAGE_TYRES,
        tr: tr_messages.SIXTHY_PERCENTAGE_TYRES,
        pt: pt_messages.SIXTHY_PERCENTAGE_TYRES,
      };
    } else if (remainingPercentage <= 75) {
      return {
        en: en_messages.SEVENTY_PERCENTAGE_TYRES,
        es: es_messages.SEVENTY_PERCENTAGE_TYRES,
        fr: fr_messages.SEVENTY_PERCENTAGE_TYRES,
        tr: tr_messages.SEVENTY_PERCENTAGE_TYRES,
        pt: pt_messages.SEVENTY_PERCENTAGE_TYRES,
      };
    } else if (remainingPercentage <= 90) {
      return {
        en: en_messages.HEATED_TYRES,
        es: es_messages.HEATED_TYRES,
        fr: fr_messages.HEATED_TYRES,
        tr: tr_messages.HEATED_TYRES,
        pt: pt_messages.HEATED_TYRES,
      };
    }
    return {
      en: "Unknown tyre status.",
      es: "Estado de neumáticos desconocido.",
      fr: "État des pneus inconnu.",
      tr: "Lastik durumu bilinmiyor.",
      pt: "Pneu desconhecido",
    };
  },

  BOX_BOX_BOX: (): LocalizedMessageFunction => ({
    en: en_messages.BOX_BOX_BOX,
    es: es_messages.BOX_BOX_BOX,
    fr: fr_messages.BOX_BOX_BOX,
    tr: tr_messages.BOX_BOX_BOX,
    pt: pt_messages.BOX_BOX_BOX,
  }),
  BLOWN_OUT_TIRES: (): LocalizedMessageFunction => ({
    en: en_messages.BLOWN_OUT_TIRES,
    es: es_messages.BLOWN_OUT_TIRES,
    fr: fr_messages.BLOWN_OUT_TIRES,
    tr: tr_messages.BLOWN_OUT_TIRES,
    pt: pt_messages.BLOWN_OUT_TIRES,
  }),
  PUNCTURED_TYRE: (): LocalizedMessageFunction => ({
    en: en_messages.PUNCTURED_TYRE,
    es: es_messages.PUNCTURED_TYRE,
    fr: fr_messages.PUNCTURED_TYRE,
    tr: tr_messages.PUNCTURED_TYRE,
    pt: pt_messages.PUNCTURED_TYRE,
  }),
  NOW_SHOWING_TIRES: (): LocalizedMessageFunction => ({
    en: en_messages.NOW_SHOWING_TIRES,
    es: es_messages.NOW_SHOWING_TIRES,
    fr: fr_messages.NOW_SHOWING_TIRES,
    tr: tr_messages.NOW_SHOWING_TIRES,
    pt: pt_messages.NOW_SHOWING_TIRES,
  }),
  NOW_SHOWING_SPEED: (): LocalizedMessageFunction => ({
    en: en_messages.NOW_SHOWING_SPEED,
    es: es_messages.NOW_SHOWING_SPEED,
    fr: fr_messages.NOW_SHOWING_SPEED,
    tr: tr_messages.NOW_SHOWING_SPEED,
    pt: pt_messages.NOW_SHOWING_SPEED,
  }),
  NOW_SHOWING_AVATAR: (): LocalizedMessageFunction => ({
    en: en_messages.NOW_SHOWING_AVATAR,
    es: es_messages.NOW_SHOWING_AVATAR,
    fr: fr_messages.NOW_SHOWING_AVATAR,
    tr: tr_messages.NOW_SHOWING_AVATAR,
    pt: pt_messages.NOW_SHOWING_AVATAR,
  }),
  NOT_RUNNER: (): LocalizedMessageFunction => ({
    en: en_messages.NOT_RUNNER,
    es: es_messages.NOT_RUNNER,
    fr: fr_messages.NOT_RUNNER,
    tr: tr_messages.NOT_RUNNER,
    pt: pt_messages.NOT_RUNNER,
  }),
  NOT_IN_BOXES: (): LocalizedMessageFunction => ({
    en: en_messages.NOT_IN_BOXES,
    es: es_messages.NOT_IN_BOXES,
    fr: fr_messages.NOT_IN_BOXES,
    tr: tr_messages.NOT_IN_BOXES,
    pt: pt_messages.NOT_IN_BOXES,
  }),
  VSC_TEAM_PIT_STOP_BLOCKED: (): LocalizedMessageFunction => ({
    en: en_messages.VSC_TEAM_PIT_STOP_BLOCKED,
    es: es_messages.VSC_TEAM_PIT_STOP_BLOCKED,
    fr: fr_messages.VSC_TEAM_PIT_STOP_BLOCKED,
    tr: tr_messages.VSC_TEAM_PIT_STOP_BLOCKED,
    pt: pt_messages.VSC_TEAM_PIT_STOP_BLOCKED,
  }),
  PIT_REACTION_TOO_EARLY: (): LocalizedMessageFunction => ({
    en: en_messages.PIT_REACTION_TOO_EARLY,
    es: es_messages.PIT_REACTION_TOO_EARLY,
    fr: fr_messages.PIT_REACTION_TOO_EARLY,
    tr: tr_messages.PIT_REACTION_TOO_EARLY,
    pt: pt_messages.PIT_REACTION_TOO_EARLY,
  }),
  NOT_IMPLEMENTED_TIRES: (): LocalizedMessageFunction => ({
    en: en_messages.NOT_IMPLEMENTED_TIRES,
    es: es_messages.NOT_IMPLEMENTED_TIRES,
    fr: fr_messages.NOT_IMPLEMENTED_TIRES,
    tr: tr_messages.NOT_IMPLEMENTED_TIRES,
    pt: pt_messages.NOT_IMPLEMENTED_TIRES,
  }),
  INVALID_TIRES: (): LocalizedMessageFunction => ({
    en: en_messages.INVALID_TIRES,
    es: es_messages.INVALID_TIRES,
    fr: fr_messages.INVALID_TIRES,
    tr: tr_messages.INVALID_TIRES,
    pt: pt_messages.INVALID_TIRES,
  }),
  NO_PREPARED_PIT_TYRE: (): LocalizedMessageFunction => ({
    en: en_messages.NO_PREPARED_PIT_TYRE,
    es: es_messages.NO_PREPARED_PIT_TYRE,
    fr: fr_messages.NO_PREPARED_PIT_TYRE,
    tr: tr_messages.NO_PREPARED_PIT_TYRE,
    pt: pt_messages.NO_PREPARED_PIT_TYRE,
  }),
  PIT_TYRE_PREPARED: (tires: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.PIT_TYRE_PREPARED, { tires }),
    es: replaceTemplateString(es_messages.PIT_TYRE_PREPARED, { tires }),
    fr: replaceTemplateString(fr_messages.PIT_TYRE_PREPARED, { tires }),
    tr: replaceTemplateString(tr_messages.PIT_TYRE_PREPARED, { tires }),
    pt: replaceTemplateString(pt_messages.PIT_TYRE_PREPARED, { tires }),
  }),
  PREPARED_PIT_TYRE_ON_ENTRY: (tires: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.PREPARED_PIT_TYRE_ON_ENTRY, { tires }),
    es: replaceTemplateString(es_messages.PREPARED_PIT_TYRE_ON_ENTRY, { tires }),
    fr: replaceTemplateString(fr_messages.PREPARED_PIT_TYRE_ON_ENTRY, { tires }),
    tr: replaceTemplateString(tr_messages.PREPARED_PIT_TYRE_ON_ENTRY, { tires }),
    pt: replaceTemplateString(pt_messages.PREPARED_PIT_TYRE_ON_ENTRY, { tires }),
  }),
  CHANGED_TIRES: (
    name: string,
    tires: string,
    seconds: number,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CHANGED_TIRES, {
      name: name,
      tires: tires,
      seconds: seconds.toString(),
    }),
    es: replaceTemplateString(es_messages.CHANGED_TIRES, {
      name: name,
      tires: tires,
      seconds: seconds.toString(),
    }),
    fr: replaceTemplateString(fr_messages.CHANGED_TIRES, {
      name: name,
      tires: tires,
      seconds: seconds.toString(),
    }),
    tr: replaceTemplateString(tr_messages.CHANGED_TIRES, {
      name: name,
      tires: tires,
      seconds: seconds.toString(),
    }),
    pt: replaceTemplateString(pt_messages.CHANGED_TIRES, {
      name: name,
      tires: tires,
      seconds: seconds.toString(),
    }),
  }),
  FASTEST_PIT: (
    name: string,

    seconds: number,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.FASTEST_PIT, {
      name: name,
      seconds: seconds.toString(),
    }),
    es: replaceTemplateString(es_messages.FASTEST_PIT, {
      name: name,
      seconds: seconds.toString(),
    }),
    fr: replaceTemplateString(fr_messages.FASTEST_PIT, {
      name: name,
      seconds: seconds.toString(),
    }),
    tr: replaceTemplateString(tr_messages.FASTEST_PIT, {
      name: name,
      seconds: seconds.toString(),
    }),
    pt: replaceTemplateString(pt_messages.FASTEST_PIT, {
      name: name,
      seconds: seconds.toString(),
    }),
  }),
  TYRE_PUNCTURE: (name: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRE_PUNCTURE, {
      name: name,
    }),
    es: replaceTemplateString(es_messages.TYRE_PUNCTURE, {
      name: name,
    }),
    fr: replaceTemplateString(fr_messages.TYRE_PUNCTURE, {
      name: name,
    }),
    tr: replaceTemplateString(tr_messages.TYRE_PUNCTURE, {
      name: name,
    }),
    pt: replaceTemplateString(pt_messages.TYRE_PUNCTURE, {
      name: name,
    }),
  }),
  ALREADY_STARTED: (): LocalizedMessageFunction => ({
    en: en_messages.ALREADY_STARTED,
    es: es_messages.ALREADY_STARTED,
    fr: fr_messages.ALREADY_STARTED,
    tr: tr_messages.ALREADY_STARTED,
    pt: pt_messages.ALREADY_STARTED,
  }),
  INVALID_CIRCUIT_INDEX: (): LocalizedMessageFunction => ({
    en: en_messages.INVALID_CIRCUIT_INDEX,
    es: es_messages.INVALID_CIRCUIT_INDEX,
    fr: fr_messages.INVALID_CIRCUIT_INDEX,
    tr: tr_messages.INVALID_CIRCUIT_INDEX,
    pt: pt_messages.INVALID_CIRCUIT_INDEX,
  }),
  NON_EXISTENT_COMMAND: (): LocalizedMessageFunction => ({
    en: en_messages.NON_EXISTENT_COMMAND,
    es: es_messages.NON_EXISTENT_COMMAND,
    fr: fr_messages.NON_EXISTENT_COMMAND,
    tr: tr_messages.NON_EXISTENT_COMMAND,
    pt: pt_messages.NON_EXISTENT_COMMAND,
  }),

  LIST_MAPS: (maps: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LIST_MAPS, { maps: maps }),
    es: replaceTemplateString(es_messages.LIST_MAPS, { maps: maps }),
    fr: replaceTemplateString(fr_messages.LIST_MAPS, { maps: maps }),
    tr: replaceTemplateString(tr_messages.LIST_MAPS, { maps: maps }),
    pt: replaceTemplateString(pt_messages.LIST_MAPS, { maps: maps }),
  }),

  VSC_ACTIVE: (): LocalizedMessageFunction => ({
    en: en_messages.VSC_ACTIVE,
    es: es_messages.VSC_ACTIVE,
    fr: fr_messages.VSC_ACTIVE,
    tr: tr_messages.VSC_ACTIVE,
    pt: pt_messages.VSC_ACTIVE,
  }),

  VSC_NOT_ACTIVE: (): LocalizedMessageFunction => ({
    en: en_messages.VSC_NOT_ACTIVE,
    es: es_messages.VSC_NOT_ACTIVE,
    fr: fr_messages.VSC_NOT_ACTIVE,
    tr: tr_messages.VSC_NOT_ACTIVE,
    pt: pt_messages.VSC_NOT_ACTIVE,
  }),

  VSC_DEPLOYED: (): LocalizedMessageFunction => ({
    en: en_messages.VSC_DEPLOYED,
    es: es_messages.VSC_DEPLOYED,
    fr: fr_messages.VSC_DEPLOYED,
    tr: tr_messages.VSC_DEPLOYED,
    pt: pt_messages.VSC_DEPLOYED,
  }),

  DISCORD_INVITE: (link: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.DISCORD_INVITE, { link: link }),
    es: replaceTemplateString(es_messages.DISCORD_INVITE, { link: link }),
    fr: replaceTemplateString(fr_messages.DISCORD_INVITE, { link: link }),
    tr: replaceTemplateString(tr_messages.DISCORD_INVITE, { link: link }),
    pt: replaceTemplateString(pt_messages.DISCORD_INVITE, { link: link }),
  }),

  LEAGUE_INVITE: (link: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LEAGUE_INVITE, { link: link }),
    es: replaceTemplateString(es_messages.LEAGUE_INVITE, { link: link }),
    fr: replaceTemplateString(fr_messages.LEAGUE_INVITE, { link: link }),
    tr: replaceTemplateString(tr_messages.LEAGUE_INVITE, { link: link }),
    pt: replaceTemplateString(pt_messages.LEAGUE_INVITE, { link: link }),
  }),

  NO_MANUAL_MAPS: (): LocalizedMessageFunction => ({
    en: en_messages.NO_MANUAL_MAPS,
    es: es_messages.NO_MANUAL_MAPS,
    fr: fr_messages.NO_MANUAL_MAPS,
    tr: tr_messages.NO_MANUAL_MAPS,
    pt: pt_messages.NO_MANUAL_MAPS,
  }),

  SAFETY_CAR: (): LocalizedMessageFunction => ({
    en: en_messages.SAFETY_CAR,
    es: es_messages.SAFETY_CAR,
    fr: fr_messages.SAFETY_CAR,
    tr: tr_messages.SAFETY_CAR,
    pt: pt_messages.SAFETY_CAR,
  }),

  SAFETY_CAR_ENTERING_TRACK: (): LocalizedMessageFunction => ({
    en: en_messages.SAFETY_CAR_ENTERING_TRACK,
    es: es_messages.SAFETY_CAR_ENTERING_TRACK,
    fr: fr_messages.SAFETY_CAR_ENTERING_TRACK,
    tr: tr_messages.SAFETY_CAR_ENTERING_TRACK,
    pt: pt_messages.SAFETY_CAR_ENTERING_TRACK,
  }),

  OVERTAKING_PROHIBITED: (): LocalizedMessageFunction => ({
    en: en_messages.OVERTAKING_PROHIBITED,
    es: es_messages.OVERTAKING_PROHIBITED,
    fr: fr_messages.OVERTAKING_PROHIBITED,
    tr: tr_messages.OVERTAKING_PROHIBITED,
    pt: pt_messages.OVERTAKING_PROHIBITED,
  }),

  LAPPED_CARS_OVERTAKE: (): LocalizedMessageFunction => ({
    en: en_messages.LAPPED_CARS_OVERTAKE,
    es: es_messages.LAPPED_CARS_OVERTAKE,
    fr: fr_messages.LAPPED_CARS_OVERTAKE,
    tr: tr_messages.LAPPED_CARS_OVERTAKE,
    pt: pt_messages.LAPPED_CARS_OVERTAKE,
  }),

  LAPPED_NORMALIZED_LAPS: (name: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LAPPED_NORMALIZED_LAPS, { name }),
    es: replaceTemplateString(es_messages.LAPPED_NORMALIZED_LAPS, { name }),
    fr: replaceTemplateString(fr_messages.LAPPED_NORMALIZED_LAPS, { name }),
    tr: replaceTemplateString(tr_messages.LAPPED_NORMALIZED_LAPS, { name }),
    pt: replaceTemplateString(pt_messages.LAPPED_NORMALIZED_LAPS, { name }),
  }),

  LAPPED_REMAINING_LAPS: (name: string, laps: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LAPPED_REMAINING_LAPS, { name, laps: laps.toString() }),
    es: replaceTemplateString(es_messages.LAPPED_REMAINING_LAPS, { name, laps: laps.toString() }),
    fr: replaceTemplateString(fr_messages.LAPPED_REMAINING_LAPS, { name, laps: laps.toString() }),
    tr: replaceTemplateString(tr_messages.LAPPED_REMAINING_LAPS, { name, laps: laps.toString() }),
    pt: replaceTemplateString(pt_messages.LAPPED_REMAINING_LAPS, { name, laps: laps.toString() }),
  }),

  LEAGUE_START_STATIONARY_PLAYERS: (playerNames: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LEAGUE_START_STATIONARY_PLAYERS, { playerNames }),
    es: replaceTemplateString(es_messages.LEAGUE_START_STATIONARY_PLAYERS, { playerNames }),
    fr: replaceTemplateString(fr_messages.LEAGUE_START_STATIONARY_PLAYERS, { playerNames }),
    tr: replaceTemplateString(tr_messages.LEAGUE_START_STATIONARY_PLAYERS, { playerNames }),
    pt: replaceTemplateString(pt_messages.LEAGUE_START_STATIONARY_PLAYERS, { playerNames }),
  }),

  INFINITE_QUALI: (): LocalizedMessageFunction => ({
    en: en_messages.INFINITE_QUALI,
    es: es_messages.INFINITE_QUALI,
    fr: fr_messages.INFINITE_QUALI,
    tr: tr_messages.INFINITE_QUALI,
    pt: pt_messages.INFINITE_QUALI,
  }),

  QUALI_TIME: (minutes: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.QUALI_TIME, {
      minutes: minutes.toString(),
    }),
    es: replaceTemplateString(es_messages.QUALI_TIME, {
      minutes: minutes.toString(),
    }),
    fr: replaceTemplateString(fr_messages.QUALI_TIME, {
      minutes: minutes.toString(),
    }),
    tr: replaceTemplateString(tr_messages.QUALI_TIME, {
      minutes: minutes.toString(),
    }),
    pt: replaceTemplateString(pt_messages.QUALI_TIME, {
      minutes: minutes.toString(),
    }),
  }),

  NOT_IN_QUALI: (): LocalizedMessageFunction => ({
    en: en_messages.NOT_IN_QUALI,
    es: es_messages.NOT_IN_QUALI,
    fr: fr_messages.NOT_IN_QUALI,
    tr: tr_messages.NOT_IN_QUALI,
    pt: pt_messages.NOT_IN_QUALI,
  }),

  INVALID_TIME: (): LocalizedMessageFunction => ({
    en: en_messages.INVALID_TIME,
    es: es_messages.INVALID_TIME,
    fr: fr_messages.INVALID_TIME,
    tr: tr_messages.INVALID_TIME,
    pt: pt_messages.INVALID_TIME,
  }),

  QUALIFICATION_MODE: (): LocalizedMessageFunction => ({
    en: en_messages.QUALIFICATION_MODE,
    es: es_messages.QUALIFICATION_MODE,
    fr: fr_messages.QUALIFICATION_MODE,
    tr: tr_messages.QUALIFICATION_MODE,
    pt: pt_messages.QUALIFICATION_MODE,
  }),

  RACING_MODE: (): LocalizedMessageFunction => ({
    en: en_messages.RACING_MODE,
    es: es_messages.RACING_MODE,
    fr: fr_messages.RACING_MODE,
    tr: tr_messages.RACING_MODE,
    pt: pt_messages.RACING_MODE,
  }),

  JOIN_MESSAGE: (): LocalizedMessageFunction => ({
    en: en_messages.JOIN_MESSAGE,
    es: es_messages.JOIN_MESSAGE,
    fr: fr_messages.JOIN_MESSAGE,
    tr: tr_messages.JOIN_MESSAGE,
    pt: pt_messages.JOIN_MESSAGE,
  }),

  QTIME_COMMAND_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.QTIME_COMMAND_USAGE,
    es: es_messages.QTIME_COMMAND_USAGE,
    fr: fr_messages.QTIME_COMMAND_USAGE,
    tr: tr_messages.QTIME_COMMAND_USAGE,
    pt: pt_messages.QTIME_COMMAND_USAGE,
  }),

  HELP: (): LocalizedMessageFunction => ({
    en: en_messages.HELP,
    es: es_messages.HELP,
    fr: fr_messages.HELP,
    tr: tr_messages.HELP,
    pt: pt_messages.HELP,
  }),
  HELP_PART_ONE: (): LocalizedMessageFunction => ({
    en: en_messages.HELP_PART_ONE,
    es: es_messages.HELP_PART_ONE,
    fr: fr_messages.HELP_PART_ONE,
    tr: tr_messages.HELP_PART_ONE,
    pt: pt_messages.HELP_PART_ONE,
  }),
  HELP_PART_TWO: (): LocalizedMessageFunction => ({
    en: en_messages.HELP_PART_TWO,
    es: es_messages.HELP_PART_TWO,
    fr: fr_messages.HELP_PART_TWO,
    tr: tr_messages.HELP_PART_TWO,
    pt: pt_messages.HELP_PART_TWO,
  }),
  HELP_PART_THREE: (): LocalizedMessageFunction => ({
    en: en_messages.HELP_PART_THREE,
    es: es_messages.HELP_PART_THREE,
    fr: fr_messages.HELP_PART_THREE,
    tr: tr_messages.HELP_PART_THREE,
    pt: pt_messages.HELP_PART_THREE,
  }),
  HELP_PART_FOUR: (): LocalizedMessageFunction => ({
    en: en_messages.HELP_PART_FOUR,
    es: es_messages.HELP_PART_FOUR,
    fr: fr_messages.HELP_PART_FOUR,
    tr: tr_messages.HELP_PART_FOUR,
    pt: pt_messages.HELP_PART_FOUR,
  }),
  HELP_PART_FIVE: (): LocalizedMessageFunction => ({
    en: en_messages.HELP_PART_FIVE,
    es: es_messages.HELP_PART_FIVE,
    fr: fr_messages.HELP_PART_FIVE,
    tr: tr_messages.HELP_PART_FIVE,
    pt: pt_messages.HELP_PART_FIVE,
  }),
  HELP_PART_SIX: (): LocalizedMessageFunction => ({
    en: en_messages.HELP_PART_SIX,
    es: es_messages.HELP_PART_SIX,
    fr: fr_messages.HELP_PART_SIX,
    tr: tr_messages.HELP_PART_SIX,
    pt: pt_messages.HELP_PART_SIX,
  }),

  CLEARED_BANS: (): LocalizedMessageFunction => ({
    en: en_messages.CLEARED_BANS,
    es: es_messages.CLEARED_BANS,
    fr: fr_messages.CLEARED_BANS,
    tr: tr_messages.CLEARED_BANS,
    pt: pt_messages.CLEARED_BANS,
  }),

  LAPS_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.LAPS_USAGE,
    es: es_messages.LAPS_USAGE,
    fr: fr_messages.LAPS_USAGE,
    tr: tr_messages.LAPS_USAGE,
    pt: pt_messages.LAPS_USAGE,
  }),

  LANG_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.LANG_USAGE,
    es: es_messages.LANG_USAGE,
    fr: fr_messages.LANG_USAGE,
    tr: tr_messages.LANG_USAGE,
    pt: pt_messages.LANG_USAGE,
  }),

  LANG_CHANGED: (): LocalizedMessageFunction => ({
    en: en_messages.LANG_CHANGED_TO,
    es: es_messages.LANG_CHANGED_TO,
    fr: fr_messages.LANG_CHANGED_TO,
    tr: tr_messages.LANG_CHANGED_TO,
    pt: pt_messages.LANG_CHANGED_TO,
  }),

  NOT_STARTED: (): LocalizedMessageFunction => ({
    en: en_messages.NOT_STARTED,
    es: es_messages.NOT_STARTED,
    fr: fr_messages.NOT_STARTED,
    tr: tr_messages.NOT_STARTED,
    pt: pt_messages.NOT_STARTED,
  }),

  CLEAR_TIME_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.CLEAR_TIME_USAGE,
    es: es_messages.CLEAR_TIME_USAGE,
    fr: fr_messages.CLEAR_TIME_USAGE,
    tr: tr_messages.CLEAR_TIME_USAGE,
    pt: pt_messages.CLEAR_TIME_USAGE,
  }),

  TIMES_IN_RACE: (): LocalizedMessageFunction => ({
    en: en_messages.TIMES_IN_RACE,
    es: es_messages.TIMES_IN_RACE,
    fr: fr_messages.TIMES_IN_RACE,
    tr: tr_messages.TIMES_IN_RACE,
    pt: pt_messages.TIMES_IN_RACE,
  }),

  NO_POSITIONS: (): LocalizedMessageFunction => ({
    en: en_messages.NO_POSITIONS,
    es: es_messages.NO_POSITIONS,
    fr: fr_messages.NO_POSITIONS,
    tr: tr_messages.NO_POSITIONS,
    pt: pt_messages.NO_POSITIONS,
  }),

  NO_WAIT_TIME: (): LocalizedMessageFunction => ({
    en: en_messages.NO_WAIT_TIME,
    es: es_messages.NO_WAIT_TIME,
    fr: fr_messages.NO_WAIT_TIME,
    tr: tr_messages.NO_WAIT_TIME,
    pt: pt_messages.NO_WAIT_TIME,
  }),
  QUALI_WONT_END: (): LocalizedMessageFunction => ({
    en: en_messages.QUALI_WONT_END,
    es: es_messages.QUALI_WONT_END,
    fr: fr_messages.QUALI_WONT_END,
    tr: tr_messages.QUALI_WONT_END,
    pt: pt_messages.QUALI_WONT_END,
  }),
  QUALI_WILL_END_IN: (timeLeft: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.QUALI_WILL_END_IN, {
      timeLeft: timeLeft,
    }),
    es: replaceTemplateString(es_messages.QUALI_WILL_END_IN, {
      timeLeft: timeLeft,
    }),
    fr: replaceTemplateString(fr_messages.QUALI_WILL_END_IN, {
      timeLeft: timeLeft,
    }),
    tr: replaceTemplateString(tr_messages.QUALI_WILL_END_IN, {
      timeLeft: timeLeft,
    }),
    pt: replaceTemplateString(pt_messages.QUALI_WILL_END_IN, {
      timeLeft: timeLeft,
    }),
  }),
  RACE_WILL_END_IN: (laps: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.RACE_WILL_END_IN, {
      laps: laps.toString(),
    }),
    es: replaceTemplateString(es_messages.RACE_WILL_END_IN, {
      laps: laps.toString(),
    }),
    fr: replaceTemplateString(fr_messages.RACE_WILL_END_IN, {
      laps: laps.toString(),
    }),
    tr: replaceTemplateString(tr_messages.RACE_WILL_END_IN, {
      laps: laps.toString(),
    }),
    pt: replaceTemplateString(pt_messages.RACE_WILL_END_IN, {
      laps: laps.toString(),
    }),
  }),
  POSITIONS_IN_QUALI: (): LocalizedMessageFunction => ({
    en: en_messages.POSITIONS_IN_QUALI,
    es: es_messages.POSITIONS_IN_QUALI,
    fr: fr_messages.POSITIONS_IN_QUALI,
    tr: tr_messages.POSITIONS_IN_QUALI,
    pt: pt_messages.POSITIONS_IN_QUALI,
  }),
  LAPS_IN_QUALI: (): LocalizedMessageFunction => ({
    en: en_messages.LAPS_IN_QUALI,
    es: es_messages.LAPS_IN_QUALI,
    fr: fr_messages.LAPS_IN_QUALI,
    tr: tr_messages.LAPS_IN_QUALI,
    pt: pt_messages.LAPS_IN_QUALI,
  }),
  LAPS_CHANGED_TO: (laps: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LAPS_CHANGED_TO, {
      laps: laps.toString(),
    }),
    es: replaceTemplateString(es_messages.LAPS_CHANGED_TO, {
      laps: laps.toString(),
    }),
    fr: replaceTemplateString(fr_messages.LAPS_CHANGED_TO, {
      laps: laps.toString(),
    }),
    tr: replaceTemplateString(tr_messages.LAPS_CHANGED_TO, {
      laps: laps.toString(),
    }),
    pt: replaceTemplateString(pt_messages.LAPS_CHANGED_TO, {
      laps: laps.toString(),
    }),
  }),
  NO_TIMES: (): LocalizedMessageFunction => ({
    en: en_messages.NO_TIMES,
    es: es_messages.NO_TIMES,
    fr: fr_messages.NO_TIMES,
    tr: tr_messages.NO_TIMES,
    pt: pt_messages.NO_TIMES,
  }),
  ADMIN_AFK_WARNING: (): LocalizedMessageFunction => ({
    en: en_messages.ADMIN_AFK_WARNING,
    es: es_messages.ADMIN_AFK_WARNING,
    fr: fr_messages.ADMIN_AFK_WARNING,
    tr: tr_messages.ADMIN_AFK_WARNING,
    pt: pt_messages.ADMIN_AFK_WARNING,
  }),
  LAP_TIME: (time: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LAP_TIME, { time: time.toString() }),
    es: replaceTemplateString(es_messages.LAP_TIME, { time: time.toString() }),
    fr: replaceTemplateString(fr_messages.LAP_TIME, { time: time.toString() }),
    tr: replaceTemplateString(tr_messages.LAP_TIME, { time: time.toString() }),
    pt: replaceTemplateString(pt_messages.LAP_TIME, { time: time.toString() }),
  }),
  LAP_TIME_FROM: (time: number, player: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.LAP_TIME_FROM, {
      time: time.toString(),
      player,
    }),
    es: replaceTemplateString(es_messages.LAP_TIME_FROM, {
      time: time.toString(),
      player,
    }),
    fr: replaceTemplateString(fr_messages.LAP_TIME_FROM, {
      time: time.toString(),
      player,
    }),
    tr: replaceTemplateString(tr_messages.LAP_TIME_FROM, {
      time: time.toString(),
      player,
    }),
    pt: replaceTemplateString(pt_messages.LAP_TIME_FROM, {
      time: time.toString(),
      player,
    }),
  }),
  TROLLING_DETECTED: (): LocalizedMessageFunction => ({
    en: en_messages.TROLLING_DETECTED,
    es: es_messages.TROLLING_DETECTED,
    fr: fr_messages.TROLLING_DETECTED,
    tr: tr_messages.TROLLING_DETECTED,
    pt: pt_messages.TROLLING_DETECTED,
  }),
  TRACK_RECORD: (name: string, time: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TRACK_RECORD, {
      name: name,
      time: time.toString(),
    }),
    es: replaceTemplateString(es_messages.TRACK_RECORD, {
      name: name,
      time: time.toString(),
    }),
    fr: replaceTemplateString(fr_messages.TRACK_RECORD, {
      name: name,
      time: time.toString(),
    }),
    tr: replaceTemplateString(tr_messages.TRACK_RECORD, {
      name: name,
      time: time.toString(),
    }),
    pt: replaceTemplateString(pt_messages.TRACK_RECORD, {
      name: name,
      time: time.toString(),
    }),
  }),
  FASTEST_LAP: (name: string, time: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.FASTEST_LAP, {
      name: name,
      time: time.toString(),
    }),
    es: replaceTemplateString(es_messages.FASTEST_LAP, {
      name: name,
      time: time.toString(),
    }),
    fr: replaceTemplateString(fr_messages.FASTEST_LAP, {
      name: name,
      time: time.toString(),
    }),
    tr: replaceTemplateString(tr_messages.FASTEST_LAP, {
      name: name,
      time: time.toString(),
    }),
    pt: replaceTemplateString(pt_messages.FASTEST_LAP, {
      name: name,
      time: time.toString(),
    }),
  }),
  FINISH_RACE: (): LocalizedMessageFunction => ({
    en: en_messages.FINISH_RACE,
    es: es_messages.FINISH_RACE,
    fr: fr_messages.FINISH_RACE,
    tr: tr_messages.FINISH_RACE,
    pt: pt_messages.FINISH_RACE,
  }),
  FINISH_QUALI: (): LocalizedMessageFunction => ({
    en: en_messages.FINISH_QUALI,
    es: es_messages.FINISH_QUALI,
    fr: fr_messages.FINISH_QUALI,
    tr: tr_messages.FINISH_QUALI,
    pt: pt_messages.FINISH_QUALI,
  }),
  CURRENT_LAP: (
    currentLap: number,
    laps: number,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CURRENT_LAP, {
      currentLap: currentLap.toString(),
      laps: laps.toString(),
    }),
    es: replaceTemplateString(es_messages.CURRENT_LAP, {
      currentLap: currentLap.toString(),
      laps: laps.toString(),
    }),
    fr: replaceTemplateString(fr_messages.CURRENT_LAP, {
      currentLap: currentLap.toString(),
      laps: laps.toString(),
    }),
    tr: replaceTemplateString(tr_messages.CURRENT_LAP, {
      currentLap: currentLap.toString(),
      laps: laps.toString(),
    }),
    pt: replaceTemplateString(pt_messages.CURRENT_LAP, {
      currentLap: currentLap.toString(),
      laps: laps.toString(),
    }),
  }),
  POSITION_AND_DISTANCE_AHEAD: (
    position: number,
    distance: number,
    unit: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.POSITION_AND_DISTANCE_AHEAD, {
      position: position.toString(),
      distance: distance.toString(),
      unit: unit,
    }),
    es: replaceTemplateString(es_messages.POSITION_AND_DISTANCE_AHEAD, {
      position: position.toString(),
      distance: distance.toString(),
      unit: unit,
    }),
    fr: replaceTemplateString(fr_messages.POSITION_AND_DISTANCE_AHEAD, {
      position: position.toString(),
      distance: distance.toString(),
      unit: unit,
    }),
    tr: replaceTemplateString(tr_messages.POSITION_AND_DISTANCE_AHEAD, {
      position: position.toString(),
      distance: distance.toString(),
      unit: unit,
    }),
    pt: replaceTemplateString(pt_messages.POSITION_AND_DISTANCE_AHEAD, {
      position: position.toString(),
      distance: distance.toString(),
      unit: unit,
    }),
  }),
  IN_MUTE_MODE: (): LocalizedMessageFunction => ({
    en: en_messages.IN_MUTE_MODE,
    es: es_messages.IN_MUTE_MODE,
    fr: fr_messages.IN_MUTE_MODE,
    tr: tr_messages.IN_MUTE_MODE,
    pt: pt_messages.IN_MUTE_MODE,
  }),
  TYRE_WEAR_LAP: (number: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRE_WEAR_LAP, {
      number: number.toString(),
    }),
    es: replaceTemplateString(es_messages.TYRE_WEAR_LAP, {
      number: number.toString(),
    }),
    fr: replaceTemplateString(fr_messages.TYRE_WEAR_LAP, {
      number: number.toString(),
    }),
    tr: replaceTemplateString(tr_messages.TYRE_WEAR_LAP, {
      number: number.toString(),
    }),
    pt: replaceTemplateString(pt_messages.TYRE_WEAR_LAP, {
      number: number.toString(),
    }),
  }),
  AFK_MESSAGE: (): LocalizedMessageFunction => ({
    en: en_messages.AFK_MESSAGE,
    es: es_messages.AFK_MESSAGE,
    fr: fr_messages.AFK_MESSAGE,
    tr: tr_messages.AFK_MESSAGE,
    pt: pt_messages.AFK_MESSAGE,
  }),
  NOW_AFK: (): LocalizedMessageFunction => ({
    en: en_messages.NOW_AFK,
    es: es_messages.NOW_AFK,
    fr: fr_messages.NOW_AFK,
    tr: tr_messages.NOW_AFK,
    pt: pt_messages.NOW_AFK,
  }),
  REMOVED_FROM_AFK: (): LocalizedMessageFunction => ({
    en: en_messages.REMOVED_FROM_AFK,
    es: es_messages.REMOVED_FROM_AFK,
    fr: fr_messages.REMOVED_FROM_AFK,
    tr: tr_messages.REMOVED_FROM_AFK,
    pt: pt_messages.REMOVED_FROM_AFK,
  }),
  ENABLED_TYRES: (boolean: boolean): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.ENABLED_TYRES, {
      boolean: boolean.toString(),
    }),
    es: replaceTemplateString(es_messages.ENABLED_TYRES, {
      boolean: boolean.toString(),
    }),
    fr: replaceTemplateString(fr_messages.ENABLED_TYRES, {
      boolean: boolean.toString(),
    }),
    tr: replaceTemplateString(tr_messages.ENABLED_TYRES, {
      boolean: boolean.toString(),
    }),
    pt: replaceTemplateString(pt_messages.ENABLED_TYRES, {
      boolean: boolean.toString(),
    }),
  }),
  TIPS: (): LocalizedMessageFunction => ({
    en: en_messages.TIPS,
    es: es_messages.TIPS,
    fr: fr_messages.TIPS,
    tr: tr_messages.TIPS,
    pt: pt_messages.TIPS,
  }),
  EXPLAIN_TYRES: (): LocalizedMessageFunction => ({
    en: en_messages.EXPLAIN_TYRES,
    es: es_messages.EXPLAIN_TYRES,
    fr: fr_messages.EXPLAIN_TYRES,
    tr: tr_messages.EXPLAIN_TYRES,
    pt: pt_messages.EXPLAIN_TYRES,
  }),
  TYRE_STEP_CHANGING: (
    fltstatus: string,
    frtstatus: string,
    bltstatus: string,
    brtstatus: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRE_STEP_CHANGING, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    es: replaceTemplateString(es_messages.TYRE_STEP_CHANGING, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    fr: replaceTemplateString(fr_messages.TYRE_STEP_CHANGING, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    tr: replaceTemplateString(tr_messages.TYRE_STEP_CHANGING, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    pt: replaceTemplateString(pt_messages.TYRE_STEP_CHANGING, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
  }),
  TYRE_STEP_ERROR: (
    fltstatus: string,
    frtstatus: string,
    bltstatus: string,
    brtstatus: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRE_STEP_ERROR, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    es: replaceTemplateString(es_messages.TYRE_STEP_ERROR, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    fr: replaceTemplateString(fr_messages.TYRE_STEP_ERROR, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    tr: replaceTemplateString(tr_messages.TYRE_STEP_ERROR, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    pt: replaceTemplateString(pt_messages.TYRE_STEP_ERROR, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
  }),
  TYRE_STEP_SUCCESS: (
    fltstatus: string,
    frtstatus: string,
    bltstatus: string,
    brtstatus: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRE_STEP_SUCCESS, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    es: replaceTemplateString(es_messages.TYRE_STEP_SUCCESS, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    fr: replaceTemplateString(fr_messages.TYRE_STEP_SUCCESS, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    tr: replaceTemplateString(tr_messages.TYRE_STEP_SUCCESS, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
    pt: replaceTemplateString(pt_messages.TYRE_STEP_SUCCESS, {
      fltstatus,
      frtstatus,
      bltstatus,
      brtstatus,
    }),
  }),
  CANCELED_CHANGE_TYRES: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CANCELED_CHANGE_TYRES, {}),
    es: replaceTemplateString(es_messages.CANCELED_CHANGE_TYRES, {}),
    fr: replaceTemplateString(fr_messages.CANCELED_CHANGE_TYRES, {}),
    tr: replaceTemplateString(tr_messages.CANCELED_CHANGE_TYRES, {}),
    pt: replaceTemplateString(pt_messages.CANCELED_CHANGE_TYRES, {}),
  }),
  EXPLAIN_SERVER: (): LocalizedMessageFunction => ({
    en: en_messages.EXPLAIN_SERVER,
    es: es_messages.EXPLAIN_SERVER,
    fr: fr_messages.EXPLAIN_SERVER,
    tr: tr_messages.EXPLAIN_SERVER,
    pt: pt_messages.EXPLAIN_SERVER,
  }),
  EXPLAIN_ERS: (): LocalizedMessageFunction => ({
    en: en_messages.EXPLAIN_ERS,
    es: es_messages.EXPLAIN_ERS,
    fr: fr_messages.EXPLAIN_ERS,
    tr: tr_messages.EXPLAIN_ERS,
    pt: pt_messages.EXPLAIN_ERS,
  }),
  GREEN_FLAG: (): LocalizedMessageFunction => ({
    en: en_messages.GREEN_FLAG,
    es: es_messages.GREEN_FLAG,
    fr: fr_messages.GREEN_FLAG,
    tr: tr_messages.GREEN_FLAG,
    pt: pt_messages.GREEN_FLAG,
  }),
  GREEN_FLAG_TWO: (): LocalizedMessageFunction => ({
    en: en_messages.GREEN_FLAG_TWO,
    es: es_messages.GREEN_FLAG_TWO,
    fr: fr_messages.GREEN_FLAG_TWO,
    tr: tr_messages.GREEN_FLAG_TWO,
    pt: pt_messages.GREEN_FLAG_TWO,
  }),
  YELLOW_FLAG: (): LocalizedMessageFunction => ({
    en: en_messages.YELLOW_FLAG,
    es: es_messages.YELLOW_FLAG,
    fr: fr_messages.YELLOW_FLAG,
    tr: tr_messages.YELLOW_FLAG,
    pt: pt_messages.YELLOW_FLAG,
  }),
  YELLOW_FLAG_TWO: (): LocalizedMessageFunction => ({
    en: en_messages.YELLOW_FLAG_TWO,
    es: es_messages.YELLOW_FLAG_TWO,
    fr: fr_messages.YELLOW_FLAG_TWO,
    tr: tr_messages.YELLOW_FLAG_TWO,
    pt: pt_messages.YELLOW_FLAG_TWO,
  }),
  RED_FLAG: (): LocalizedMessageFunction => ({
    en: en_messages.RED_FLAG,
    es: es_messages.RED_FLAG,
    fr: fr_messages.RED_FLAG,
    tr: tr_messages.RED_FLAG,
    pt: pt_messages.RED_FLAG,
  }),
  RED_FLAG_TWO: (): LocalizedMessageFunction => ({
    en: en_messages.RED_FLAG_TWO,
    es: es_messages.RED_FLAG_TWO,
    fr: fr_messages.RED_FLAG_TWO,
    tr: tr_messages.RED_FLAG_TWO,
    pt: pt_messages.RED_FLAG_TWO,
  }),
  BLUE_FLAG: (citedPlayer: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BLUE_FLAG, {
      citedPlayer: citedPlayer,
    }),
    es: replaceTemplateString(es_messages.BLUE_FLAG, {
      citedPlayer: citedPlayer,
    }),
    fr: replaceTemplateString(fr_messages.BLUE_FLAG, {
      citedPlayer: citedPlayer,
    }),
    tr: replaceTemplateString(tr_messages.BLUE_FLAG, {
      citedPlayer: citedPlayer,
    }),
    pt: replaceTemplateString(pt_messages.BLUE_FLAG, {
      citedPlayer: citedPlayer,
    }),
  }),
  BLUE_FLAG_TO: (citedPlayer: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BLUE_FLAG_TO, {
      citedPlayer: citedPlayer,
    }),
    es: replaceTemplateString(es_messages.BLUE_FLAG_TO, {
      citedPlayer: citedPlayer,
    }),
    fr: replaceTemplateString(fr_messages.BLUE_FLAG_TO, {
      citedPlayer: citedPlayer,
    }),
    tr: replaceTemplateString(tr_messages.BLUE_FLAG_TO, {
      citedPlayer: citedPlayer,
    }),
    pt: replaceTemplateString(pt_messages.BLUE_FLAG_TO, {
      citedPlayer: citedPlayer,
    }),
  }),
  BLUE_FLAG_OPPONENT: (
    citedPlayer: string,
    opponent: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BLUE_FLAG_OPPONENT, {
      citedPlayer: citedPlayer,
      opponent,
    }),
    es: replaceTemplateString(es_messages.BLUE_FLAG_OPPONENT, {
      citedPlayer: citedPlayer,
      opponent,
    }),
    fr: replaceTemplateString(fr_messages.BLUE_FLAG_OPPONENT, {
      citedPlayer: citedPlayer,
      opponent,
    }),
    tr: replaceTemplateString(tr_messages.BLUE_FLAG_OPPONENT, {
      citedPlayer: citedPlayer,
      opponent,
    }),
    pt: replaceTemplateString(pt_messages.BLUE_FLAG_OPPONENT, {
      citedPlayer: citedPlayer,
      opponent,
    }),
  }),
  BLACK_FLAG: (citedPlayer: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BLACK_FLAG, {
      citedPlayer: citedPlayer,
    }),
    es: replaceTemplateString(es_messages.BLACK_FLAG, {
      citedPlayer: citedPlayer,
    }),
    fr: replaceTemplateString(fr_messages.BLACK_FLAG, {
      citedPlayer: citedPlayer,
    }),
    tr: replaceTemplateString(tr_messages.BLACK_FLAG, {
      citedPlayer: citedPlayer,
    }),
    pt: replaceTemplateString(pt_messages.BLACK_FLAG, {
      citedPlayer: citedPlayer,
    }),
  }),
  BLACK_FLAG_TWO: (citedPlayer: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BLACK_FLAG_TWO, {
      citedPlayer: citedPlayer,
    }),
    es: replaceTemplateString(es_messages.BLACK_FLAG_TWO, {
      citedPlayer: citedPlayer,
    }),
    fr: replaceTemplateString(fr_messages.BLACK_FLAG_TWO, {
      citedPlayer: citedPlayer,
    }),
    tr: replaceTemplateString(tr_messages.BLACK_FLAG_TWO, {
      citedPlayer: citedPlayer,
    }),
    pt: replaceTemplateString(pt_messages.BLACK_FLAG_TWO, {
      citedPlayer: citedPlayer,
    }),
  }),
  NOT_VOTE: (): LocalizedMessageFunction => ({
    en: en_messages.NOT_VOTE,
    es: es_messages.NOT_VOTE,
    fr: fr_messages.NOT_VOTE,
    tr: tr_messages.NOT_VOTE,
    pt: pt_messages.NOT_VOTE,
  }),
  ALREADY_VOTE: (): LocalizedMessageFunction => ({
    en: en_messages.ALREADY_VOTE,
    es: es_messages.ALREADY_VOTE,
    fr: fr_messages.ALREADY_VOTE,
    tr: tr_messages.ALREADY_VOTE,
    pt: pt_messages.ALREADY_VOTE,
  }),
  INVALIDE_VOTE: (): LocalizedMessageFunction => ({
    en: en_messages.INVALIDE_VOTE,
    es: es_messages.INVALIDE_VOTE,
    fr: fr_messages.INVALIDE_VOTE,
    tr: tr_messages.INVALIDE_VOTE,
    pt: pt_messages.INVALIDE_VOTE,
  }),
  VOTED: (circuit: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.VOTED, { circuit }),
    es: replaceTemplateString(es_messages.VOTED, { circuit }),
    fr: replaceTemplateString(fr_messages.VOTED, { circuit }),
    tr: replaceTemplateString(tr_messages.VOTED, { circuit }),
    pt: replaceTemplateString(pt_messages.VOTED, { circuit }),
  }),
  CIRCUIT_CHOOSED: (
    circuit: string,
    votes: number,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CIRCUIT_CHOOSED, {
      circuit,
      votes: votes.toString(),
    }),
    es: replaceTemplateString(es_messages.CIRCUIT_CHOOSED, {
      circuit,
      votes: votes.toString(),
    }),
    fr: replaceTemplateString(fr_messages.CIRCUIT_CHOOSED, {
      circuit,
      votes: votes.toString(),
    }),
    tr: replaceTemplateString(tr_messages.CIRCUIT_CHOOSED, {
      circuit,
      votes: votes.toString(),
    }),
    pt: replaceTemplateString(pt_messages.CIRCUIT_CHOOSED, {
      circuit,
      votes: votes.toString(),
    }),
  }),
  TIME_TO_VOTE: (): LocalizedMessageFunction => ({
    en: en_messages.TIME_TO_VOTE,
    es: es_messages.TIME_TO_VOTE,
    fr: fr_messages.TIME_TO_VOTE,
    tr: tr_messages.TIME_TO_VOTE,
    pt: pt_messages.TIME_TO_VOTE,
  }),
  TIME_TO_QUALY: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TIME_TO_QUALY, {}),
    es: replaceTemplateString(es_messages.TIME_TO_QUALY, {}),
    fr: replaceTemplateString(fr_messages.TIME_TO_QUALY, {}),
    tr: replaceTemplateString(tr_messages.TIME_TO_QUALY, {}),
    pt: replaceTemplateString(pt_messages.TIME_TO_QUALY, {}),
  }),
  QUALY_STARTING: (segundos: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.QUALY_STARTING, {
      segundos: segundos.toString(),
    }),
    es: replaceTemplateString(es_messages.QUALY_STARTING, {
      segundos: segundos.toString(),
    }),
    fr: replaceTemplateString(fr_messages.QUALY_STARTING, {
      segundos: segundos.toString(),
    }),
    tr: replaceTemplateString(tr_messages.QUALY_STARTING, {
      segundos: segundos.toString(),
    }),
    pt: replaceTemplateString(pt_messages.QUALY_STARTING, {
      segundos: segundos.toString(),
    }),
  }),
  RACE_STARTING: (segundos: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.RACE_STARTING, {
      segundos: segundos.toString(),
    }),
    es: replaceTemplateString(es_messages.RACE_STARTING, {
      segundos: segundos.toString(),
    }),
    fr: replaceTemplateString(fr_messages.RACE_STARTING, {
      segundos: segundos.toString(),
    }),
    tr: replaceTemplateString(tr_messages.RACE_STARTING, {
      segundos: segundos.toString(),
    }),
    pt: replaceTemplateString(pt_messages.RACE_STARTING, {
      segundos: segundos.toString(),
    }),
  }),

  TIME_TO_RACE: (laps: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TIME_TO_RACE, {
      laps: laps.toString(),
    }),
    es: replaceTemplateString(es_messages.TIME_TO_RACE, {
      laps: laps.toString(),
    }),
    fr: replaceTemplateString(fr_messages.TIME_TO_RACE, {
      laps: laps.toString(),
    }),
    tr: replaceTemplateString(tr_messages.TIME_TO_RACE, {
      laps: laps.toString(),
    }),
    pt: replaceTemplateString(pt_messages.TIME_TO_RACE, {
      laps: laps.toString(),
    }),
  }),

  TIME_TO_BATTLE_ROYALE: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TIME_TO_BATTLE_ROYALE, {}),
    es: replaceTemplateString(es_messages.TIME_TO_BATTLE_ROYALE, {}),
    fr: replaceTemplateString(fr_messages.TIME_TO_BATTLE_ROYALE, {}),
    tr: replaceTemplateString(tr_messages.TIME_TO_BATTLE_ROYALE, {}),
    pt: replaceTemplateString(pt_messages.TIME_TO_BATTLE_ROYALE, {}),
  }),

  PRESENTATION_LAP: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.PRESENTATION_LAP, {}),
    es: replaceTemplateString(es_messages.PRESENTATION_LAP, {}),
    fr: replaceTemplateString(fr_messages.PRESENTATION_LAP, {}),
    tr: replaceTemplateString(tr_messages.PRESENTATION_LAP, {}),
    pt: replaceTemplateString(pt_messages.PRESENTATION_LAP, {}),
  }),
  CHAT_MUTED: (): LocalizedMessageFunction => ({
    en: en_messages.CHAT_MUTED,
    es: es_messages.CHAT_MUTED,
    fr: fr_messages.CHAT_MUTED,
    tr: tr_messages.CHAT_MUTED,
    pt: pt_messages.CHAT_MUTED,
  }),
  CHAT_FREE: (): LocalizedMessageFunction => ({
    en: en_messages.CHAT_FREE,
    es: es_messages.CHAT_FREE,
    fr: fr_messages.CHAT_FREE,
    tr: tr_messages.CHAT_FREE,
    pt: pt_messages.CHAT_FREE,
  }),
  WORSE_TIME: (
    lapTime: number,
    diferenca: number,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.WORSE_TIME, {
      lapTime: lapTime.toString(),
      diferenca: diferenca.toString(),
    }),
    es: replaceTemplateString(es_messages.WORSE_TIME, {
      lapTime: lapTime.toString(),
      diferenca: diferenca.toString(),
    }),
    fr: replaceTemplateString(fr_messages.WORSE_TIME, {
      lapTime: lapTime.toString(),
      diferenca: diferenca.toString(),
    }),
    tr: replaceTemplateString(tr_messages.WORSE_TIME, {
      lapTime: lapTime.toString(),
      diferenca: diferenca.toString(),
    }),
    pt: replaceTemplateString(pt_messages.WORSE_TIME, {
      lapTime: lapTime.toString(),
      diferenca: diferenca.toString(),
    }),
  }),

  CODE_BOX: (codigo: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CODE_BOX, {
      codigo: codigo.toString(),
    }),
    es: replaceTemplateString(es_messages.CODE_BOX, {
      codigo: codigo.toString(),
    }),
    fr: replaceTemplateString(fr_messages.CODE_BOX, {
      codigo: codigo.toString(),
    }),
    tr: replaceTemplateString(tr_messages.CODE_BOX, {
      codigo: codigo.toString(),
    }),
    pt: replaceTemplateString(pt_messages.CODE_BOX, {
      codigo: codigo.toString(),
    }),
  }),
  CODE_WRONG: (): LocalizedMessageFunction => ({
    en: en_messages.CODE_WRONG,
    es: es_messages.CODE_WRONG,
    fr: fr_messages.CODE_WRONG,
    tr: tr_messages.CODE_WRONG,
    pt: pt_messages.CODE_WRONG,
  }),
  SECONDS_TO_FINISH: (segundos: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.SECONDS_TO_FINISH, {
      segundos: segundos.toString(),
    }),
    es: replaceTemplateString(es_messages.SECONDS_TO_FINISH, {
      segundos: segundos.toString(),
    }),
    fr: replaceTemplateString(fr_messages.SECONDS_TO_FINISH, {
      segundos: segundos.toString(),
    }),
    tr: replaceTemplateString(tr_messages.SECONDS_TO_FINISH, {
      segundos: segundos.toString(),
    }),
    pt: replaceTemplateString(pt_messages.SECONDS_TO_FINISH, {
      segundos: segundos.toString(),
    }),
  }),

  SCUDERIA_DEFINED: (name: string, tag: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.SCUDERIA_DEFINED, {
      name: name,
      tag: tag,
    }),
    es: replaceTemplateString(es_messages.SCUDERIA_DEFINED, {
      name: name,
      tag: tag,
    }),
    fr: replaceTemplateString(fr_messages.SCUDERIA_DEFINED, {
      name: name,
      tag: tag,
    }),
    tr: replaceTemplateString(tr_messages.SCUDERIA_DEFINED, {
      name: name,
      tag: tag,
    }),
    pt: replaceTemplateString(pt_messages.SCUDERIA_DEFINED, {
      name: name,
      tag: tag,
    }),
  }),
  SCUDERIA_ERROR: (value: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.SCUDERIA_ERROR, { value: value }),
    es: replaceTemplateString(es_messages.SCUDERIA_ERROR, { value: value }),
    fr: replaceTemplateString(fr_messages.SCUDERIA_ERROR, { value: value }),
    tr: replaceTemplateString(tr_messages.SCUDERIA_ERROR, { value: value }),
    pt: replaceTemplateString(pt_messages.SCUDERIA_ERROR, { value: value }),
  }),
  TEAM_COMMAND_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.TEAM_COMMAND_USAGE,
    es: es_messages.TEAM_COMMAND_USAGE,
    fr: fr_messages.TEAM_COMMAND_USAGE,
    tr: tr_messages.TEAM_COMMAND_USAGE,
    pt: pt_messages.TEAM_COMMAND_USAGE,
  }),
  TEAM_COMMAND_DISABLED: (): LocalizedMessageFunction => ({
    en: en_messages.TEAM_COMMAND_DISABLED,
    es: es_messages.TEAM_COMMAND_DISABLED,
    fr: fr_messages.TEAM_COMMAND_DISABLED,
    tr: tr_messages.TEAM_COMMAND_DISABLED,
    pt: pt_messages.TEAM_COMMAND_DISABLED,
  }),
  SCUDERIA_REMOVED: (): LocalizedMessageFunction => ({
    en: en_messages.SCUDERIA_REMOVED,
    es: es_messages.SCUDERIA_REMOVED,
    fr: fr_messages.SCUDERIA_REMOVED,
    tr: tr_messages.SCUDERIA_REMOVED,
    pt: pt_messages.SCUDERIA_REMOVED,
  }),
  SCUDERIA_REMOVE_EMPTY: (): LocalizedMessageFunction => ({
    en: en_messages.SCUDERIA_REMOVE_EMPTY,
    es: es_messages.SCUDERIA_REMOVE_EMPTY,
    fr: fr_messages.SCUDERIA_REMOVE_EMPTY,
    tr: tr_messages.SCUDERIA_REMOVE_EMPTY,
    pt: pt_messages.SCUDERIA_REMOVE_EMPTY,
  }),
  LOGIN_USAGE: (): LocalizedMessageFunction => ({
    en: en_messages.LOGIN_USAGE,
    es: es_messages.LOGIN_USAGE,
    fr: fr_messages.LOGIN_USAGE,
    tr: tr_messages.LOGIN_USAGE,
    pt: pt_messages.LOGIN_USAGE,
  }),
  LOGIN_ERROR: (): LocalizedMessageFunction => ({
    en: en_messages.LOGIN_ERROR,
    es: es_messages.LOGIN_ERROR,
    fr: fr_messages.LOGIN_ERROR,
    tr: tr_messages.LOGIN_ERROR,
    pt: pt_messages.LOGIN_ERROR,
  }),
  LOGIN_SUCCESS: (): LocalizedMessageFunction => ({
    en: en_messages.LOGIN_SUCCESS,
    es: es_messages.LOGIN_SUCCESS,
    fr: fr_messages.LOGIN_SUCCESS,
    tr: tr_messages.LOGIN_SUCCESS,
    pt: pt_messages.LOGIN_SUCCESS,
  }),
  CHAT_CHANNEL_ALL: (): LocalizedMessageFunction => ({
    en: en_messages.CHAT_CHANNEL_ALL,
    es: es_messages.CHAT_CHANNEL_ALL,
    fr: fr_messages.CHAT_CHANNEL_ALL,
    tr: tr_messages.CHAT_CHANNEL_ALL,
    pt: pt_messages.CHAT_CHANNEL_ALL,
  }),
  CHAT_CHANNEL_TEAM: (): LocalizedMessageFunction => ({
    en: en_messages.CHAT_CHANNEL_TEAM,
    es: es_messages.CHAT_CHANNEL_TEAM,
    fr: fr_messages.CHAT_CHANNEL_TEAM,
    tr: tr_messages.CHAT_CHANNEL_TEAM,
    pt: pt_messages.CHAT_CHANNEL_TEAM,
  }),
  CHAT_CHANNEL_PRIVATE: (): LocalizedMessageFunction => ({
    en: en_messages.CHAT_CHANNEL_PRIVATE,
    es: es_messages.CHAT_CHANNEL_PRIVATE,
    fr: fr_messages.CHAT_CHANNEL_PRIVATE,
    tr: tr_messages.CHAT_CHANNEL_PRIVATE,
    pt: pt_messages.CHAT_CHANNEL_PRIVATE,
  }),
  STARTING_LAP: (): LocalizedMessageFunction => ({
    en: en_messages.STARTING_LAP,
    es: es_messages.STARTING_LAP,
    fr: fr_messages.STARTING_LAP,
    tr: tr_messages.STARTING_LAP,
    pt: pt_messages.STARTING_LAP,
  }),
  STARTING_QUALY_LAP: (): LocalizedMessageFunction => ({
    en: en_messages.STARTING_QUALY_LAP,
    es: es_messages.STARTING_QUALY_LAP,
    fr: fr_messages.STARTING_QUALY_LAP,
    tr: tr_messages.STARTING_QUALY_LAP,
    pt: pt_messages.STARTING_QUALY_LAP,
  }),
  EARLY_LAP_ERROR: (): LocalizedMessageFunction => ({
    en: en_messages.EARLY_LAP_ERROR,
    es: es_messages.EARLY_LAP_ERROR,
    fr: fr_messages.EARLY_LAP_ERROR,
    tr: tr_messages.EARLY_LAP_ERROR,
    pt: pt_messages.EARLY_LAP_ERROR,
  }),
  POSITION_QUALY: (position: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.POSITION_QUALY, {
      position: position.toString(),
    }),
    es: replaceTemplateString(es_messages.POSITION_QUALY, {
      position: position.toString(),
    }),
    fr: replaceTemplateString(fr_messages.POSITION_QUALY, {
      position: position.toString(),
    }),
    tr: replaceTemplateString(tr_messages.POSITION_QUALY, {
      position: position.toString(),
    }),
    pt: replaceTemplateString(pt_messages.POSITION_QUALY, {
      position: position.toString(),
    }),
  }),
  ERROR_POSITION_QUALY: (): LocalizedMessageFunction => ({
    en: en_messages.ERROR_POSITION_QUALY,
    es: es_messages.ERROR_POSITION_QUALY,
    fr: fr_messages.ERROR_POSITION_QUALY,
    tr: tr_messages.ERROR_POSITION_QUALY,
    pt: pt_messages.ERROR_POSITION_QUALY,
  }),
  CUTTED_TRACK: (seconds: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CUTTED_TRACK, {
      seconds: seconds.toString(),
    }),
    es: replaceTemplateString(es_messages.CUTTED_TRACK, {
      seconds: seconds.toString(),
    }),
    fr: replaceTemplateString(fr_messages.CUTTED_TRACK, {
      seconds: seconds.toString(),
    }),
    tr: replaceTemplateString(tr_messages.CUTTED_TRACK, {
      seconds: seconds.toString(),
    }),
    pt: replaceTemplateString(pt_messages.CUTTED_TRACK, {
      seconds: seconds.toString(),
    }),
  }),
  NEED_PIT_THIS_LAP: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.NEED_PIT_THIS_LAP, {}),
    es: replaceTemplateString(es_messages.NEED_PIT_THIS_LAP, {}),
    fr: replaceTemplateString(fr_messages.NEED_PIT_THIS_LAP, {}),
    tr: replaceTemplateString(tr_messages.NEED_PIT_THIS_LAP, {}),
    pt: replaceTemplateString(pt_messages.NEED_PIT_THIS_LAP, {}),
  }),
  DSQ_MINIMUM_PITS: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.DSQ_MINIMUM_PITS, {}),
    es: replaceTemplateString(es_messages.DSQ_MINIMUM_PITS, {}),
    fr: replaceTemplateString(fr_messages.DSQ_MINIMUM_PITS, {}),
    tr: replaceTemplateString(tr_messages.DSQ_MINIMUM_PITS, {}),
    pt: replaceTemplateString(pt_messages.DSQ_MINIMUM_PITS, {}),
  }),
  YOU_CAN_LEAVE_THE_BOX: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.YOU_CAN_LEAVE_THE_BOX, {}),
    es: replaceTemplateString(es_messages.YOU_CAN_LEAVE_THE_BOX, {}),
    fr: replaceTemplateString(fr_messages.YOU_CAN_LEAVE_THE_BOX, {}),
    tr: replaceTemplateString(tr_messages.YOU_CAN_LEAVE_THE_BOX, {}),
    pt: replaceTemplateString(pt_messages.YOU_CAN_LEAVE_THE_BOX, {}),
  }),
  YOU_WERENT_RACING_BEFORE: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.YOU_WERENT_RACING_BEFORE, {}),
    es: replaceTemplateString(es_messages.YOU_WERENT_RACING_BEFORE, {}),
    fr: replaceTemplateString(fr_messages.YOU_WERENT_RACING_BEFORE, {}),
    tr: replaceTemplateString(tr_messages.YOU_WERENT_RACING_BEFORE, {}),
    pt: replaceTemplateString(pt_messages.YOU_WERENT_RACING_BEFORE, {}),
  }),
  ALREADY_RACING: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.ALREADY_RACING, {}),
    es: replaceTemplateString(es_messages.ALREADY_RACING, {}),
    fr: replaceTemplateString(fr_messages.ALREADY_RACING, {}),
    tr: replaceTemplateString(tr_messages.ALREADY_RACING, {}),
    pt: replaceTemplateString(pt_messages.ALREADY_RACING, {}),
  }),
  THE_JOIN_TIME_IS_OVER: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.THE_JOIN_TIME_IS_OVER, {}),
    es: replaceTemplateString(es_messages.THE_JOIN_TIME_IS_OVER, {}),
    fr: replaceTemplateString(fr_messages.THE_JOIN_TIME_IS_OVER, {}),
    tr: replaceTemplateString(tr_messages.THE_JOIN_TIME_IS_OVER, {}),
    pt: replaceTemplateString(pt_messages.THE_JOIN_TIME_IS_OVER, {}),
  }),
  CAME_BACK_RACE_ONE: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CAME_BACK_RACE_ONE, {}),
    es: replaceTemplateString(es_messages.CAME_BACK_RACE_ONE, {}),
    fr: replaceTemplateString(fr_messages.CAME_BACK_RACE_ONE, {}),
    tr: replaceTemplateString(tr_messages.CAME_BACK_RACE_ONE, {}),
    pt: replaceTemplateString(pt_messages.CAME_BACK_RACE_ONE, {}),
  }),
  TYPE_REJOIN: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYPE_REJOIN, {}),
    es: replaceTemplateString(es_messages.TYPE_REJOIN, {}),
    fr: replaceTemplateString(fr_messages.TYPE_REJOIN, {}),
    tr: replaceTemplateString(tr_messages.TYPE_REJOIN, {}),
    pt: replaceTemplateString(pt_messages.TYPE_REJOIN, {}),
  }),
  CANNOT_LEAVE_BOX: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CANNOT_LEAVE_BOX, {}),
    es: replaceTemplateString(es_messages.CANNOT_LEAVE_BOX, {}),
    fr: replaceTemplateString(fr_messages.CANNOT_LEAVE_BOX, {}),
    tr: replaceTemplateString(tr_messages.CANNOT_LEAVE_BOX, {}),
    pt: replaceTemplateString(pt_messages.CANNOT_LEAVE_BOX, {}),
  }),
  WHO_IS_AFK_SECTORS: (
    player: string,
    sector: number,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.WHO_IS_AFK_SECTORS, {
      player: player.toString(),
      sector: sector.toString(),
    }),
    es: replaceTemplateString(es_messages.WHO_IS_AFK_SECTORS, {
      player: player.toString(),
      sector: sector.toString(),
    }),
    fr: replaceTemplateString(fr_messages.WHO_IS_AFK_SECTORS, {
      player: player.toString(),
      sector: sector.toString(),
    }),
    tr: replaceTemplateString(tr_messages.WHO_IS_AFK_SECTORS, {
      player: player.toString(),
      sector: sector.toString(),
    }),
    pt: replaceTemplateString(pt_messages.WHO_IS_AFK_SECTORS, {
      player: player.toString(),
      sector: sector.toString(),
    }),
  }),
  WHO_IS_AFK: (player: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.WHO_IS_AFK, {
      player: player.toString(),
    }),
    es: replaceTemplateString(es_messages.WHO_IS_AFK, {
      player: player.toString(),
    }),
    fr: replaceTemplateString(fr_messages.WHO_IS_AFK, {
      player: player.toString(),
    }),
    tr: replaceTemplateString(tr_messages.WHO_IS_AFK, {
      player: player.toString(),
    }),
    pt: replaceTemplateString(pt_messages.WHO_IS_AFK, {
      player: player.toString(),
    }),
  }),
  TYRES_ABOUT_TO_PUNCTURE: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TYRES_ABOUT_TO_PUNCTURE, {}),
    es: replaceTemplateString(es_messages.TYRES_ABOUT_TO_PUNCTURE, {}),
    fr: replaceTemplateString(fr_messages.TYRES_ABOUT_TO_PUNCTURE, {}),
    tr: replaceTemplateString(tr_messages.TYRES_ABOUT_TO_PUNCTURE, {}),
    pt: replaceTemplateString(pt_messages.TYRES_ABOUT_TO_PUNCTURE, {}),
  }),
  INVALID_LAP_CUT: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.INVALID_LAP_CUT, {}),
    es: replaceTemplateString(es_messages.INVALID_LAP_CUT, {}),
    fr: replaceTemplateString(fr_messages.INVALID_LAP_CUT, {}),
    tr: replaceTemplateString(tr_messages.INVALID_LAP_CUT, {}),
    pt: replaceTemplateString(pt_messages.INVALID_LAP_CUT, {}),
  }),
  SOFT_CUT_PENALTY: (): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.SOFT_CUT_PENALTY, {}),
    es: replaceTemplateString(es_messages.SOFT_CUT_PENALTY, {}),
    fr: replaceTemplateString(fr_messages.SOFT_CUT_PENALTY, {}),
    tr: replaceTemplateString(tr_messages.SOFT_CUT_PENALTY, {}),
    pt: replaceTemplateString(pt_messages.SOFT_CUT_PENALTY, {}),
  }),
  TWO_LAPS: (currentLap: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TWO_LAPS, {
      currentLap: currentLap.toString(),
    }),
    es: replaceTemplateString(es_messages.TWO_LAPS, {
      currentLap: currentLap.toString(),
    }),
    fr: replaceTemplateString(fr_messages.TWO_LAPS, {
      currentLap: currentLap.toString(),
    }),
    tr: replaceTemplateString(tr_messages.TWO_LAPS, {
      currentLap: currentLap.toString(),
    }),
    pt: replaceTemplateString(pt_messages.TWO_LAPS, {
      currentLap: currentLap.toString(),
    }),
  }),
  BR_ELIMINATED: (name: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BR_ELIMINATED, {
      name: name.toString(),
    }),
    es: replaceTemplateString(es_messages.BR_ELIMINATED, {
      name: name.toString(),
    }),
    fr: replaceTemplateString(fr_messages.BR_ELIMINATED, {
      name: name.toString(),
    }),
    tr: replaceTemplateString(tr_messages.BR_ELIMINATED, {
      name: name.toString(),
    }),
    pt: replaceTemplateString(pt_messages.BR_ELIMINATED, {
      name: name.toString(),
    }),
  }),
  BR_REMAINING: (remaining: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BR_REMAINING, {
      remaining: remaining.toString(),
    }),
    es: replaceTemplateString(es_messages.BR_REMAINING, {
      remaining: remaining.toString(),
    }),
    fr: replaceTemplateString(fr_messages.BR_REMAINING, {
      remaining: remaining.toString(),
    }),
    tr: replaceTemplateString(tr_messages.BR_REMAINING, {
      remaining: remaining.toString(),
    }),
    pt: replaceTemplateString(pt_messages.BR_REMAINING, {
      remaining: remaining.toString(),
    }),
  }),
  BR_WINNER: (name: string, eliminated: number): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.BR_WINNER, {
      name: name.toString(),
      eliminated: eliminated.toString(),
    }),
    es: replaceTemplateString(es_messages.BR_WINNER, {
      name: name.toString(),
      eliminated: eliminated.toString(),
    }),
    fr: replaceTemplateString(fr_messages.BR_WINNER, {
      name: name.toString(),
      eliminated: eliminated.toString(),
    }),
    tr: replaceTemplateString(tr_messages.BR_WINNER, {
      name: name.toString(),
      eliminated: eliminated.toString(),
    }),
    pt: replaceTemplateString(pt_messages.BR_WINNER, {
      name: name.toString(),
      eliminated: eliminated.toString(),
    }),
  }),

  CLEAR_START: (): LocalizedMessageFunction => ({
    en: "☀️ Clear skies at start.",
    es: "☀️ Cielo despejado al inicio.",
    fr: "☀️ Ciel dégagé au début.",
    tr: "☀️ Başlangıçta gökyüzü açık.",
    pt: "☀️ Céu limpo no início da sessão.",
  }),
  RAIN_ALREADY_STARTED: (): LocalizedMessageFunction => ({
    en: "🌧️ Starting under rain!",
    es: "🌧️ ¡Empezamos con lluvia!",
    fr: "🌧️ On commence sous la pluie !",
    tr: "🌧️ Yağmur altında başlıyoruz!",
    pt: "🌧️ A sessão já começa sob chuva!",
  }),
  RAIN_ALREADY_STARTED_SECTORS: (sectors: string): LocalizedMessageFunction => ({
    en: `Rain at race start in sectors ${sectors}.`,
    es: `Lluvia al inicio en los sectores ${sectors}.`,
    fr: `Pluie au depart dans les secteurs ${sectors}.`,
    tr: `Yaris basinda ${sectors}. sektorlerde yagmur var.`,
    pt: `Esta chovendo no inicio nos setores ${sectors}.`,
  }),
  TRACK_ALREADY_WET: (): LocalizedMessageFunction => ({
    en: "💧 Track is already wet.",
    es: "💧 La pista ya está mojada.",
    fr: "💧 La piste est déjà mouillée.",
    tr: "💧 Pist zaten ıslak.",
    pt: "💧 A pista já está molhada.",
  }),
  TRACK_ALREADY_WET_NO_RAIN: (): LocalizedMessageFunction => ({
    en: "It is not raining, but the track is wet.",
    es: "No esta lloviendo, pero la pista esta mojada.",
    fr: "Il ne pleut pas, mais la piste est mouillee.",
    tr: "Yagmur yok, ama pist islak.",
    pt: "Nao esta chovendo, mas a pista esta molhada.",
  }),
  TRACK_ALREADY_WET_SECTORS_NO_RAIN: (sectors: string): LocalizedMessageFunction => ({
    en: `It is not raining, but the track is wet in sectors ${sectors}.`,
    es: `No esta lloviendo, pero la pista esta mojada en los sectores ${sectors}.`,
    fr: `Il ne pleut pas, mais la piste est mouillee dans les secteurs ${sectors}.`,
    tr: `Yagmur yok, ama ${sectors}. sektorlerde pist islak.`,
    pt: `Nao esta chovendo, mas a pista esta molhada nos setores ${sectors}.`,
  }),
  NO_RAIN_START: (): LocalizedMessageFunction => ({
    en: "It is not raining.",
    es: "No esta lloviendo.",
    fr: "Il ne pleut pas.",
    tr: "Yagmur yok.",
    pt: "Nao esta chovendo.",
  }),
  RAIN_STARTED: (): LocalizedMessageFunction => ({
    en: "🌧️ IT'S RAINING NOW!",
    es: "🌧️ ¡EMPEZÓ A LLOVER!",
    fr: "🌧️ IL PLEUT MAINTENANT !",
    tr: "🌧️ YAĞMUR BAŞLADI!",
    pt: "🌧️ COMEÇOU A CHOVER AGORA!",
  }),
  RAIN_STOPPED: (): LocalizedMessageFunction => ({
    en: "🌤️ The rain has stopped.",
    es: "🌤️ La lluvia ha parado.",
    fr: "🌤️ La pluie s'est arrêtée.",
    tr: "🌤️ Yağmur durdu.",
    pt: "🌤️ A chuva parou.",
  }),
  TRACK_WET: (): LocalizedMessageFunction => ({
    en: "🌊 TRACK SOAKED (100%)",
    es: "🌊 PISTA EMPAPADA (100%)",
    fr: "🌊 PISTE TREMPÉE (100%)",
    tr: "🌊 PİST SIRILSIKLAM (100%)",
    pt: "🌊 PISTA ENCHARCADA (100% MOLHADA)",
  }),
  TRACK_DRY: (): LocalizedMessageFunction => ({
    en: "🏎️ Dry line appearing.",
    es: "🏎️ Carril seco aparecendo.",
    fr: "🏎️ Trajectoire sèche visible.",
    tr: "🏎️ Kuru hat oluşuyor.",
    pt: "🏎️ A pista está secando, trilho seco aparente.",
  }),
  CLOUDS_FORMING: (): LocalizedMessageFunction => ({
    en: "☁️ Heavy clouds arriving.",
    es: "☁️ Nubes pesadas llegando.",
    fr: "☁️ Nuages lourds arrivent.",
    tr: "☁️ Ağır bulutlar geliyor.",
    pt: "☁️ Nuvens pesadas se aproximando.",
  }),
  RAIN_IN_1_MIN: (): LocalizedMessageFunction => ({
    en: "⏳ RAIN IN 1 MINUTE!",
    es: "⏳ ¡LLUVIA EN 1 MINUTO!",
    fr: "⏳ PLUIE DANS 1 MINUTE !",
    tr: "⏳ 1 DAKİKA İÇİNDE YAĞMUR!",
    pt: "⏳ CHUVA CHEGANDO EM 1 MINUTO!",
  }),
  RAIN_STOPPING_1_MIN: (): LocalizedMessageFunction => ({
    en: "⏳ Rain stops in 1 min.",
    es: "⏳ Lluvia para en 1 min.",
    fr: "⏳ Fin de pluie dans 1 min.",
    tr: "⏳ Yağmur 1 dk içinde biter.",
    pt: "⏳ A chuva deve parar em 1 minuto.",
  }),
  RAIN_INTENSIFYING: (): LocalizedMessageFunction => ({
    en: "⛈️ Rain is getting HEAVIER!",
    es: "⛈️ ¡Aumenta la INTENSIDAD!",
    fr: "⛈️ La pluie REDOUBLE !",
    tr: "⛈️ Yağmur ŞİDDETLENİYOR!",
    pt: "⛈️ A chuva está APERTANDO, cuidado!",
  }),
  RAIN_WEAKENING: (): LocalizedMessageFunction => ({
    en: "🌦️ Rain is weakening.",
    es: "🌦️ La lluvia disminuye.",
    fr: "🌦️ La pluie faiblit.",
    tr: "🌦️ Yağmur hafifliyor.",
    pt: "🌦️ A chuva está perdendo força.",
  }),
  SECTOR_DIFFERENCE: (): LocalizedMessageFunction => ({
    en: "📊 Water varies by sector!",
    es: "📊 ¡Agua varia por sector!",
    fr: "📊 L'eau varie par secteur !",
    tr: "📊 Sektöre göre su değişiyor!",
    pt: "📊 Nível de água diferente entre os setores! (Pista mista)",
  }),
  MANAGE_TYRES_MISSING_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.MANAGE_TYRES_MISSING_ARGUMENT,
    es: es_messages.MANAGE_TYRES_MISSING_ARGUMENT,
    fr: fr_messages.MANAGE_TYRES_MISSING_ARGUMENT,
    tr: tr_messages.MANAGE_TYRES_MISSING_ARGUMENT,
    pt: pt_messages.MANAGE_TYRES_MISSING_ARGUMENT,
  }),
  MANAGE_TYRES_INVALID_ARGUMENT: (): LocalizedMessageFunction => ({
    en: en_messages.MANAGE_TYRES_INVALID_ARGUMENT,
    es: es_messages.MANAGE_TYRES_INVALID_ARGUMENT,
    fr: fr_messages.MANAGE_TYRES_INVALID_ARGUMENT,
    tr: tr_messages.MANAGE_TYRES_INVALID_ARGUMENT,
    pt: pt_messages.MANAGE_TYRES_INVALID_ARGUMENT,
  }),
  MANAGE_TYRES_SUCCESS: (enabled: boolean): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.MANAGE_TYRES_SUCCESS, {
      enabled: enabled.toString(),
    }),
    es: replaceTemplateString(es_messages.MANAGE_TYRES_SUCCESS, {
      enabled: enabled.toString(),
    }),
    fr: replaceTemplateString(fr_messages.MANAGE_TYRES_SUCCESS, {
      enabled: enabled.toString(),
    }),
    tr: replaceTemplateString(tr_messages.MANAGE_TYRES_SUCCESS, {
      enabled: enabled.toString(),
    }),
    pt: replaceTemplateString(pt_messages.MANAGE_TYRES_SUCCESS, {
      enabled: enabled.toString(),
    }),
  }),
  CRASH_WALL_DETECTED: (
    playerName: string,
    index: string,
    speed: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CRASH_WALL_DETECTED, {
      playerName,
      index,
      speed,
    }),
    es: replaceTemplateString(es_messages.CRASH_WALL_DETECTED, {
      playerName,
      index,
      speed,
    }),
    fr: replaceTemplateString(fr_messages.CRASH_WALL_DETECTED, {
      playerName,
      index,
      speed,
    }),
    tr: replaceTemplateString(tr_messages.CRASH_WALL_DETECTED, {
      playerName,
      index,
      speed,
    }),
    pt: replaceTemplateString(pt_messages.CRASH_WALL_DETECTED, {
      playerName,
      index,
      speed,
    }),
  }),
  CAR_DAMAGE_TAKEN: (
    damageTaken: string,
    newDamage: string,
  ): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.CAR_DAMAGE_TAKEN, {
      damageTaken,
      newDamage,
    }),
    es: replaceTemplateString(es_messages.CAR_DAMAGE_TAKEN, {
      damageTaken,
      newDamage,
    }),
    fr: replaceTemplateString(fr_messages.CAR_DAMAGE_TAKEN, {
      damageTaken,
      newDamage,
    }),
    tr: replaceTemplateString(tr_messages.CAR_DAMAGE_TAKEN, {
      damageTaken,
      newDamage,
    }),
    pt: replaceTemplateString(pt_messages.CAR_DAMAGE_TAKEN, {
      damageTaken,
      newDamage,
    }),
  }),
  CRASH_WALL_WARNING: (): LocalizedMessageFunction => ({
    en: en_messages.CRASH_WALL_WARNING,
    es: es_messages.CRASH_WALL_WARNING,
    fr: fr_messages.CRASH_WALL_WARNING,
    tr: tr_messages.CRASH_WALL_WARNING,
    pt: pt_messages.CRASH_WALL_WARNING,
  }),
  CRASH_WALL_INVALID_LAP: (): LocalizedMessageFunction => ({
    en: en_messages.CRASH_WALL_INVALID_LAP,
    es: es_messages.CRASH_WALL_INVALID_LAP,
    fr: fr_messages.CRASH_WALL_INVALID_LAP,
    tr: tr_messages.CRASH_WALL_INVALID_LAP,
    pt: pt_messages.CRASH_WALL_INVALID_LAP,
  }),
  DAMAGE_ENABLED: (): LocalizedMessageFunction => ({
    en: en_messages.DAMAGE_ENABLED,
    es: es_messages.DAMAGE_ENABLED,
    fr: fr_messages.DAMAGE_ENABLED,
    tr: tr_messages.DAMAGE_ENABLED,
    pt: pt_messages.DAMAGE_ENABLED,
  }),
  DAMAGE_DISABLED: (): LocalizedMessageFunction => ({
    en: en_messages.DAMAGE_DISABLED,
    es: es_messages.DAMAGE_DISABLED,
    fr: fr_messages.DAMAGE_DISABLED,
    tr: tr_messages.DAMAGE_DISABLED,
    pt: pt_messages.DAMAGE_DISABLED,
  }),
  TOGGLE_SYSTEM_NOT_FOUND: (system: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.TOGGLE_SYSTEM_NOT_FOUND, {
      system,
    }),
    es: replaceTemplateString(es_messages.TOGGLE_SYSTEM_NOT_FOUND, {
      system,
    }),
    fr: replaceTemplateString(fr_messages.TOGGLE_SYSTEM_NOT_FOUND, {
      system,
    }),
    tr: replaceTemplateString(tr_messages.TOGGLE_SYSTEM_NOT_FOUND, {
      system,
    }),
    pt: replaceTemplateString(pt_messages.TOGGLE_SYSTEM_NOT_FOUND, {
      system,
    }),
  }),
  TOGGLE_SYSTEM_VALID_OPTIONS: (): LocalizedMessageFunction => ({
    en: en_messages.TOGGLE_SYSTEM_VALID_OPTIONS,
    es: es_messages.TOGGLE_SYSTEM_VALID_OPTIONS,
    fr: fr_messages.TOGGLE_SYSTEM_VALID_OPTIONS,
    tr: tr_messages.TOGGLE_SYSTEM_VALID_OPTIONS,
    pt: pt_messages.TOGGLE_SYSTEM_VALID_OPTIONS,
  }),
  CRASH_WALL_SLOWDOWN_ENABLED: (): LocalizedMessageFunction => ({
    en: en_messages.CRASH_WALL_SLOWDOWN_ENABLED,
    es: es_messages.CRASH_WALL_SLOWDOWN_ENABLED,
    fr: fr_messages.CRASH_WALL_SLOWDOWN_ENABLED,
    tr: tr_messages.CRASH_WALL_SLOWDOWN_ENABLED,
    pt: pt_messages.CRASH_WALL_SLOWDOWN_ENABLED,
  }),
  CRASH_WALL_SLOWDOWN_DISABLED: (): LocalizedMessageFunction => ({
    en: en_messages.CRASH_WALL_SLOWDOWN_DISABLED,
    es: es_messages.CRASH_WALL_SLOWDOWN_DISABLED,
    fr: fr_messages.CRASH_WALL_SLOWDOWN_DISABLED,
    tr: tr_messages.CRASH_WALL_SLOWDOWN_DISABLED,
    pt: pt_messages.CRASH_WALL_SLOWDOWN_DISABLED,
  }),
  TYRE_PUNCTURE_ENABLED: (): LocalizedMessageFunction => ({
    en: en_messages.TYRE_PUNCTURE_ENABLED,
    es: es_messages.TYRE_PUNCTURE_ENABLED,
    fr: fr_messages.TYRE_PUNCTURE_ENABLED,
    tr: tr_messages.TYRE_PUNCTURE_ENABLED,
    pt: pt_messages.TYRE_PUNCTURE_ENABLED,
  }),
  TYRE_PUNCTURE_DISABLED: (): LocalizedMessageFunction => ({
    en: en_messages.TYRE_PUNCTURE_DISABLED,
    es: es_messages.TYRE_PUNCTURE_DISABLED,
    fr: fr_messages.TYRE_PUNCTURE_DISABLED,
    tr: tr_messages.TYRE_PUNCTURE_DISABLED,
    pt: pt_messages.TYRE_PUNCTURE_DISABLED,
  }),
  REPAIR_NO_DAMAGE: (): LocalizedMessageFunction => ({
    en: en_messages.REPAIR_NO_DAMAGE,
    es: es_messages.REPAIR_NO_DAMAGE,
    fr: fr_messages.REPAIR_NO_DAMAGE,
    tr: tr_messages.REPAIR_NO_DAMAGE,
    pt: pt_messages.REPAIR_NO_DAMAGE,
  }),
  REPAIR_ALREADY_ACTIVE: (): LocalizedMessageFunction => ({
    en: en_messages.REPAIR_ALREADY_ACTIVE,
    es: es_messages.REPAIR_ALREADY_ACTIVE,
    fr: fr_messages.REPAIR_ALREADY_ACTIVE,
    tr: tr_messages.REPAIR_ALREADY_ACTIVE,
    pt: pt_messages.REPAIR_ALREADY_ACTIVE,
  }),
  REPAIR_IN_PIT_STOP: (): LocalizedMessageFunction => ({
    en: en_messages.REPAIR_IN_PIT_STOP,
    es: es_messages.REPAIR_IN_PIT_STOP,
    fr: fr_messages.REPAIR_IN_PIT_STOP,
    tr: tr_messages.REPAIR_IN_PIT_STOP,
    pt: pt_messages.REPAIR_IN_PIT_STOP,
  }),
  REPAIR_TYRES_BLOCKED: (): LocalizedMessageFunction => ({
    en: en_messages.REPAIR_TYRES_BLOCKED,
    es: es_messages.REPAIR_TYRES_BLOCKED,
    fr: fr_messages.REPAIR_TYRES_BLOCKED,
    tr: tr_messages.REPAIR_TYRES_BLOCKED,
    pt: pt_messages.REPAIR_TYRES_BLOCKED,
  }),
  REPAIR_STARTED: (seconds: string): LocalizedMessageFunction => ({
    en: replaceTemplateString(en_messages.REPAIR_STARTED, { seconds }),
    es: replaceTemplateString(es_messages.REPAIR_STARTED, { seconds }),
    fr: replaceTemplateString(fr_messages.REPAIR_STARTED, { seconds }),
    tr: replaceTemplateString(tr_messages.REPAIR_STARTED, { seconds }),
    pt: replaceTemplateString(pt_messages.REPAIR_STARTED, { seconds }),
  }),
  REPAIR_CANCELED: (): LocalizedMessageFunction => ({
    en: en_messages.REPAIR_CANCELED,
    es: es_messages.REPAIR_CANCELED,
    fr: fr_messages.REPAIR_CANCELED,
    tr: tr_messages.REPAIR_CANCELED,
    pt: pt_messages.REPAIR_CANCELED,
  }),
  REPAIR_FINISHED: (): LocalizedMessageFunction => ({
    en: en_messages.REPAIR_FINISHED,
    es: es_messages.REPAIR_FINISHED,
    fr: fr_messages.REPAIR_FINISHED,
    tr: tr_messages.REPAIR_FINISHED,
    pt: pt_messages.REPAIR_FINISHED,
  }),
};
