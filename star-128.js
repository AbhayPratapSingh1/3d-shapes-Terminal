import { main, setup } from "./src/draw.js";
import { Star } from "./src/shapes.js";

const shape = new Star(0, 0, 100, 30, 30, 15, 128);
setup(shape);
main();
