let comQuadra = 500;
let altQuadra = comQuadra / 2.167;

function setup() {
  createCanvas(comQuadra, altQuadra);
}

function draw() {
  background("#CC7722");
  linhas();
}

function linhas() {
  stroke("#FFFFFF");
  strokeWeight("4");
  fill("#CC7722");
  rect(2, 2, comQuadra - 4, altQuadra - 4);
  line(comQuadra / 2, 0, comQuadra / 2, altQuadra);
  line(0, 30, comQuadra, 30);
  line(0, altQuadra - 30, comQuadra, altQuadra - 30);
  line(comQuadra / 4, 30, comQuadra / 4, altQuadra - 30);
  line(comQuadra / 4 * 3, 30, comQuadra / 4 * 3, altQuadra - 30);
  line(comQuadra / 4, altQuadra / 2, (comQuadra / 4) * 3, altQuadra / 2);
}
