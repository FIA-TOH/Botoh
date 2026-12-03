import { log } from "../features/discord/logger";

const trackNameMapping: { [key: string]: string } = {
  melbourne: "Albert-Park Melbourne Circuit - By Ximb",
  imola: "Autodromo Imola - By Ximb",
  sepang: "Sepang F1 International Circuit - By Ximb",
  bahrein: "Sakhir Bahrain International Circuit - By Ximb",
  sochi: "Sochi Autodrom - By Ximb",
  monaco: "Circuit de Monaco - By Ximb",
  valencia: "Valencia Street Circuit - By Ximb",
  paulRicard: "Paul Ricard Circuit - By Ximb",
  silverstone: "Silverstone Circuit - By Ximb",
  spa: "Spa-Francorchamps - By Ximb",
  istanbul: "İstanbul Park - By Ximb",
  nurburgring: "Aramco Grosser Preis der Eifel - By Ximb",
  monza: "Autodromo Nazionale di Monza - By Ximb",
  canada: "Circuit Gilles Villeneuve - By Ximb",
  austin: "United States Grand Prix - By Ximb",
  shanghai: "Shanghai International Circuit - By Ximb",
  suzuka: "Suzuka International Circuit - By Ximb",
  interlagos: "Autodromo Interlagos - By Ximb",
  baku: "Baku City Circuit - By Ximb",
  argentina: "Autodromo Oscar Alfredo Galvez - By Ximb",
  marinaBay: "Marina Bay Street Circuit - By Ximb",
  jeddah: "Jeddah Street Circuit - By Ximb",
  yasMarina: "Yas Marina Circuit - By Ximb",
  yasMarinaNano: "Yas Marina Circuit By Nanoseb",
  hockenheimring: "Hockenheimring - By Ximb",
  fuji: "Fuji International - By Ximb",
  hungaroing: "Hungaroring - By Ximb",
  mexico: "Mexico City - Autodromo Hermanos Rodriquez By Ximb",
  austria: "Redbull Ring by Rodri",
  laguna_seca: "Laguna Seca by Rodri",
  balaton: "Balaton Park by Rodri",
  nurburgringNano: "Nurburgring GP By Nanoseb",
  hungaroingNano: "hungaroring By Nanoseb",
  indianapolis: "Indianapolis Motor Speedway - By Ximb",
  miami: "Miami by Rodri",
  las_vegas: "Las Vegas Strip Circuit - By Ximb",
  zandvoort: "Zandvoort by Rodri",
  barcelona: "Circuit de Barcelona-Catalunya by Rodri",
  daytona: "24H Daytona edited by Rodri&Samusca",
  lemansnight: "Le Mans Circuit - Night - By Rodri and Ximb",
  lemansday: "Le Mans Circuit - Day - By Rodri and Ximb",
  daytohnawecnight: "Daytohna 24hs Night by Rodri&Samusca&Ximb",
  daytohnawecday: "Daytohna 24hs Day by Rodri&Samusca&Ximb",
  sebring: "Sebring International Raceway By Nanoseb",
  norden: "Nurburgring Nordschleife By Nanoseb",
  cano: "Circuito Urbano de La Villa Cano - By Ximb",
  virginia: "Virginia International Raceway by DavidMC49",
  tandil: "Tandil City by Metilazo",
  colorado: "Colorado Street Circuit by New Era",
  rivadavia: "Callejero de Parque Rivadavia by Peter",
  austin_crespo: "Austin by Crespo",
  sexcano: "Cano Sexcuit by Rodri",
  meersburg: "Meersburg by Splinter",
    shiryu: "Shiryu Dragao by Rodri",
  imolaSeasonTres: "Autodromo Imola - By Ximb - NewgenV3",
  imolaTeste: "Autodromo Imola - By Ximb - Teste",
  miamiSeasonTres: "Miami by Rodri - NewgenV3",
  bahrainSeasonTres: "Sakhir Bahrain International Circuit - By Ximb - NewgenV3",
  sepangSeasonTres: "Sepang F1 International Circuit - By Ximb - NewgenV3",
  shanghaiSeasonTres: "Shanghai International Circuit - By Ximb - NewgenV3",
  kyalamiSeasonTres: "Kyalami Grand Prix Circuit By Ximb and Nanoseb - NewgenV3",
  monacoSeasonTres: "Circuit de Monaco - By Ximb - NewgenV3",
  barcelonaSeasonTres: "Circuit de Barcelona-Catalunya by Rodri - NewGenV3",
  silverstoneSeasonTres: "Silverstone Circuit - By Ximb - NewgenV3",
  monzaSeasonTres: "Autodromo Nazionale di Monza - By Ximb - NewgenV3",
  spaSeasonTres: "Spa-Francorchamps - By Ximb - NewGenV3",
   bakuSeasonTres: "Baku City Circuit - By Ximb - NewGenV3",
  indianapolisSeasonTres: "Indianapolis Motor Speedway - By Ximb - 2026",
  austinSeasonTres: "United States Grand Prix - By Ximb - NewGenV3",
  argentinaSeasonTres: "Autodromo Oscar Alfredo Galvez - By Ximb - NewGenV3",
  interlagosSeasonTres: "Autodromo Interlagos - By Ximb - NewGenV3",

  waitRoomEvent: "Wait Room - By Ximb - Event",

  suzukaPublic: "Suzuka International Circuit - By Ximb - Public",
  melbournePublic: "Melbourne Circuit - By Ximb - Public",
  bakuPublic: "Baku City Circuit - By Ximb - Public",
  spaPublic: "Spa-Francorchamps - By Ximb - Public",
  imolaPublic: "Autodromo Imola - By Ximb - Public",
  nurburgringPublic: "Aramco Grosser Preis der Eifel - By Ximb - Public",
  shanghaiPublic: "Shanghai International Circuit - By Ximb - Public",
  austinPublic: "United States Grand Prix - By Ximb - Public",
  monzaPublic: "Autodromo Nazionale di Monza - By Ximb - Public",
  canadaPublic: "Circuit Gilles Villeneuve - By Ximb - Public",
  sepangPublic: "Sepang F1 International Circuit - By Ximb - Public",
  valenciaPublic: "Valencia Street Circuit - By Ximb - Public",
  monacoPublic: "Circuit de Monaco - By Ximb - Public",
  bahreinPublic: "Sakhir Bahrain International Circuit - By Ximb - Public",
  miamiPublic: "Miami by Rodri - Public",
  silverstonePublic: "Silverstone Circuit - By Ximb - Public",
  kyalamiPublic: "Kyalami Grand Prix Circuit By Ximb and Nanoseb - Public",
  sochiPublic: "Sochi Autodrom - By Ximb - Public",
  istanbulPublic: "İstanbul Park - By Ximb - Public",
  interlagosPublic: "Autodromo Interlagos - By Ximb - Public",
  argentinaPublic: "Autodromo Oscar Alfredo Galvez - By Ximb - Public",
};

export const bestTimes: { [key: string]: [number, string, string] } = {
  melbourne: [27.6, "Lando Canorris", trackNameMapping["melbourne"]],
  imola: [31.867, "Liberty", trackNameMapping["imola"]],
  sepang: [49.65, "Lib Wallard ", trackNameMapping["sepang"]],
  bahrein: [32.884, "Alberto Ulasscari", trackNameMapping["bahrein"]],
  sochi: [40.15, "Alberto Ulasscari", trackNameMapping["sochi"]],
  monaco: [34.442, "Liberty", trackNameMapping["monaco"]],
  valencia: [44.433, "Alberto Ulasscari", trackNameMapping["valencia"]],
  paulRicard: [42.567, "Ximbastian Vettel", trackNameMapping["paulRicard"]],
  silverstone: [41.483, "Alberto Ulasscari", trackNameMapping["silverstone"]],
  spa: [56.0, "Alberto Ulasscari", trackNameMapping["spa"]],
  istanbul: [999.999, "Artistic", trackNameMapping["istanbul"]],
  nurburgring: [39.433, "HiroShiryu Fushida", trackNameMapping["nurburgring"]],
  monza: [45.933, "Alberto Ulasscari", trackNameMapping["monza"]],
  canada: [37.716, "Alberto Ulasscari", trackNameMapping["canada"]],
  austin: [49.783, "Franco ColaSplinter", trackNameMapping["austin"]],
  shanghai: [44.101, "Franco ColaSplinter", trackNameMapping["shanghai"]],
  suzuka: [39.35, "Franco ColaSplinter", trackNameMapping["suzuka"]],
  interlagos: [36.3, "Franco ColaSplinter", trackNameMapping["interlagos"]],
  baku: [46.749, "Alberto Ulasscari", trackNameMapping["baku"]],
  argentina: [43.025, "Franco ColaSplinter", trackNameMapping["argentina"]],
  marinaBay: [48.717, "Ximbastian Vettel", trackNameMapping["marinaBay"]],
  jeddah: [43.433, "HiroShiryu Fushida", trackNameMapping["jeddah"]],
  yasMarina: [39.733, "HiroShiryu Fushida", trackNameMapping["yasMarina"]],
  yasMarinaNano: [999.999, "undefined", trackNameMapping["yasMarina"]],
  hockenheimring: [
    999.233,
    "Jean Dany-Vegne",
    trackNameMapping["hockenheimring"],
  ],
  fuji: [37.183, "Ximbastian Vettel", trackNameMapping["fuji"]],
  hungaroing: [42.7, "Ximb", trackNameMapping["hungaroing"]],
  mexico: [37.039, "Nava", trackNameMapping["mexico"]],
  austria: [28.382, "Suri", trackNameMapping["austria"]],
  laguna_seca: [34.186, "Suri", trackNameMapping["laguna_seca"]],
  balaton: [38.873, "Danny", trackNameMapping["balaton"]],
  hungaroingNano: [999.999, "undefined", trackNameMapping["hungaroingNano"]],
  indianapolis: [30.5, "Gabriel Schumacchio", trackNameMapping["indianapolis"]],
  miami: [42.918, "Rodri", trackNameMapping["miami"]],
  las_vegas: [43.569, "Ximbastian Vettel", "Las Vegas Strip Circuit - By Ximb"],
  zandvoort: [37.358, "Ximbastian Vettel", "Zandvoort by Rodri"],
  barcelona: [
    37.7,
    "Ximbastian Vettel",
    "Circuit de Barcelona-Catalunya by Rodri",
  ],
  daytona: [81.234, "Rodri&Samusca", "24H Daytona edited by Rodri&Samusca"],
  lemansnight: [100.000, "undefined", "Le Mans Circuit - Night - By Rodri and Ximb"],
  lemansday: [100.000, "undefined", "Le Mans Circuit - Day - By Rodri and Ximb"],
  daytohnawecnight: [40.000, "undefined", "Daytohna 24hs Night by Rodri&Samusca&Ximb"],
  daytohnawecday: [40.000, "undefined", "Daytohna 24hs Day by Rodri&Samusca&Ximb"],
  sebring: [50.000, "undefined", "Sebring International Raceway By Nanoseb"],
  norden: [50.000, "undefined", "Nurburgring Nordschleife By Nanoseb"],

  cano: [
    49.764,
    "Ximbastian Vettel",
    "Circuito Urbano de La Villa Cano - By Ximb",
  ],
  virginia: [44.893, "Ximb", "Virginia International Raceway by DavidMC49"],
  tandil: [30.982, "Joninho", "Tandil City by Metilazo"],
  colorado: [35.953, "rekt", "Colorado Street Circuit by New Era"],
  rivadavia: [39.032, "lukseh", "Callejero de Parque Rivadavia by Peter"],
  austin_crespo: [41.792, "Pedri Gonzales", "Austin by Crespo"],
  sexcano: [36.171, "Rodri", "Cano Sexcuit by Rodri"],
  meersburg: [34.885, "Splinter", "Meersburg by Splinter"],

  imolaSeasonTres: [48.324, "Ximb", "Autodromo Imola - By Ximb - NewgenV3"],
  imolaTeste: [48.324, "Ximb", trackNameMapping["imolaTeste"]],
  miamiSeasonTres: [50.759, "Ilysm", "Miami by Rodri - NewgenV3"],
  bahrainSeasonTres: [45.951, "Ximb", trackNameMapping["bahrainSeasonTres"]],
  sepangSeasonTres: [59.102, "Fominha", trackNameMapping["sepangSeasonTres"]],
  shanghaiSeasonTres: [52.553, "Splinter", trackNameMapping["shanghaiSeasonTres"]],
  kyalamiSeasonTres: [53.489, "Splinter", trackNameMapping["kyalamiSeasonTres"]],
  monacoSeasonTres: [40.865, "Splinter", trackNameMapping["monacoSeasonTres"]],
  barcelonaSeasonTres: [44.448, "Nava", trackNameMapping["barcelonaSeasonTres"]],
  silverstoneSeasonTres: [49.160, "Ilysm", trackNameMapping["silverstoneSeasonTres"]],
  monzaSeasonTres: [48.805, "Cheng Gu", trackNameMapping["monzaSeasonTres"]],
  spaSeasonTres: [65.405, "Danny", trackNameMapping["spaSeasonTres"]],
  bakuSeasonTres: [53.861, "Pedri Gonzales", trackNameMapping["bakuSeasonTres"]],
  indianapolisSeasonTres: [30.500, "Gabriel Schumacchio", trackNameMapping["indianapolisSeasonTres"]],
  austinSeasonTres: [62.197, "Homib", trackNameMapping["austinSeasonTres"]],
  argentinaSeasonTres: [51.111, "Splinter", trackNameMapping["argentinaSeasonTres"]],
  interlagosSeasonTres: [42.728, "Splinter", trackNameMapping["interlagosSeasonTres"]],
  waitRoomEvent: [7.500, "Ximb", "waitRoomEvent"],
  shiryu: [30.700, "Rodri", "Shiryu Dragao by Rodri"],

  suzukaPublic: [46.527, "Splinter", trackNameMapping["suzukaPublic"]],
  melbournePublic: [32.330, "Danny", trackNameMapping["melbournePublic"]],
  bakuPublic: [54.500, "Ximb", trackNameMapping["bakuPublic"]],
  spaPublic: [65.409, "Nava", trackNameMapping["spaPublic"]],
  imolaPublic: [46.382 , "Danny", trackNameMapping["imolaPublic"]],
  nurburgringPublic: [46.500, "Ximb", trackNameMapping["nurburgringPublic"]],
  shanghaiPublic: [52.552, "Splinter", trackNameMapping["shanghaiPublic"]],
  austinPublic: [58.576, "Nava", trackNameMapping["austinPublic"]],
  monzaPublic: [51.941, "Splinter", trackNameMapping["monzaPublic"]],
  canadaPublic: [44.272, "Splinter", trackNameMapping["canadaPublic"]],
  sepangPublic: [58.230, "Splinter", trackNameMapping["sepangPublic"]],
  valenciaPublic: [52.298, "Danny", trackNameMapping["valenciaPublic"]],
  monacoPublic: [41.645, "Danny", trackNameMapping["monacoPublic"]],
  bahreinPublic: [43.871, "Nava", trackNameMapping["bahreinPublic"]],
  miamiPublic: [49.795, "Danny", trackNameMapping["miamiPublic"]],
  silverstonePublic: [49.500, "Ximb", trackNameMapping["silverstonePublic"]],
  kyalamiPublic: [53.489, "Splinter", trackNameMapping["kyalamiPublic"]],
  sochiPublic: [47.248, "Norris", trackNameMapping["sochiPublic"]],
  istanbulPublic: [42.300, "undefined", trackNameMapping["istanbulPublic"]],
  interlagosPublic: [42.740, "Splinter", trackNameMapping["interlagosPublic"]],
  argentinaPublic: [50.989, "Splinter", trackNameMapping["argentinaPublic"]],
};

export const getAbbreviatedTrackName = (
  fullTrackName: string,
): string | undefined => {
  return Object.keys(trackNameMapping).find(
    (key) => trackNameMapping[key] === fullTrackName,
  );
};

export const getBestTime = (
  trackName: string,
): [number, string, string] | null => {
  const abbreviatedTrackName = getAbbreviatedTrackName(trackName) || trackName;

  if (trackNameMapping.hasOwnProperty(abbreviatedTrackName)) {
    return bestTimes[abbreviatedTrackName];
  }

  return null;
};

export const updateBestTime = (
  trackName: string,
  newTime: number,
  driverName: string,
) => {
  const abbreviatedTrackName = getAbbreviatedTrackName(trackName) || trackName;

  if (trackNameMapping.hasOwnProperty(abbreviatedTrackName)) {
    const currentBestTime = bestTimes[abbreviatedTrackName][0];

    if (currentBestTime === 999.999 || newTime < currentBestTime) {
      const circuitName = trackNameMapping[abbreviatedTrackName];
      bestTimes[abbreviatedTrackName] = [newTime, driverName, circuitName];
    } else {
    }
  } else {
    log(
      `The track ${abbreviatedTrackName} wasn't found on the mapping to update the best time.`,
    );
  }
};

export const clearBestTime = (
  trackName: string,
  newTime: number,
  driverName: string,
) => {
  const abbreviatedTrackName = getAbbreviatedTrackName(trackName) || trackName;

  if (trackNameMapping.hasOwnProperty(abbreviatedTrackName)) {
    const circuitName = trackNameMapping[abbreviatedTrackName];
    bestTimes[abbreviatedTrackName] = [newTime, driverName, circuitName];
  } else {
    log(
      `The track ${abbreviatedTrackName} wasn't found on the mapping to clear the best time.`,
    );
  }
};
