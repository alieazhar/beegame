"use strict"


// TODO
// make it so that diagonal movement doesnt get as fast
// make it so u can feel acceleration

let canvas;
let ctx;
let barStart;

let title;
let inventory;

let inventoryCanvas;
let inventoryCTX;

let titleCanvas;
let titleCTX;

let timeInterval;
let frame = 0;
let lastTime = 0;
let now;
let dt;

let gameSpeed = 0.1;

let input = new userInputController();

let player;
let rightBar;
let home;
let scene = [];

let keyW = new Key("KeyW");
let keyS = new Key("KeyS");
let keyA = new Key("KeyA");
let keyD = new Key("KeyD");
let keySpace = new Key("Space");
let keyShiftLeft = new Key("ShiftLeft");

let keys = [keyW,keyS,keyA,keyD,keySpace,keyShiftLeft];

// debug
let DEBUG_lastKeyEvent;
let debugCanvas;
let debugCTX;

function startTimer(){
    if (timeInterval == undefined){
        timeInterval = setInterval(gameLoop,1);
    }
}

function gameSetup(keyEvent){
    canvas = document.getElementById("surface");
    ctx = document.getElementById("surface").getContext("2d"); 

    titleCanvas = document.getElementById("title");
    titleCTX = document.getElementById("title").getContext("2d"); 
    
    inventoryCanvas = document.getElementById("inventory");
    inventoryCTX = document.getElementById("inventory").getContext("2d"); 
    
    ctx.font = "bold 16px serif"
    titleCTX.font = "40px serif";
    inventoryCTX.font = "16px serif"

    // the bar will be 1/8 of the playable area
    barStart = canvas.width - (canvas.width/8);

    let scenery_background = new Scenery_Background();
    scene.push(scenery_background);

    rightBar = new UI_RightBar()
    scene.push(rightBar);

    inventory = new UI_Inventory();
    scene.push(inventory);

    title = new UI_Title();
    scene.push(title);

    home = new Landmark_Home();
    scene.push(home);

    Decoration.generateFlowers(10);

    let bee = new Bee(100,100);
    scene.push(bee);

    let bee2 = new Bee(200,200);
    scene.push(bee2);

    let bee3 = new Bee(300,300);
    scene.push(bee3);

    player = new Player(0,0);
    scene.push(player);

    // obst1 = new ObstacleRect(300,300,350,170,"lightgreen","green",4);

    // let obst2 = new ObstacleRect(100,100,400,50,"pink","red",4);
    // obst2.isSolid = false;
    // scene.push(obst2);

    // let obst3 = new ObstacleRect(100,100,670,300,"lightblue","red",4);
    // obst3.isSolid = false;
    // scene.push(obst3);

    // let obst4 = new ObstacleRect(100,100,400,485,"yellow","red",4);
    // obst4.isSolid = false;
    // scene.push(obst4);

    // let obst5 = new ObstacleRect(40,40,150,250,"magenta","red",4);
    // obst5.isSolid = false;
    // scene.push(obst5);

    // scene.push(player);sa

    startTimer();
}

function gameLoop(){
    frame++;
    
    if (frame == 600){
        frame = 0;
    }

    now = performance.now();
    dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    enforceAllCollisons();
    Bee.removeCaughtBees();

    moveAll();
    drawAll();

    // // debug
    // debug(DEBUG_lastKeyEvent);


    
}
















function drawAll(){
    for (let i = 0; i < scene.length; i++){
        scene[i].draw();
    }
}

function moveAll(){
    for (let i = 0; i < scene.length; i++){
        if (scene[i].name == "Bee" || scene[i].name == "Player"){
            scene[i].move();
        }
    }
}


class UI_RightBar{
    draw = function() {
        let topEdge = canvas.height;
        let barLength = canvas.width - barStart;

        ctx.save();
        ctx.translate(barStart,0);
        
        ctx.beginPath();
        ctx.rect(0,0,barLength,canvas.height);
        ctx.fillStyle = "gold";
        ctx.fill();

        for (let i = 0; i < canvas.height; i+=20){
            ctx.beginPath();
            ctx.rect(0,(i*2.3)+40,barLength,5);
            ctx.fillStyle = "#f9bd1a";
            ctx.fill();
        }
        
        ctx.beginPath();
        ctx.rect(0,0,5,canvas.height);
        ctx.fillStyle = "black";
        ctx.fill();
    
        ctx.fillText("Saved Bees",20,25);

        for (let i = 0; i < player.savedBees.length; i++){
            Bee.staticDraw(ctx,40,(47*i)+55);
        }

        ctx.restore();
    }
}

class UI_Inventory{
    draw(){
        //background
        inventoryCTX.beginPath();
        inventoryCTX.rect(0,0,inventoryCanvas.width,inventoryCanvas.height);
        inventoryCTX.fillStyle = "tan";
        inventoryCTX.fill();

        // text
        // inventoryCTX.save();
        inventoryCTX.beginPath();
        // inventoryCTX.rotate(270*(Math.PI/180));
        inventoryCTX.fillStyle = "black";
        inventoryCTX.font = "bold 20px serif";
        // inventoryCTX.fillText("INVENTORY",-77,12);
        inventoryCTX.fillText("Inventory",20,43);

        for (let i = 0; i < player.inventory.length; i++){
            Bee.staticDraw(inventoryCTX,130+(i*60),25);
        }
        // inventoryCTX.restore();
    }
}

class UI_Title{
    draw(){
        // sky
        titleCTX.beginPath();
        titleCTX.rect(0,0,titleCanvas.width,titleCanvas.height);
        titleCTX.fillStyle = "lightblue";
        titleCTX.fill();

        // grass
        titleCTX.beginPath();
        titleCTX.rect(0,2*(titleCanvas.height/3),titleCanvas.width,titleCanvas.height/3);
        titleCTX.fillStyle = "#A1DF50";
        titleCTX.fill();

        // grass top
        titleCTX.beginPath();
        titleCTX.rect(0,2*(titleCanvas.height/3)+5,titleCanvas.width,5);
        titleCTX.fillStyle = "#74a03a";
        titleCTX.fill();

        // flower
        titleCTX.fillStyle = "red";
        titleCTX.save();
        let flowerCentreX = 50;
        let flowerCentreY = 40;

        for (let i = 0; i < 5; i++){
            let angle = i * (2 * Math.PI / 5);

            let petalX = flowerCentreX + Math.cos(angle) * 20;
            let petalY = flowerCentreY + Math.sin(angle) * 20;

            titleCTX.beginPath();
            titleCTX.arc(petalX, petalY, 20 * 0.75, 0, 2 * Math.PI);
            titleCTX.fill();
        }

        titleCTX.restore();

        // centre
        titleCTX.beginPath();
        titleCTX.arc(flowerCentreX, flowerCentreY, 20 * 0.6, 0, 2 * Math.PI);
        titleCTX.fillStyle = "gold";
        titleCTX.fill();

        // title text
        titleCTX.beginPath();
        titleCTX.fillStyle = "#000000";
        titleCTX.font = "bold 40px serif";
        titleCTX.fillText("Bee Rescue",100,2*titleCanvas.height/3 - 2);
    }
}

function Scenery_Background(){
    this.draw = function(){
        ctx.save();
        ctx.beginPath();
        ctx.rect(0,0,barStart,canvas.height);
        ctx.fillStyle = "#A1DF50";
        ctx.fill();

        ctx.restore();
    }
}


class Decoration{
    constructor(x,y,isSolid){
        this.name = "Generic Decoration";
        this.x = x;
        this.y = y;
        this.isSolid = isSolid;
        scene.push(this);
    }

    static generateFlowers(num){
        for (let i = 0; i < num; i++){
            let x = Math.random() * barStart -40;
            let y = Math.random() * canvas.height - 40;

            new Decoration_Flower(x,y);
        }
    }
}

class Decoration_Flower extends Decoration{
    constructor(x,y){
        super(x,y,false);
        this.colorsArray = ["#EB0062","#F4951A","#7AB8AA","purple","#FD7397"];
        this.color = this.colorsArray[Math.floor(Math.random() * this.colorsArray.length)];
        this.radius = Math.floor(Math.random() * (15 - 5 + 1)) + 5;
        this.pedals = Math.floor(Math.random() * (8 - 4 + 1)) + 4;

    }

    draw(){
        ctx.save();

        ctx.fillStyle = this.color;

        for (let i = 0; i < this.pedals; i++){
            let angle = i * (2 * Math.PI / this.pedals);

            let petalX = this.x + Math.cos(angle) * this.radius;
            let petalY = this.y + Math.sin(angle) * this.radius;

            ctx.beginPath();
            ctx.arc(petalX, petalY, this.radius * 0.75, 0, 2 * Math.PI);
            ctx.fill();
        }

        // Draw centre
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 0.6, 0, 2 * Math.PI);
        ctx.fillStyle = "gold";
        ctx.fill();

        ctx.restore();
    }

}


class Scene {
    constructor(name){
        this.name = name;
        this.beeWinCondition = -1;
        this.objects = [];
    }

    setup(){

    }

    drawAll(){
        for (let i = 0; i < scene.length; i++){
            scene[i].draw();
        }
    }

    moveAll(){

    }
}











class Collidable {
    constructor(length, height, posX, posY){
        this.name = "Generic Collidable";
        this.length = length;
        this.height = height;
        this.posX = posX;
        this.posY = posY;
        this.dX = 0;
        this.dY = 0;
        this.dirX = 1;
        this.dirY = 1;
        this.isSolid = false;
        this.hasCollision = true;
        this.isColliding = [false,false];
        this.bounces = false;
        // colliding horizontally or vertically
                           
    }

    static enforceCollision(obj1, obj2){
        
        // PREVENT OBJECTS FROM GOING OUTSIDE OF PLAYABLE
        for (let i = 0; i <= 1; i++){
            // just make sure both objects cannot pass through
            let currObj;
            if (i == 0){
                currObj = obj1;
            } else {
                currObj = obj2;
            }
            if (currObj.posX < 0){
                currObj.posX = 0;
            }

            // top
            if (currObj.posY < 0){
                currObj.posY = 0;
            }

            // right
            if (currObj.posX + currObj.length > barStart){
                currObj.posX = barStart - currObj.length;
            }

            // bottom
            if (currObj.posY + currObj.height > canvas.height){
                currObj.posY = canvas.height - currObj.height;
            }
        }

        if (obj1.hasCollision && obj2.hasCollision){

            if (obj1.caught || obj2.caught){
                return;
            }

            // debugCTX.save();
            // debugCTX.translate(320,2wa0);

            // left
            if (obj1.posX < 0){
                obj1.posX = 0;
            }

            // top
            if (obj1.posY < 0){
                obj1.posY = 0;
            }

            // right
            if (obj1.posX + obj1.length > barStart){
                obj1.posX = barStart - obj1.length;
            }

            // bottom
            if (obj1.posY + obj1.height > canvas.height){
                obj1.posY = canvas.height - obj1.height;
            }
            
            let obj1_strokeSize = 0;
            let obj2_strokeSize = 0;

            if (obj1.strokeSize != undefined){
                obj1_strokeSize = obj1.strokeSize / 2;
            }

            if (obj2.strokeSize != undefined){
                obj2_strokeSize = obj2.strokeSize / 2;
            }

            // A - - - - - B 
            // |           |   
            // |           |
            // |           |    E - - - - - F
            // |     1     |    |           |
            // |           |    |     2     |
            // |           |    |           |
            // C - - - - - D    G - - - - - H

            let pointA = [obj1.posX-obj1_strokeSize, obj1.posY-obj1_strokeSize];
            let pointB = [pointA[0] + obj1.length + 2*obj1_strokeSize, obj1.posY-obj1_strokeSize];
            let pointC = [pointA[0], obj1.posY + obj1.height + obj1_strokeSize];
            let pointD = [pointB[0], pointC[1]];

            let pointE = [obj2.posX-obj2_strokeSize, obj2.posY-obj2_strokeSize];
            let pointF = [pointE[0] + obj2.length + 2 * obj2_strokeSize, obj2.posY-obj2_strokeSize];
            let pointG = [pointE[0], obj2.posY + obj2.height + obj2_strokeSize];
            let pointH = [pointF[0], pointG[1]];

            let pointArr = [pointA,pointB,pointC,pointD,pointE,pointF,pointG,pointH];
            
            // if (obj1.name == "Player"){
            //     for (let i = 0; i < pointArr.length; i++){
            //         let alphabet = "ABCDEFGH";
            //         let num = alphabet.charAt(i);
            //         ctx.fillText(num,pointArr[i][0],pointArr[i][1]);
            //     }
            // }

            // if (obj1.name == "Player"){
            //     for (let i = 0; i < pointArr.length/2; i++){
            //         let alphabet = "ABCDEFGH";
            //         let num = alphabet.charAt(i);
            //         let str = num + " - X: " + pointArr[i][0].toFixed(1) + " Y: " + pointArr[i][1].toFixed(1);
            //         debugCTX.fillText(str,0,0+i*20);
            //     }
            // }

            // if (obj2.name == "1"){
            //     for (let i = pointArr.length/2, j = 0; i < pointArr.length; i++, j++){
            //         let alphabet = "ABCDEFGH";
            //         let num = alphabet.charAt(i);
            //         let str = num + " - X: " + pointArr[i][0].toFixed(1) + " Y: " + pointArr[i][1].toFixed(1);
            //         debugCTX.fillText(str,160,j*20);
            //     }
            // }
            
            // are they overlapping
            let overlapX = (
                pointB[0] > pointE[0] &&
                pointA[0] < pointF[0]
            );

            let overlapY = (
                pointC[1] > pointE[1] &&
                pointA[1] < pointG[1]
            );

            if (overlapX && overlapY) {

                if (obj1.name == "Player" && obj2.name == "Bee"){
                    player.inventory.push(obj2);
                    obj2.caught = true;
                    return;
                }

                if (obj2.name == "Player" && obj1.name == "Bee"){
                    player.inventory.push(obj1);
                    obj1.caught = true;
                    return;
                }

                if (obj1.name == "Player" && obj2.name == "Home" || obj1.name == "Home" && obj2.name == "Player"){
                    console.log("here!");
                    for (let i = player.inventory.length - 1; i >= 0; i--){
                        if (player.inventory[i].name == "Bee" && player.inventory[i].caught == true){
                            player.savedBees.push(player.inventory[i]);
                            player.inventory.splice(i,1);
                        }
                    }
                }
                
                if (!obj1.isSolid || !obj2.isSolid){
                    return;
                }

                let rightOverlap = pointB[0] - pointE[0];
                let leftOverlap = pointF[0] - pointA[0];
                let bottomOverlap = pointC[1] - pointE[1];
                let topOverlap = pointG[1] - pointA[1];

                // the *(***tiniest) overlap is the side that we want to go to
                let minOverlap = Math.min(rightOverlap,leftOverlap,bottomOverlap,topOverlap
                );

                // obj1 collision on its right
                if (minOverlap == rightOverlap) {
                    obj1.posX = pointE[0] - obj1.length - obj1_strokeSize;
                    
                    if (obj1.bounces){
                        obj1.dX *= -1;
                    } else {
                        obj1.dX = 0;
                    }

                    obj1.isColliding[0] = true;

                // obj1 collision on its left
                } else if (minOverlap == leftOverlap) {
                    obj1.posX = pointF[0] + obj1_strokeSize;

                    if (obj1.bounces){
                        obj1.dX *= -1;
                    } else {
                        obj1.dX = 0;
                    }
                    obj1.isColliding[0] = true;

                // obj1 collision on its bottom
                } else if (minOverlap == bottomOverlap) {

                    // Player hits obstacle below it
                    obj1.posY = pointE[1] - obj1.height - obj1_strokeSize;

                    if (obj1.bounces){
                        obj1.dY *= -1;
                    } else {
                        obj1.dY = 0;
                    }
                    obj1.isColliding[1] = true;

                // obj1 collision on top
                } else if (minOverlap == topOverlap) {
                    obj1.posY = pointG[1] + obj1_strokeSize;

                    if (obj1.bounces){
                        obj1.dY *= -1;
                    } else {
                        obj1.dY = 0;
                    }
                    obj1.isColliding[1] = true;
                }
            }


            // debugCTX.restore();
        }

        
    }

}

class ObstacleRect extends Collidable {
    constructor(length, height, posX, posY, innerColour, outlineColour, strokeSize){
        super(length, height, posX, posY);
        this.name = "Generic ObstacleRect";
        this.innerColour = innerColour;
        this.outline = outlineColour;
        this.strokeSize = strokeSize;
        this.isSolid = true;
        
    }

    draw(){
        ctx.save();
        ctx.beginPath();
        ctx.rect(this.posX,this.posY,this.length,this.height);
        ctx.fillStyle = this.innerColour;
        ctx.lineWidth = this.strokeSize;
        ctx.stroke();
        ctx.fill();
        ctx.restore();
    }

}

function enforceAllCollisons(){
    for (let i = 0; i < scene.length; i++){
        let curr = scene[i];

        for (let j = i + 1; j < scene.length; j++){
            if (i !== j){
                Collidable.enforceCollision(curr,scene[j]);
            }
        }
    }
}

class Bee extends Collidable {
    constructor(posX, posY){
        super(40, 28, posX, posY);

        this.name = "Bee";
        this.isSolid = true;
        this.speed = 0.5;
        this.bounces = true;
        this.caught = false;

        this.dX = this.speed;
        this.dY = this.speed;
        
        this.wingRight = false;
        
    }

    draw(){
        ctx.save();

        if (frame % 20 == 0){
            this.wingRight = !this.wingRight;
        }

        // origin is centre of bee
        ctx.translate(this.posX + this.length / 2,this.posY + this.height / 2);

        // Wings
        ctx.fillStyle = "rgba(255,255,255,0.7)";

        // left wing
        ctx.beginPath();
        ctx.ellipse(-5,-12,8,12,this.wingRight ? -0.4 : 0.4,0,2*Math.PI);
        ctx.fill();

        // right wing
        ctx.beginPath();
        ctx.ellipse(8,-12,8,12,this.wingRight ? 0.4 : -0.4,0,2*Math.PI);
        ctx.fill();

        // mask
        ctx.save();

        ctx.beginPath();
        ctx.ellipse(0,0,20,14,0,0,2*Math.PI);
        ctx.clip();

        // body
        ctx.fillStyle = "gold";
        ctx.fillRect(-20,-14,40,28);

        // stripes
        ctx.fillStyle = "black";

        for (let i = -12; i < 20; i += 14){
            ctx.fillRect(i,-14,7,28);
        }

        ctx.restore();

        // head
        ctx.beginPath();
        ctx.arc(-20,0,8,0,2*Math.PI);
        ctx.fillStyle = "black";
        ctx.fill();

        ctx.restore();
    }

    static getLength(){
        return 40;
    }

    static getWidth(){
        return 28;
    }

    static staticDraw(methodCTX,posX,posY){
        let wingRight = true;
        
        if (frame % 10 == 0){
            wingRight = !wingRight;
        }
        
        methodCTX.save();

        // origin is centre of bee
        methodCTX.translate(posX + 40 / 2,posY + 28 / 2);

        // wings
        methodCTX.fillStyle = "rgba(255,255,255,0.7)";

        // left wing
        methodCTX.beginPath();
        methodCTX.ellipse(-5,-12,8,12,this.wingRight ? 0.4 : -0.4,0,2*Math.PI);
        methodCTX.fill();

        // right wing
        methodCTX.beginPath();
        methodCTX.ellipse(8,-12,8,12,this.wingRight ? -0.4 : 0.4,0,2*Math.PI);
        methodCTX.fill();

        // mask
        methodCTX.save();

        methodCTX.beginPath();
        methodCTX.ellipse(0,0,20,14,0,0,2*Math.PI);
        methodCTX.clip();

        // body
        methodCTX.fillStyle = "gold";
        methodCTX.fillRect(-20,-14,40,28);

        // stripes
        methodCTX.fillStyle = "black";

        for (let i = -12; i < 20; i += 14){
            methodCTX.fillRect(i,-14,7,28);
        }

        methodCTX.restore();

        // head
        methodCTX.beginPath();
        methodCTX.arc(-20,0,8,0,2*Math.PI);
        methodCTX.fillStyle = "black";
        methodCTX.fill();

        methodCTX.restore();
    }


    

    move(){
        this.posX += this.dX;
        this.posY += this.dY;

        // left boundary
        if (this.posX < 0){
            this.posX = 0;
            this.dX *= -1;
        }

        // right boundary
        if (this.posX + this.length > barStart){
            this.posX = barStart - this.length;
            this.dX *= -1;
        }

        // top 
        if (this.posY < 0){
            this.posY = 0;
            this.dY *= -1;
        }

        // botttom
        if (this.posY + this.height > canvas.height){
            this.posY = canvas.height - this.height;
            this.dY *= -1;
        }
    }

    static removeCaughtBees(){
        for (let i = scene.length - 1; i >= 0; i--){
            if (scene[i].caught == true){
                scene.splice(i, 1);
            }
        }
    }

}

class Landmark_Home extends Collidable{
    constructor(){
        super(70,80,20,20);
        this.name = "Home";
    }
    draw(){
        ctx.save();
        ctx.moveTo(0,0);
        ctx.translate(this.posX+this.length/2,this.posY+this.height/2);
        
        ctx.beginPath();
        // ctx.rect(0,0,this.length,this.width);
        ctx.strokeStyle = "#F4951A";
        ctx.lineWidth = 3;
        ctx.fillStyle = "gold";
        ctx.ellipse(0,0,this.length/2,this.height/2,0,0,2*Math.PI);
        ctx.fill();
        ctx.stroke();
        ctx.clip();

        for (let i = 0; i < 4; i++){
            ctx.beginPath();
            ctx.rect(-this.length/2, -30+(i*20), this.length, 5);
            ctx.fillStyle = "black";
            ctx.fill();
        }

        ctx.fillStyle = "#232323";
        ctx.arc(0,this.height/5,15,0,2*Math.PI);
        ctx.fill();

        ctx.restore();
    }
}













































class Player extends Collidable{
    constructor(posX, posY){
        let length = 50;
        let height = 50;
        super(length,height,posX, posY);
        this.name = "Player";

        this.savedBees = [];

        this.maxSpeed = 6 * gameSpeed;
        this.speedMultiplier = 7 * gameSpeed;
        this.friction = 0.94;

        this.isShifting = false;
        this.isSprinting = false;

        this.innerColour = "lightblue";
        this.strokeSize = 3;

        this.isSolid = true;
        this.inventory = [];

        this.wingRight = false;

    }


    draw = function(){

        if (frame % 10 == 0){
            this.wingRight = !this.wingRight;
        }

        ctx.save();

        // origin is centre of bee
        ctx.translate(this.posX + this.length / 2,this.posY + this.height / 2);

        // Wings
        ctx.fillStyle = "rgba(255,255,255,0.7)";

        // left wing
        ctx.beginPath();
        ctx.ellipse(-5,-12,8,12,this.wingRight ? -0.4 : 0.4,0,2*Math.PI);
        ctx.fill();

        // right wing
        ctx.beginPath();
        ctx.ellipse(8,-12,8,12,this.wingRight ? 0.4 : -0.4,0,2*Math.PI);
        ctx.fill();

        // mask
        ctx.save();

        ctx.beginPath();
        ctx.ellipse(0,0,20,14,0,0,2*Math.PI);
        ctx.clip();

        // body
        ctx.fillStyle = "orange";
        ctx.fillRect(-20,-14,40,28);

        // stripes
        ctx.fillStyle = "black";

        for (let i = -12; i < 20; i += 14){
            ctx.fillRect(i,-14,7,28);
        }

        ctx.restore();

        // head
        ctx.beginPath();
        ctx.arc(20,0,8,0,2*Math.PI);
        ctx.fillStyle = "black";
        ctx.fill();

        ctx.restore();
    
        // ctx.save();
        // ctx.beginPath();
        // ctx.rect(this.posX,this.posY,this.length,this.height);
        // ctx.fillStyle = this.innerColour;
        // ctx.lineWidth = this.strokeSize;
        // ctx.stroke();
        // ctx.fill();
        // ctx.restore();
    }

    move = function(){
        for (let i = 0; i < keys.length; i++){
            let currentKey = keys[i];

            if (currentKey.state == "keydown"){
                switch (currentKey.code){
                    case ("KeyW"):
                        this.dirY = -1;
                        this.dY += (this.speedMultiplier * this.dirY);
                        break;
                    case ("KeyA"):
                        this.dirX = -1;
                        this.dX += (this.speedMultiplier * this.dirX);
                        break;
                    case ("KeyS"):
                        this.dirY = 1;
                        this.dY += (this.speedMultiplier * this.dirY);
                        break;
                    case ("KeyD"):
                        this.dirX = 1;
                        this.dX += (this.speedMultiplier * this.dirX);
                        break;
                    case ("ShiftLeft"):
                        this.isShifting = true;
                        break;
                    case ("Space"):
                        this.isSprinting = true;
                        break;
                }
            
            }

            if (currentKey.state == "keyup"){
                switch (currentKey.code){
                    case("ShiftLeft"):
                        this.isShifting = false;
                        break;
                    case ("Space"):
                        this.isSprinting = false;
                        break;
                }
            }

        }
        if (Math.abs(this.dX) > (this.maxSpeed)){
            this.dX = this.maxSpeed * this.dirX;
        }

        if (Math.abs(this.dY) > (this.maxSpeed)){
            this.dY = this.maxSpeed * this.dirY;
        }

        this.posX += this.dX * (this.isShifting ? .5 : 1) * (this.isSprinting ? 2 : 1);
        this.posY += this.dY * (this.isShifting ? .5 : 1) * (this.isSprinting ? 2 : 1);

        this.dX *= this.friction;
        this.dY *= this.friction;

    }

}

function userInputController(){
    this.handle = function(keyEvent){
        
        //debug
        // DEBUG_lastKeyEvent = keyEvent;

        let currentKey = new Key((keyEvent.code));
        
        for (let i = 0; i < keys.length; i++){
            if (keyEvent.code== keys[i].code){
                currentKey = keys[i];
            }
        }

        currentKey.state = keyEvent.type;
    }

}

function Key(keyCode){
    this.code = keyCode;
    this.state = "none";
}



























// function debugCanvasSetup(){
//     debugCanvas = document.getElementById("debug");
//     debugCTX = document.getElementById("debug").getContext("2d"); 
    
//     debugCTX.font = "14px Arial"
// }

// function debug(keyEvent){
//     debugCTX.resetTransform();
//     // let output = "";

//     // if (keyEvent != undefined){
//     //     output += "===" + frame + " " + keyEvent.key 
//     //     + " " + keyEvent.type + "===\n";
//     // } else {
//     //     output += "===" + frame + " No input===\n";
//     // }

//     // for (let i = 0; i < keys.length; i++){
//     //     output += keys[i].name + ": " + keys[i].state + "\n";
//     // }
//     // output += "x: " + player.posX.toFixed(1) + "\n";
//     // output += "Y: " + player.posY.toFixed(1) +"\n";
//     // output += "dX: " + player.dX.toFixed(3) + "\n";
//     // output += "dY: " + player.dY.toFixed(3) + "\n";
    
//     // output += "===" + frame + "===";
    
//     // console.log(output);
//     debugCTX.save();
//     debugCTX.clearRect(0, 0, debugCanvas.width, debugCanvas.height);

//     debugCTX.translate(20, 70);
//     debugCTX.rotate((Math.PI / 2) * 3);

//     debugCTX.fillStyle = "red";
//     debugCTX.fillText("DEBUG", 0, 0);

//     debugCTX.restore();

//     if (keyEvent != undefined){
//         debugCTX.fillText(("pressed: " + keyEvent.code),40,20);
//     } else {
//         debugCTX.fillText(("no input"),40,20);
//     }

//     debugCTX.fillText(("x: " + player.posX.toFixed(1)),150,20);
//     debugCTX.fillText(("Y: " + player.posY.toFixed(1)),150,40);
//     debugCTX.fillText(("dX: " + player.dX.toFixed(1)),150,60);
//     debugCTX.fillText(("dY: " + player.dY.toFixed(1)),150,80);

//     debugCTX.fillText(("x: " + obst1.posX.toFixed(1)),240,20);
//     debugCTX.fillText(("Y: " + obst1.posY.toFixed(1)),240,40);
//     debugCTX.fillText(("dX: " + obst1.dX.toFixed(1)),240,60);
//     debugCTX.fillText(("dY: " + obst1.dY.toFixed(1)),240,80);
// }