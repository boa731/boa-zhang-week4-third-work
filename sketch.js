let columSize, rowSize, colum1, colum2, colum3, row1, row2, row3 ;

let angle1, angle2, angle3; // global variables

function setup() {
createCanvas(400,400);
angleMode(DEGREES);
rectMode(CENTER);
angle1 = 0;
angle2 = 45;
angle3 = 80;

columSize = width/8;
rowSize = height/8;

colum1 = columSize;
colum2 = columSize *2;
colum3 = columSize *3;


row1 = rowSize;
row2 = rowSize*2;
row3 = rowSize*3;

}

function draw() {
background(100,180,200,);

stroke(255);
line(colum1,0,colum1, height);
line(colum2,0,colum2, height);
line(colum3,0,colum3, height);


line(0,row1,width,row1);
line(0,row2,width,row2);
line(0,row3,width,row3);



noStroke();
fill(54,13,40);
triangle(0,0,0,height,width,height);
fill(211,134,224);
triangle(colum3,row3,width,row3,width,height);

fill(212,5,11);
rect(colum2,row3,columSize*2,rowSize*2);

push();
translate(colum3,row3+rowSize/2);
fill(224,95,39);
rectMode(CENTER);
rotate(angle1);
rect(0,0,columSize*2,rowSize*3);
pop();

push();
stroke(8);
strokeWeight(4);
let circSize = rowSize*1.8;
translate(colum1,row3)
  fill(224,193,62)
  rotate(angle3)
  circle(0,0,circSize)


  pop();





angle1 += 1

}

 

 