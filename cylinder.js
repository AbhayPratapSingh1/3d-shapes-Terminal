import { main, setup } from "./src/draw.js";
import { Cylinder } from "./src/shapes.js";

const shape = new Cylinder(0, 0, 1200, 300, 200, 200, 100);
setup(shape);
main();
