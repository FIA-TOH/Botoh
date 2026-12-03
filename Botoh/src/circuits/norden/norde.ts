import { readFileSync } from "fs";
import { join } from "path";

import { Circuit, CircuitInfo, CircuitPhysics, Direction } from "../Circuit";
import { bestTimes } from "../bestTimes";

const norden_raw = readFileSync(join(__dirname, "norden.hbs"), "utf-8");

const NORDEN_INFO: CircuitInfo = {
  hasDayNightCycle: false,
  finishLine: {
    bounds: {
      minX: -2275.906752004971,
      maxX: -2125.906752004971,
      minY: 1692.101858958498,
      maxY: 1724.101859,
    },
    passingDirection: Direction.UP,
  },
  sectorOne: {
       bounds: {
      minX: -2275.906752004971,
      maxX: -2125.906752004971,
      minY: 1692.101858958498,
      maxY: 1724.101859,
    },
    passingDirection: Direction.UP,
  },
  sectorTwo: {
    bounds: {
        minX: -3215.6674192338482,
      maxX: -1345.4743052477022,
      minY: -855.7115119190426,
      maxY: -823.7115119,
    },
    passingDirection: Direction.UP,
  },
  sectorThree: {
    bounds: {
      minX: 2554.635810654711,
      maxX: 2586.63581065,
      minY: 580.5781102665984,
      maxY: 1435.5630998888976,
    },
    passingDirection: Direction.RIGHT,
  },
  name: "Nurburgring Nordschleife By Nanoseb",
  boxLine: {
    minX: -2263,
    maxX: -2263,
    minY: 2623,
    maxY: 2623,
  },
  pitlaneStart: {
     minX: -2263,
    maxX: -2263,
    minY: 2623,
    maxY: 2623,
  },
  pitlaneEnd: {
   minX: -2263,
    maxX: -2263,
    minY: 2623,
    maxY: 2623,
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
    x: 2260,
    y: 2600,
  },
  BestTime: bestTimes.norden,
  MainColor: [0x000001, 0xdd0000, 0xffce00],
  AvatarColor: 0xffffff,
  Angle: 90,
  Limit: 4,
  Votes: 0,
  pitSpeed: 1,
  TireDegradationPercentage: 0,
  pitGap: 0,
  new_safetycar: false,
  physicsType: CircuitPhysics.WEC_NEWGEN,

};

export const NORDEN: Circuit = {
  map: norden_raw,
  info: NORDEN_INFO,
};
