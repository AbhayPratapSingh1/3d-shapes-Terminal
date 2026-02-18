import { main, setup } from "./src/draw.js";
import { Cone } from "./src/shapes.js";

const shape = new Cone(0, 0, 1200, 300, 200, 200, 30);
setup(shape);
main();
