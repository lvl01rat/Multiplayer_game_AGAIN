// Get the canvas and drawing context
let canvas = document.getElementById("gameCanvas");
let pencil = canvas.getContext("2d");

pencil.imageSmoothingEnabled = false;


//grab zombie images
let zombieBack = document.getElementById("zombie_back");
let zombieFront = document.getElementById("zombie_front");
let zombieRight = document.getElementById("zombie_right");
let zombieLeft = document.getElementById("zombie_left");

//grab bush images
let bushBack = document.getElementById("bush_back");
let bushFront = document.getElementById("bush_front");
let bushRight = document.getElementById("bush_right");
let bushLeft = document.getElementById("bush_left");

//item image
let itemSprite = document.getElementById("coin");

// -----------------------------------------------
// Character objects
let zombie = {
    x: 50,
    y: 50,
    width: 100,
    height: 100,
    speed: 10,
    upKey: "w",
    downKey: "s",
    leftKey: "a",
    rightKey: "d",
    sprite : {
        back : zombieBack,
        front : zombieFront,
        right : zombieRight,
        left : zombieLeft,
    },

    currentSprite : zombieFront,


    draw: function() { //this code lets you control the zombie
        pencil.drawImage(this.currentSprite, this.x, this.y, this.width, this.height);
    },
    move: function(keysPressed) {
       //Need to add code here!

       if (keysPressed[this.upKey]){
        (0,0, canvas.width, canvas.height);
        this.y-= this.speed;
        this.currentSprite = this.sprite.back;
       } else if (keysPressed[this.downKey]){
        (0,0, canvas.width, canvas.height);
        this.y+= this.speed
        this.currentSprite = this.sprite.front;

       } else if (keysPressed[this.leftKey]){
        (0,0, canvas.width, canvas.height);
        this.x-= this.speed
        this.currentSprite = this.sprite.left;
       } else if (keysPressed[this.rightKey]){
        (0,0, canvas.width, canvas.height);
        this.x+= this.speed
        this.currentSprite = this.sprite.right;
       }
    }
};

let bush = {
    x: 400,
    y: 220,
    width: 100,
    height: 100,
    speed: 10,
    upKey: "i",
    downKey: "k",
    leftKey: "j",
    rightKey: "l",
    sprite : {
        back : bushBack,
        front : bushFront,
        right : bushRight,
        left : bushLeft,
    },

    currentSprite : bushFront,

    draw: function() {
        pencil.drawImage(this.currentSprite, this.x, this.y, this.width, this.height);
    },
    move: function(keysPressed) {
         //Need to add code here!

        if (keysPressed[this.upKey]){
            (0,0, canvas.width, canvas.height);
            this.y-= this.speed;
            this.currentSprite = this.sprite.back;
           } else if (keysPressed[this.downKey]){
            (0,0, canvas.width, canvas.height);
            this.y+= this.speed
            this.currentSprite = this.sprite.front;
    
           } else if (keysPressed[this.leftKey]){
            (0,0, canvas.width, canvas.height);
            this.x-= this.speed
            this.currentSprite = this.sprite.left;
           } else if (keysPressed[this.rightKey]){
            (0,0, canvas.width, canvas.height);
            this.x+= this.speed
            this.currentSprite = this.sprite.right;
           }
    }
};

let coin = {
    x: 250,
    y: 170,
    width: 50,
    height: 50,
    draw: function() {
        pencil.drawImage(itemSprite, this.x, this.y, this.width, this.height); { 

        }

    }

}




// -----------------------------------------------
// Track pressed keys
let keysPressed = {};
window.addEventListener("keydown", function(e) {
    keysPressed[e.key] = true;
});
window.addEventListener("keyup", function(e) {
    keysPressed[e.key] = false;
});

// -----------------------------------------------
// Utility function to check distance
function getDistance(a, b) {
    let dx = (a.x + a.width/2) - (b.x + b.width/2);
    let dy = (a.y + a.height/2) - (b.y + b.height/2);
    return Math.sqrt(dx*dx + dy*dy);
}

console.log(getDistance(
    {x : 0, y : 3, width : 1, height : 1},
    {x : 4, y : 0, width : 1, height : 1}
));
// -----------------------------------------------
// Game loop
function gameLoop() {
    // Draw background
    pencil.clearRect(0, 0, canvas.width, canvas.height);
    pencil.drawImage(background, 0, 0, canvas.width, canvas.height);

    // Move characters
    zombie.move(keysPressed);

    bush.move(keysPressed);

    // Draw characters
    zombie.draw();

    bush.draw();
    // Draw item
    coin.draw();



    // Use getDistance here to check to see how close the characters are!

let zombieToCoinDistance = getDistance(coin, zombie);
if(zombieToCoinDistance < 20){
    coin.x = Math.random() * canvas.width;
    coin.y = Math.random() * canvas.height;
}

let bushToCoinDistance = getDistance(coin, bush);
if(bushToCoinDistance < 40){
    coin.x = Math.random() * canvas.width;
    coin.y = Math.random() * canvas.height;
}

}


setInterval(gameLoop, 50);