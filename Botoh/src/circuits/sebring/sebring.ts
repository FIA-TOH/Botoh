import { readFileSync } from "fs";
import { join } from "path";

import { Circuit, CircuitInfo, CircuitPhysics, Direction } from "../Circuit";
import { bestTimes } from "../bestTimes";

const sebring_raw = readFileSync(join(__dirname, "sebring.hbs"), "utf-8");

const SEBRING_INFO: CircuitInfo = {
  hasDayNightCycle: false,
  finishLine: {
    bounds: {
      minX: 0,
      maxX: 32,
      minY: -206,
      maxY: 88,
    },
    passingDirection: Direction.RIGHT,
  },
  sectorOne: {
     bounds: {
      minX: 0,
      maxX: 32,
      minY: -206,
      maxY: 88,
    },
    passingDirection: Direction.RIGHT,
  },
  sectorTwo: {
    bounds: {
        minX: -950,
      maxX: -918,
      minY: -1176,
      maxY: -945,
    },
    passingDirection: Direction.LEFT,
  },
  sectorThree: {
    bounds: {
      minX: 1333,
      maxX: 1627,
      minY: -1248,
      maxY: -1216,
    },
    passingDirection: Direction.DOWN,
  },
  name: "Sebring International Raceway By Nanoseb",
  boxLine: {
    minX: -500,
    maxX: 580,
    minY: 29,
    maxY: 88,
  },
  pitlaneStart: {
    minX: -460,
    maxX: -460,
    minY: 7,
    maxY: 7,
  },
  pitlaneEnd: {
    minX: -460,
    maxX: -460,
    minY: 7,
    maxY: 7,
  },
  drsStart: [
    {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
    },
    {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
    },
  ],
  drsEnd: [
    {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
    },
    {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
    },
  ],
  checkpoints: [],
  lastPlace: {
    x: 1394,
    y: 736,
  },
  BestTime: bestTimes.sebring,
  MainColor: [0xb31942, 0xffffff, 0xb31942],
  AvatarColor: 0x0a3161,
  Angle: 90,
  Limit: 4,
  Votes: 0,
  pitSpeed: 1,
  TireDegradationPercentage: 0,
  pitGap: 14,
  new_safetycar: false,
  physicsType: CircuitPhysics.WEC_NEWGEN,
  CrashWallDetector: [
    {
      index: "166-165",
      v0: [1011.7010393088004, -824.5746414592004],
      v1: [1189.5457975243514, -391.2854535190614],
      curvatura: 0,
    },
    {
      index: "183-184",
      v0: [-948.4000000000002, -969.7600000000002],
      v1: [-1871.9686400000007, -1011.0208640000004],
      curvatura: 0,
    },
    {
      index: "188-189",
      v0: [-1110.1111111111113, -1200.4156378600824],
      v1: [-955.5034293552814, -1339.1632373113855],
      curvatura: -81.95177080632678,
    },
    {
      index: "206-207",
      v0: [288.12000000000006, -2096.0400000000004],
      v1: [443.8000000000001, -2037.8800000000006],
      curvatura: 0,
    },
    {
      index: "211-212",
      v0: [1618.1283123200005, -2024.6985804800006],
      v1: [1620.5000325168198, -817.9251248766088],
      curvatura: 0,
    },
    {
      index: "216-217",
      v0: [1100.9882880000005, 916],
      v1: [-1500, 916],
      curvatura: 0,
    },
    {
      index: "28-248",
      v0: [-1200, -189],
      v1: [-1391.9439526912001, -54.829485772800005],
      curvatura: -66.55696905122817,
    },
    {
      index: "248-249",
      v0: [-1391.9439526912001, -54.829485772800005],
      v1: [-1648.390243392165, 694.9057412174468],
      curvatura: 0,
    },
    {
      index: "28-162",
      v0: [-1200, -189],
      v1: [700, -194],
      curvatura: 0,
    },
  ],
  CutDetectSegments: [
    { v0: [858, -1232], v1: [826, -1205], index: 0, penalty: 5 },
    { v0: [588, -1445], v1: [589, -1470], index: 1, penalty: 5 },
    { v0: [220, -1533], v1: [220, -1497], index: 2, penalty: 5 },
    { v0: [-474, -1136], v1: [-422, -1184], index: 3, penalty: 5 },
    { v0: [-1134, -1374], v1: [-1328, -1557], index: 4, penalty: 5 },
    { v0: [-701, -1707], v1: [-698, -1673], index: 5, penalty: 5 },
    { v0: [-422, -1880], v1: [-444, -1998], index: 6, penalty: 5 },
    { v0: [39, -2361], v1: [54, -2324], index: 7, penalty: 5 },
    { v0: [919, -2309], v1: [940, -2280], index: 8, penalty: 5 },
    { v0: [1290, -2334], v1: [1359, -2255], index: 9, penalty: 5 },
    { v0: [1369, -974], v1: [1338, -981], index: 10, penalty: 5 },
    { v0: [1419, -680], v1: [1663, -726], index: 11, penalty: 5 },
    { v0: [1494, -441], v1: [1812, -498], index: 12, penalty: 5 },
    { v0: [1734, 285], v1: [2008, 490], index: 13, penalty: 5 },
    { v0: [-608, 903], v1: [703, 901], index: 14, penalty: 5 },
  ],
};

export const SEBRING: Circuit = {
  map: sebring_raw,
  info: SEBRING_INFO,
};
