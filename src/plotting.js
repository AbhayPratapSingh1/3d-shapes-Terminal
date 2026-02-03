export const line = (p1, p2, screen, icon = "XX") => {
  const deltaX = Math.abs(p2.x - p1.x);
  const deltaY = Math.abs(p2.y - p1.y);

  const largerKey = deltaX > deltaY ? "x" : "y";

  const jumps = Math.abs(p2[largerKey] - p1[largerKey]);

  const dx = (p2.x - p1.x) / jumps;
  const dy = (p2.y - p1.y) / jumps;

  let x = p1.x;
  let y = p1.y;

  for (let jump = 0; jump <= jumps; jump++) {
    plotPoint(x, y, screen, icon);
    x += dx;
    y += dy;
  }
};

const isBetween = (start, val, end) => val > start && val < end;

export const plotPoint = (x, y, screen, icon) => {
  const acX = Math.round(x);
  const acY = Math.round(y);

  if (isBetween(-1, acX, screen.width) && isBetween(-1, acY, screen.height)) {
    screen.pixels[acY][acX] = icon;
  }
};
