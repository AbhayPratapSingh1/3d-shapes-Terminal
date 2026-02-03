const isSameArray = (arr1, arr2) => {
  return [...arr1].every((n) => arr2.includes(n));
};

export const handleChanges = (input, objects) => {
  const cube = objects[0];

  if (input[0] === 119) {
    cube.rotate(2, "z", "y");
  }
  if (input[0] === 115) {
    cube.rotate(2, "y", "z");
  }

  if (input[0] === 97) {
    cube.rotate(2, "z", "x");
  }

  if (input[0] === 100) {
    cube.rotate(2, "x", "z");
  }
  if (input[0] === 113) {
    cube.rotate(2, "x", "y");
  }

  if (input[0] === 101) {
    cube.rotate(2, "y", "x");
  }

  const delta = 1;

  // movement
  if (isSameArray(input, [27, 91, 65])) {
    cube.points.forEach((point) => point.y -= delta);
    cube.pos.y -= delta;
  }
  if (isSameArray(input, [27, 91, 66])) {
    cube.points.forEach((point) => point.y += delta);
    cube.pos.y += delta;
  }
  if (isSameArray(input, [27, 91, 68])) {
    cube.points.forEach((point) => point.x -= delta);
    cube.pos.x -= delta;
  }
  if (isSameArray(input, [27, 91, 67])) {
    cube.points.forEach((point) => point.x += delta);
    cube.pos.x += delta;
  }
  if (isSameArray(input, [61])) {
    cube.points.forEach((point) => point.z -= delta);
    cube.pos.z -= delta;
  }
  console.log(input);

  if (isSameArray(input, [45])) {
    cube.points.forEach((point) => point.z += delta);
    cube.pos.z += delta;
  }
};
