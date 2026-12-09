let sprites = {};
let assestsStillLoading = 0;

function assestsLoadingLoop(callback){
    if(assestsStillLoading){
        requestAnimationFrame(assestsLoadingLoop.bind(this, callback));
    } else {
        callback();
    }
}

function loadAssests(callback){
    function loadSprite(filename){
        assestsStillLoading++;

        let spriteNewImage = new Image();
        spriteNewImage.src = './assets/sprites/' + filename;

        spriteNewImage.onload = function(){
            assestsStillLoading--;
        }

        return spriteNewImage;
    }

    sprites.background = loadSprite('spr_background4.png');
    sprites.stick = loadSprite('spr_stick.png');
    sprites.whiteBall = loadSprite('spr_ball2.png');
    sprites.redBall = loadSprite('spr_redBall2.png');
    sprites.yellowBall = loadSprite('spr_yellowBall2.png');
    sprites.blackBall = loadSprite('spr_blackBall2.png');


    assestsLoadingLoop(callback);
}

function getBallSpritebycolor(color){
     switch(color){
        case COLOR.RED:
            return sprites.redBall; 
        case COLOR.YELLOW:
            return sprites.yellowBall;
        case COLOR.BLACK:
            return sprites.blackBall;  
        case COLOR.WHITE:
            return sprites.whiteBall ; 
     }
}