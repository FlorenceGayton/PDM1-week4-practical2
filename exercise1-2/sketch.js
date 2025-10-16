function setup(){
    createCanvas(400, 400);
    strokeWeight(3);
}


function draw(){
    background(255);
    let circ = 10;
    let colour = mouseX;
    while(circ < mouseX){
        fill(0, 0, 255);
        circle(circ, 200, 20);
        circ += 20;
    }
    while(circ < width){
        fill(255);
        circle(circ, 200, 20);
        circ += 20;
    }
}

