var selectcolor=document.getElementById("select_colors");

function setup() {
  var c=createCanvas(400, 400);
  c.parent("canvasWrapped");
}

function draw() {
  background(selectcolor.value);
}
