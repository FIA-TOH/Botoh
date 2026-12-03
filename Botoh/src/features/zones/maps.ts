import { sendErrorMessage, sendSuccessMessage } from "../chat/chat";
import { MESSAGES } from "../chat/messages";
import { Circuit } from "../../circuits/Circuit";

import { PODIUM } from "../../circuits/podium/podium";

import { MELBOURNE } from "../../circuits/melbourne/melbourne";
import { BAKU } from "../../circuits/baku/baku";
import { SPA } from "../../circuits/spa/spa";
import { IMOLA } from "../../circuits/imola/imola";
import { NURBURGRING } from "../../circuits/nurburgring/nurburgring";
import { SHANGHAI } from "../../circuits/shanghai/shanghai";
import { AUSTIN } from "../../circuits/austin/austin";
import { MONZA } from "../../circuits/monza/monza";
import { CANADA } from "../../circuits/canada/canada";
import { SEPANG } from "../../circuits/sepang/sepang";
import { BAHRAIN } from "../../circuits/bahrain/bahrain";
import { VALENCIA } from "../../circuits/valencia/valencia";
import { SILVERSTONE } from "../../circuits/silverstone/silverstone";
import { MONACO } from "../../circuits/monaco/monaco";
import { SOCHI } from "../../circuits/sochi/sochi";
import { PAUL_RICARD } from "../../circuits/paul_ricard/paul_ricard";
import { ISTANBUL } from "../../circuits/istanbul/istanbul";
import { SUZUKA } from "../../circuits/suzuka/suzuka";
import { INTERLAGOS } from "../../circuits/interlagos/interlagos";
import { ARGENTINA } from "../../circuits/argentina/argentina";

import { MARINA_BAY } from "../../circuits/marina_bay/marina_bay";
import { JEDDAH } from "../../circuits/jeddah/jeddah";
import { ABU_DHABI } from "../../circuits/abu_dhabi/abu_dhabi";
import { HOCKEN } from "../../circuits/hocken/hocken";
import { FUJI } from "../../circuits/fuji/fuji";
import { HUNGARY } from "../../circuits/hungary/hungary";
import { MEXICO } from "../../circuits/mexico/mexico";

import { AUSTRIA } from "../../circuits/austria/austria";
import { LAGUNA_SECA } from "../../circuits/laguna_seca/laguna_seca";
import { BALATON } from "../../circuits/balaton/balaton";
import { MIAMI } from "../../circuits/miami/miami";

import { NURBURGRINGNANO } from "../../circuits/nurburgring/nurburgringNano";
import { HUNGARYNANO } from "../../circuits/hungary/hungaryNano";

import { INDIANAPOLIS } from "../../circuits/indianapolis/indianapolis";
import { INDIANAPOLISLEAGUE } from "../../circuits/indianapolis/indianapolisLeague";

import { LEAGUE_MODE } from "../hostLeague/leagueMode";

import { SUZUKAPUBLIC } from "../../circuits/suzuka/suzukaPublic";
import { MELBOURNEPUBLIC } from "../../circuits/melbourne/melbournePublic";
import { BAKUPUBLIC } from "../../circuits/baku/bakuPublic";
import { SPAPUBLIC } from "../../circuits/spa/spaPublic";
import { IMOLAPUBLIC } from "../../circuits/imola/imolaPublic";
import { NURBURGRINGPUBLIC } from "../../circuits/nurburgring/nurburgringPublic";
import { SHANGHAIPUBLIC } from "../../circuits/shanghai/shanghaiPublic";
import { AUSTINPUBLIC } from "../../circuits/austin/austinPublic";
import { MONZAPUBLIC } from "../../circuits/monza/monzaPublic";
import { CANADAPUBLIC } from "../../circuits/canada/canadaPublic";
import { SEPANGPUBLIC } from "../../circuits/sepang/sepangPublic";
import { BAHRAINPUBLIC } from "../../circuits/bahrain/bahrainPublic";
import { VALENCIAPUBLIC } from "../../circuits/valencia/valenciaPublic";
import { SILVERSTONEPUBLIC } from "../../circuits/silverstone/silverstonePublic";
import { MONACOPUBLIC } from "../../circuits/monaco/monacoPublic";
import { SOCHIPUBLIC } from "../../circuits/sochi/sochiPublic";
import { PAUL_RICARDPUBLIC } from "../../circuits/paul_ricard/paul_ricardPublic";
import { ARGENTINAPUBLIC } from "../../circuits/argentina/argentinaPublic";
import { ISTANBULPUBLIC } from "../../circuits/istanbul/istanbulPublic";
import { MARINA_BAYPUBLIC } from "../../circuits/marina_bay/marina_bayPublic";
import { JEDDAHPUBLIC } from "../../circuits/jeddah/jeddahPublic";
import { ABU_DHABIPUBLIC } from "../../circuits/abu_dhabi/abu_dhabiPublic";
import { HOCKENPUBLIC } from "../../circuits/hocken/hockenPublic";
import { INTERLAGOSLEAGUE } from "../../circuits/interlagos/interlagosLeague";
import { WAITROOM } from "../../circuits/waitRoom/waitRoom";

import { WAITROOMQUALY } from "../../circuits/waitRoom/waitRoomQualy";
import { gameMode, GameMode } from "../changeGameState/changeGameModes";
import { emitPitWallMapChange } from "../integrations/pitWallSync";
import { LAS_VEGAS } from "../../circuits/las_vegas/las_vegas";
import { LAS_VEGASPUBLIC } from "../../circuits/las_vegas/las_vegasPublic";
import { ZANDVOORT } from "../../circuits/zandvoort/zandvoort";
import { BARCELONA } from "../../circuits/barcelona/barcelona";
import { DAYTONA } from "../../circuits/daytona/daytona";
import { CANO } from "../../circuits/cano/cano";
import { CANOPUBLIC } from "../../circuits/cano/canoPublic";
import { VIRGINIA } from "../../circuits/virginia/virginia";
import { YAS_MARINA_NANO } from "../../circuits/abu_dhabi/yas_marina_nano";
import { TANDIL } from "../../circuits/tandil/tandil";
import { COLORADO } from "../../circuits/colorado/colorado";
import { RIVADAVIA } from "../../circuits/rivadavia/rivadavia";
import { AUSTIN_CRESPO } from "../../circuits/austin/austin_crespo";
import { SEXCANO } from "../../circuits/sexcano/sexcano";
import { MEERSBURG } from "../../circuits/meersburg/meersburg";
import { IMOLATESTE } from "../../circuits/imola/imolaTeste";
import { MIAMISEASONTRES } from "../../circuits/miami/miamiSeasonTres";
import { BAHRAINSEASONTRES } from "../../circuits/bahrain/bahrainSeasonTres";
import { SEPANGSEASONTRES } from "../../circuits/sepang/sepangSeasonTres";
import { SHANGHAISEASONTRES } from "../../circuits/shanghai/shanghaiSeasonTres";
import { KYALAMISEASONTRES } from "../../circuits/kyalami/kyalamiSeasonTres";
import { MIAMIPUBLIC } from "../../circuits/miami/miamiPublic";
import { MONACOSEASONTRES } from "../../circuits/monaco/monacoSeasonTres";
import { KYALAMIPUBLIC } from "../../circuits/kyalami/kyalamiPublic";
import { INTERLAGOSPUBLIC } from "../../circuits/interlagos/interlagosPublic";
import { BARCELONASEASONTRES } from "../../circuits/barcelona/barcelonaSeasonTres";
import { SILVERSTONESEASONTRES } from "../../circuits/silverstone/silverstoneSeasonTres";
import { MONZASEASONTRES } from "../../circuits/monza/monzaSeasonTres";
import { SPASEASONTRES } from "../../circuits/spa/spaSeasonTres";
import { BAKUSEASONTRES } from "../../circuits/baku/bakuSeasonTres";
import { INDIANAPOLISSEASONTRES } from "../../circuits/indianapolis/indianapolisSeasonTres";
import { AUSTINSEASONTRES } from "../../circuits/austin/austinSeasonTres";
import { ARGENTINASEASONTRES } from "../../circuits/argentina/argentinaSeasonTres";
import { WAITROOMEVENT } from "../../circuits/waitRoom/waitRoomEvent";
import { SHIRYU } from "../../circuits/shiryu/shiryu";
import { INTERLAGOSSEASONTRES } from "../../circuits/interlagos/interlagosSeasonTres";
import { LEMANSNIGHT } from "../../circuits/le_mans/lemansnight";
import { LEMANSDAY } from "../../circuits/le_mans/lemansday";
import { DAYTOHNAWECNIGHT } from "../../circuits/daytona/daytohnawecnight";
import { DAYTOHNAWECDAY } from "../../circuits/daytona/daytohnawecday";
import { SEBRING } from "../../circuits/sebring/sebring";
import { NORDEN } from "../../circuits/norden/norde";


// import {DAYTONA} from "../circuits/daytona/daytona";
// import {BARCELONA} from "../circuits/barcelona/barcelona";
// import {MACAU} from "../circuits/macau/macau";
// import {WALES} from "../circuits/wales/wales";
// import {NETHERLANDS} from "../circuits/netherlands/netherlands";
// import {ALGARVE} from "../circuits/algarve/algarve";
// import {TARNOW} from "../circuits/tarnow/tarnow";

export const CIRCUITS: Circuit[] = LEAGUE_MODE
  ? [
    IMOLATESTE,
    MIAMISEASONTRES,
    BAHRAINSEASONTRES,
    SEPANGSEASONTRES,
    SHANGHAISEASONTRES,
    KYALAMISEASONTRES,
    MONACOSEASONTRES,
    BARCELONASEASONTRES,
    SILVERSTONESEASONTRES,
    MONZASEASONTRES,
    SPASEASONTRES,
    BAKUSEASONTRES,
    INDIANAPOLISSEASONTRES,
    AUSTINSEASONTRES,
    ARGENTINASEASONTRES,
    INTERLAGOSSEASONTRES,
    WAITROOMEVENT,
      IMOLA,
      SUZUKA,
      MELBOURNE,
      BAKU,
      SPA,
      NURBURGRING,
      SHANGHAI,
      AUSTIN,
      MONZA,
      CANADA,
      SEPANG,
      BAHRAIN,
      VALENCIA,
      SILVERSTONE,
      MONACO,
      SOCHI,
      PAUL_RICARD,
      ISTANBUL,
      INTERLAGOS,
      ARGENTINA,
      MARINA_BAY,
      JEDDAH,
      ABU_DHABI,
      HOCKEN,
      FUJI,
      HUNGARY,
      AUSTRIA,
      LAGUNA_SECA,
      BALATON,
      MEXICO,
      MIAMI,
      NURBURGRINGNANO,
      HUNGARYNANO,
      LAS_VEGAS,
      INTERLAGOSLEAGUE,
      ZANDVOORT,
      BARCELONA,
      CANO,
      VIRGINIA,
      TANDIL,
      COLORADO,
      AUSTIN_CRESPO,
      YAS_MARINA_NANO,
      RIVADAVIA,
      SEXCANO,
      MEERSBURG,
          SHIRYU,
      INDIANAPOLIS,
      LEMANSNIGHT,
      LEMANSDAY,
      DAYTOHNAWECNIGHT,
      DAYTOHNAWECDAY,
      SEBRING,
      NORDEN,
      PODIUM,
      WAITROOM,
    ]
  : [
      SUZUKAPUBLIC,
      MELBOURNEPUBLIC,
      BAKUPUBLIC,
      SPAPUBLIC,
      IMOLAPUBLIC,
      NURBURGRINGPUBLIC,
      SHANGHAIPUBLIC,
      AUSTINPUBLIC,
      MONZAPUBLIC,
      CANADAPUBLIC,
      SEPANGPUBLIC,
      VALENCIAPUBLIC,
      MONACOPUBLIC,
      BAHRAINPUBLIC,
      MIAMIPUBLIC,
      SILVERSTONEPUBLIC,
      KYALAMIPUBLIC,
      SOCHIPUBLIC,
      ISTANBULPUBLIC,
      INTERLAGOSPUBLIC,
      ARGENTINAPUBLIC,
      WAITROOM,
      WAITROOMQUALY,
    ];

     
      // PAUL_RICARDPUBLIC,
     
      // MARINA_BAYPUBLIC,
      // JEDDAHPUBLIC,
      // ABU_DHABIPUBLIC,
      // HOCKENPUBLIC,
      // FUJI,
      // HUNGARY,
      // BALATON,
      // AUSTRIA,
      // LAGUNA_SECA,
      // MEXICO,
      // MIAMI,
      // LAS_VEGASPUBLIC,
      // ZANDVOORT,
      // BARCELONA,
      // CANOPUBLIC,

export const CIRCUIT_FILE_NAMES: string[] = LEAGUE_MODE
  ? [
      "imolaTeste.hbs",
      "miamiSeasonTres.hbs",
      "bahrainSeasonTres.hbs",
      "sepangSeasonTres.hbs",
      "shanghaiSeasonTres.hbs",
      "kyalamiSeasonTres.hbs",
      "monacoSeasonTres.hbs",
      "barcelonaSeasonTres.hbs",
      "silverstoneSeasonTres.hbs",
      "monzaSeasonTres.hbs",
      "spaSeasonTres.hbs",
      "bakuSeasonTres.hbs",
      "indianapolisSeasonTres.hbs",
      "austinSeasonTres.hbs",
      "argentinaSeasonTres.hbs",
      "interlagosSeasonTres.hbs",
      "waitRoomEvent.hbs",
      "imola.hbs",
      "suzuka.hbs",
      "melbourne.hbs",
      "baku.hbs",
      "spa.hbs",
      "nurburgring.hbs",
      "shanghai.hbs",
      "austin.hbs",
      "monza.hbs",
      "canada.hbs",
      "sepang.hbs",
      "bahrain.hbs",
      "valencia.hbs",
      "silverstone.hbs",
      "monaco.hbs",
      "sochi.hbs",
      "paul_ricard.hbs",
      "istanbul.hbs",
      "interlagos.hbs",
      "argentina.hbs",
      "marina_bay.hbs",
      "jeddah.hbs",
      "abu_dhabi.hbs",
      "hocken.hbs",
      "fuji.hbs",
      "hungary.hbs",
      "austria.hbs",
      "laguna_seca.hbs",
      "balaton.hbs",
      "mexico.hbs",
      "miami.hbs",
      "nurburgringNano.hbs",
      "hungaryNano.hbs",
      "las_vegas.hbs",
      "interlagos.hbs",
      "zandvoort.hbs",
      "barcelona.hbs",
      "cano.hbs",
      "virginia.hbs",
      "tandil.hbs",
      "colorado.hbs",
      "austin_crespo.hbs",
      "yas_marina_nano.hbs",
      "rivadavia.hbs",
      "sexcano.hbs",
      "meersburg.hbs",
      "shiryu.hbs",
      "indianapolis.hbs",
      "lemansnight.hbs",
        "lemansday.hbs",
      "daytohnawecnight.hbs",
      "daytohnawecday.hbs",
      "sebring.hbs",
      "norden.hbs",
      "podium.hbs",
      "waitRoom.hbs",
    ]
  : [
      "suzukaPublic.hbs",
      "melbournePublic.hbs",
      "bakuPublic.hbs",
      "spaPublic.hbs",
      "imolaPublic.hbs",
      "nurburgringPublic.hbs",
      "shanghaiPublic.hbs",
      "austinPublic.hbs",
      "monzaPublic.hbs",
      "canadaPublic.hbs",
      "sepangPublic.hbs",
      "valenciaPublic.hbs",
      "monacoPublic.hbs",
      "bahrainPublic.hbs",
      "miamipublic.hbs",
      "silverstonePublic.hbs",
      "kyalamiPublic.hbs",
      "sochiPublic.hbs",
      "istanbulPublic.hbs",
      "interlagosPublic.hbs",
      "argentinaPublic.hbs",
      "waitRoom.hbs",
      "waitRoomQualy.hbs",
    ];

export let currentMapIndex = 0;
let lastPublicRaceMapIndex = 0;

export function isPublicWaitingMapIndex(index = currentMapIndex): boolean {
  if (LEAGUE_MODE) return false;

  const circuitName = CIRCUITS[index]?.info?.name;
  return circuitName === "Wait Room - By Ximb" || circuitName === "Wait Qualy Room - By Ximb";
}

export function getLastPublicRaceMapIndex(): number {
  if (LEAGUE_MODE) return currentMapIndex;

  if (
    lastPublicRaceMapIndex < 0
    || lastPublicRaceMapIndex >= CIRCUITS.length
    || isPublicWaitingMapIndex(lastPublicRaceMapIndex)
  ) {
    return 0;
  }

  return lastPublicRaceMapIndex;
}

function handleMapError(room: RoomObject) {
  const admins = room.getPlayerList().filter((p) => p.admin);

  if (admins.length >= 1) {
    admins.forEach((p) => {
      sendErrorMessage(room, MESSAGES.CHANGE_MAP_FAILURE(), p.id);
    });
    return;
  }
  sendErrorMessage(room, MESSAGES.CHANGE_MAP_FAILURE());
}
export function handleChangeMap(index: number, room: RoomObject) {
  if (index < 0 || index >= CIRCUITS.length) {
    handleMapError(room);
    return;
  }

  try {
    currentMapIndex = index;

    if (!LEAGUE_MODE && !isPublicWaitingMapIndex(index)) {
      lastPublicRaceMapIndex = index;
    }

    room.setCustomStadium(CIRCUITS[currentMapIndex].map);
    emitPitWallMapChange(CIRCUIT_FILE_NAMES[currentMapIndex] || "unknown.hbs");

    if (gameMode !== GameMode.WAITING) {
      sendSuccessMessage(
        room,
        MESSAGES.CHANGE_MAP_SUCCESS(CIRCUITS[currentMapIndex].info.name),
      );
    }
  } catch (error) {
    handleMapError(room);
  }
}
