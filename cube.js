import { main, setup } from "./src/draw.js";
import { Cube } from "./src/shapes.js";

const shape = new Cube(0, 0, 1200, 300, 200, 200, 1000);
setup(shape);
main();
