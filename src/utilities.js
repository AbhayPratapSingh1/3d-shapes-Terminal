import { line } from "./plotting.js";
import { CANVAS, SCREEN_Z } from "./draw.js";
import { radians } from "./shapes.js";

export const createVector = (x = 0, y = 0, z = 0) => {
  return {
    x,
    y,
    z,
    add(obj) {
      this.x += obj.x || 0;
      this.y += obj.y || 0;
      this.z += obj.z || 0;
      return this;
    },
  };
};

export const rotatePointAroundPoint = (p1, p2, da, k1 = "x", k2 = "z") => {
  const dx = p1[k1] - p2[k1];
  const dz = p1[k2] - p2[k2];

  const angle = Math.atan2(dz, dx) + radians(da);
  const radius = Math.sqrt(Math.pow(dx, 2) + Math.pow(dz, 2));

  const key1 = Math.sin(angle) * radius + p2[k2];
  const key2 = Math.cos(angle) * radius + p2[k1];

  return [key2, key1];
};

/////////////
/////////////
const dot = (a, b) => {
  return a.x * b.x + a.y * b.y + a.z * b.z;
};

/////////////
const cross = (a, b) => {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
};

const vectSub = (v1, v2) => {
  return { x: v1.x - v2.x, y: v1.y - v2.y, z: v1.z - v2.z };
};

export const normalOfFace = (p1, p2, p3) => {
  const s1 = vectSub(p1, p2);
  const s2 = vectSub(p3, p2);

  const normal = cross(s2, s1);

  return normal;
};

export const getProspectivePoint = (point, screen) => {
  const zUnitVector = createVector(0, 0, 1);

  const zProjectionP1 = dot(point, zUnitVector);

  const ratio = screen / zProjectionP1;

  const xRatio = ratio * point.x;
  const yRatio = ratio * point.y;

  return createVector(xRatio, yRatio, screen);
};

export const centerOfFace = (...points) => {
  const faceCenterX = points.reduce((s, p) => s + p.x, 0) / points.length;
  const faceCenterY = points.reduce((s, p) => s + p.y, 0) / points.length;

  const faceCenterZ = points.reduce((s, p) => s + p.z, 0) / points.length;
  return createVector(faceCenterX, faceCenterY, faceCenterZ);
};

export const metaData = () => {
  push();
  noStroke();
  fill(0);
  translate(-width / 2, -height / 2);
  text(`mode : ${MODE}`, width - 150, 20);
  text(`Item-Index : ${ITEM_INDEX}`, width - 150, 40);
  text(`FPS : ${Math.floor(frameRate())}`, width - 150, 60);
  pop();
};

/// THIS IS FOR THE PRINITNIG
/// THIS IS FOR THE PRINITNIG
/// THIS IS FOR THE PRINITNIG
/// THIS IS FOR THE PRINITNIG

export const getNormalAndCenter = (face) => {
  const normal = normalOfFace(...(face.points));
  const center = centerOfFace(...(face.points));

  return {
    points: face.points,
    center,
    normal,
    color: face.color,
    strokeColor: face.strokeColor,
  };
};

export const getAllFacesWithDetail = (objects) => {
  const faces = objects.flatMap((each) => each.getFaces());
  const faceWithNormalAndCenter = faces.map((face) => getNormalAndCenter(face));
  return faceWithNormalAndCenter;
};

export const getSortedFaces = (faces) => {
  // return faces;
  return faces.sort((a, b) => b.center.z - a.center.z);
};

export const getPrintablePoint = (faces) => {
  const toPrint = [];
  for (const face of faces) {
    const points = face.points.map((point) =>
      getProspectivePoint(point, SCREEN_Z)
    );
    toPrint.push({ ...face, points });
  }
  return toPrint;
};

export const getVisibleFaces = (faces) => {
  return faces.filter((face) => dot(face.normal, face.center) < 0);
};

const isBetween = (min, val, max) => {
  return min <= val && val < max;
};

export const drawFace = (face) => {
  const canvas = {
    width: CANVAS.length,
    height: CANVAS[0].length,
    pixels: CANVAS,
  };

  for (let i = 0; i < face.points.length - 1; i++) {
    const oP1 = face.points[i];
    const p1 = {
      x: oP1.x + CANVAS.length / 2,
      y: oP1.y + CANVAS[0].length / 2,
      z: oP1.z + 0,
    };
    const oP2 = face.points[i + 1];

    const p2 = {
      x: oP2.x + CANVAS.length / 2,
      y: oP2.y + CANVAS[0].length / 2,
      z: oP2.z + 0,
    };

    line(p1, p2, canvas, "XX");
  }
  const oP1 = face.points[0];
  const p1 = {
    x: oP1.x + CANVAS.length / 2,
    y: oP1.y + CANVAS[0].length / 2,
    z: oP1.z + 0,
  };
  const oP2 = face.points.at(-1);

  const p2 = {
    x: oP2.x + CANVAS.length / 2,
    y: oP2.y + CANVAS[0].length / 2,
    z: oP2.z + 0,
  };

  line(p1, p2, canvas, "XX");
};

export const createCanvas = (w, h) => {
  return Array.from({ length: w }, () => Array.from({ length: h }, () => "  "));
};
