import { main, setup } from "./src/draw.js";
import { Pyramid } from "./src/shapes.js";

const shape = new Pyramid(0, 0, 1200, 300, 200, 200);
setup(shape);
main();
