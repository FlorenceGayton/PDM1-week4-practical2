function setup(){
    createCanvas(400, 400);
}

function draw(){
    background(0);
    fill(0, 0, 255);
    let circ = 10;
    while(circ < mouseX){
        circle(circ, 200, 20);
        circ+=20;
    }
}
