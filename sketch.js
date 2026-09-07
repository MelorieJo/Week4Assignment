/* DM3008 Generative Art, Mervell Tan 2026
 * Week 4 - Waves & Distribution
 * Assignment
*/

var numRect = 25; // how many rect to draw
var amplitude = 150; // how far the rect will move left and right
var phase = 0;
var speed = 10; // how fast to move through the sine function

function setup() {
  createCanvas(500, 500);
  frameRate(50);
  colorMode(HSB); 
  rectMode(CENTER)
  phase = 200; // how spread out the particles are
}


function draw() {
  background(0);
  fill(random(0, 255), random(0, 255), random(0, 255)); // random color for each frame
  translate(width/2, height/2.3); // make center of the screen
  
  for(var i = 0; i < numRect; i ++) {
    // use framecount to change the x coordinate through a sine function
    var xPos = sin(radians(frameCount * speed + i * phase)) * amplitude; 
    // spread the rects evenly across the y axis of screen
    var yPos = -height/2  + (i + 1) * height/numRect;
    //draw the rects
    rect(xPos, yPos, 23, 80); 
  }
}