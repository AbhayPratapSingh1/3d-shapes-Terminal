export const CANVAS_METADATA = {
  HEIGHT: 200,
  WIDTH: 200,
};

import { handleChanges } from "./callback.js";
import { Cube } from "./shapes.js";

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

export const setup = (shapeClass = Cube) => {
  CANVAS = createCanvas(CANVAS_METADATA.WIDTH, CANVAS_METADATA.HEIGHT);

  // const cube = new Pyramid(0, 0, 1200, 100, 100, 100, 30);
  // const cube = new Pyramid(0, 0, 1200, 100, 100, 100, 30);
  const cube = new shapeClass(0, 0, 1200, 100, 100, 50, 20);
  // const cube = new Cylinder(0, 0, 1200, 100, 100, 50, 80);
  // const cube = new Cube(0, 0, 1200, 100, 100, 100, 30);
  // const cube = new Cone(0, 0, 100, 10, 10, 10, 30);

  OBJECTS.push(cube);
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
