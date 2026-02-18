export const CANVAS_METADATA = {
  HEIGHT: 500,
  WIDTH: 500,
};

import { handleChanges } from "./callback.js";
import { Cube, Cylinder, Star } from "./shapes.js";

import {
  createCanvas,
  drawFace,
  getAllFacesWithDetail,
  getPrintablePoint,
  getSortedFaces,
  getVisibleFaces,
} from "./utilities.js";

export let CANVAS = [];
export const OBJECTS = [];
export const SCREEN_Z = 700;

export const setup = (shape) => {
  CANVAS = createCanvas(CANVAS_METADATA.WIDTH, CANVAS_METADATA.HEIGHT);

  OBJECTS.push(shape);
};

const draw = () => {
  // callbacks(OBJECTS, MODE, ITEM_INDEX);

  const faces = getAllFacesWithDetail(OBJECTS);

  const visibleFaces = getVisibleFaces(faces);

  const sortedFaces = getSortedFaces(visibleFaces);

  const toDraw = getPrintablePoint(sortedFaces);

  toDraw.forEach((face) => {
    drawFace(face);
  });
};

const delay = async (time) => {
  await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(1);
    }, time);
  });
};

const getHandler = () => {
  let isUpToDate = false;
  let input = "";
  return {
    makeUpToDate: () => isUpToDate = true,
    isChanged: () => !isUpToDate,
    setNewInput: (i) => {
      isUpToDate = false;
      input = i;
    },
    getInput: () => input,
  };
};

const takeInput = async (handler, inputStream) => {
  for await (const input of inputStream) {
    handler.setNewInput(input);
  }
};

const showCase = async (handler) => {
  while (true) {
    if (handler.isChanged()) {
      handler.makeUpToDate();
      CANVAS = createCanvas(CANVAS_METADATA.WIDTH, CANVAS_METADATA.HEIGHT);
      const input = handler.getInput();
      handleChanges(input, OBJECTS);
      draw();
      console.clear();
      console.log(CANVAS.map((row) => row.join("")).join("\n"));
    }
    await delay(100);
  }
};

export const main = () => {
  const handler = getHandler();
  Deno.stdin.setRaw(true, { cbreak: true });
  const stream = Deno.stdin.readable;
  takeInput(handler, stream);
  showCase(handler);
};
