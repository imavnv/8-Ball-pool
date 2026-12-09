const DELTA = 1/177;
const POCKET_RADIUS = 42;
const WHITE_BALL_START = new Vector2(413, 413);

function GameWorld(){
    this.balls = [
    [new Vector2(1022,413),COLOR.YELLOW],//1
    [new Vector2(1056,393),COLOR.YELLOW],//2
    [new Vector2(1056,433),COLOR.RED],//3
    [new Vector2(1090,374),COLOR.RED],//4
    [new Vector2(1090,413),COLOR.BLACK],//5
    [new Vector2(1090,452),COLOR.YELLOW],//6
    [new Vector2(1126,354),COLOR.RED],//7
    [new Vector2(1126,393),COLOR.RED],//8
    [new Vector2(1126,433),COLOR.RED],//9
    [new Vector2(1126,472),COLOR.RED],//10
    [new Vector2(1162,335),COLOR.RED],//11
    [new Vector2(1162,374),COLOR.RED],//12
    [new Vector2(1162,413),COLOR.YELLOW],//13
    [new Vector2(1162,452),COLOR.YELLOW],//14
    [new Vector2(1162,491),COLOR.YELLOW],//15
    [WHITE_BALL_START.copy(),COLOR.WHITE]
].map(params => new Ball(params[0], params[1]))


    this.whiteBall = this.balls[this.balls.length -1];
    this.stick = new Stick(new Vector2(413, 413), this.whiteBall.shoot.bind(this.whiteBall));

    this.table = {
        TOPY:57,
        RIGHTX:1443,
        BOTTOMY:768,
        LEFTX:57
    }

    this.pockets = [
        new Vector2(this.table.LEFTX, this.table.TOPY),                              // top-left
        new Vector2((this.table.LEFTX + this.table.RIGHTX) / 2, this.table.TOPY),     // top-middle
        new Vector2(this.table.RIGHTX, this.table.TOPY),                             // top-right
        new Vector2(this.table.LEFTX, this.table.BOTTOMY),                           // bottom-left
        new Vector2((this.table.LEFTX + this.table.RIGHTX) / 2, this.table.BOTTOMY), // bottom-middle
        new Vector2(this.table.RIGHTX, this.table.BOTTOMY)                           // bottom-right
    ];

    // --- turn / scoring state ---
    this.players = [
        { name: 'Player 1', score: 0, group: null },
        { name: 'Player 2', score: 0, group: null }
    ];
    this.currentPlayer = 0;
    this.pottedThisTurn = [];
    this.foulThisTurn = false;
    this.gameOver = false;
    this.winner = null;
}






GameWorld.prototype.handlecollisions = function(){
    for (let i = 0; i < this.balls.length; i++){
        this.balls[i].collidewith(this.table); 
        for (let j= 0; j< this.balls.length; j++){
            if(i === j){
                continue;
            }
            const firstBall = this.balls[i];
            const secondBall = this.balls[j]; 
            firstBall.collidewith(secondBall);

        
        }
    }

     
}

GameWorld.prototype.handlepockets = function(){
    for (let i = this.balls.length - 1; i >= 0; i--){
        const ball = this.balls[i];
        for (let j = 0; j < this.pockets.length; j++){
            const distance = ball.position.subtract(this.pockets[j]).length();
            if(distance < POCKET_RADIUS){
                this.pot(ball);
                break;
            }
        }
    }
}

GameWorld.prototype.pot = function(ball){
    if(ball === this.whiteBall){
        // scratch: cue ball potted is always a foul, respot it instead of removing
        this.foulThisTurn = true;
        ball.position = WHITE_BALL_START.copy();
        ball.velocity = new Vector2();
        ball.moving = false;
        return;
    }

    const index = this.balls.indexOf(ball);
    if(index !== -1){
        this.balls.splice(index, 1);
    }
    this.pottedThisTurn.push(ball.color);

    if(ball.color === COLOR.BLACK){
        this.handleBlackBallPotted();
    }
}

GameWorld.prototype.handleBlackBallPotted = function(){
    const player = this.players[this.currentPlayer];
    const remainingOwnBalls = player.group
        ? this.balls.filter(b => b.color === player.group).length
        : 1; // group not yet assigned means the player can't have legally cleared it

    this.gameOver = true;

    if(player.group && remainingOwnBalls === 0 && !this.foulThisTurn){
        this.winner = this.currentPlayer;
    } else {
        this.winner = (this.currentPlayer + 1) % 2;
    }
}

GameWorld.prototype.endTurn = function(){
    if(this.gameOver){
        return;
    }

    const player = this.players[this.currentPlayer];

    // first legal potted ball of a group assigns that group to the current player
    if(!player.group){
        const firstGroupColor = this.pottedThisTurn.find(color => color === COLOR.RED || color === COLOR.YELLOW);
        if(firstGroupColor && !this.foulThisTurn){
            player.group = firstGroupColor;
            const otherPlayer = this.players[(this.currentPlayer + 1) % 2];
            otherPlayer.group = firstGroupColor === COLOR.RED ? COLOR.YELLOW : COLOR.RED;
        }
    }

    // score = balls of your own group potted this turn
    let pottedOwnBall = false;
    for(let i = 0; i < this.pottedThisTurn.length; i++){
        if(this.pottedThisTurn[i] === player.group){
            player.score++;
            pottedOwnBall = true;
        }
    }

    const keepTurn = pottedOwnBall && !this.foulThisTurn;
    if(!keepTurn){
        this.currentPlayer = (this.currentPlayer + 1) % 2;
    }

    this.pottedThisTurn = [];
    this.foulThisTurn = false;
}

GameWorld.prototype.update = function(){
    if(this.gameOver){
        return;
    }

    this.handlecollisions();

    this.stick.update();
    for (let i = 0; i < this.balls.length; i++){
        this.balls[i].update(DELTA);
    }

    this.handlepockets();

    if(!this.ballsMoving() && this.stick.shot){
        this.stick.reposition(this.whiteBall.position);
        this.endTurn();
    }
}

GameWorld.prototype.draw = function(){
    Canvas.drawImage(sprites.background, {x: 0, y: 0});
    this.stick.draw();
    for (let i = 0; i < this.balls.length; i++){
        this.balls[i].draw();
    }
    this.drawHUD();
}

GameWorld.prototype.groupName = function(color){
    if(color === COLOR.RED){
        return 'Red';
    }
    if(color === COLOR.YELLOW){
        return 'Yellow';
    }
    return 'unassigned';
}

GameWorld.prototype.drawHUD = function(){
    const p1 = this.players[0];
    const p2 = this.players[1];

    Canvas.drawText(
        p1.name + ': ' + p1.score + ' (' + this.groupName(p1.group) + ')',
        new Vector2(20, 40),
        { color: this.currentPlayer === 0 ? '#ffe066' : '#ffffff' }
    );

    Canvas.drawText(
        p2.name + ': ' + p2.score + ' (' + this.groupName(p2.group) + ')',
        new Vector2(20, 75),
        { color: this.currentPlayer === 1 ? '#ffe066' : '#ffffff' }
    );

    if(!this.gameOver){
        Canvas.drawText(
            this.players[this.currentPlayer].name + "'s turn",
            new Vector2(1580, 40),
            { align: 'right' }
        );
    } else {
        Canvas.drawText(
            this.players[this.winner].name + ' wins!',
            new Vector2(800, 400),
            { font: '60px Arial', color: '#ffe066', align: 'center' }
        );
    }
}

GameWorld.prototype.ballsMoving = function(){
    let ballsMoving = false;
    for (let i = 0; i < this.balls.length; i++){
        if(this.balls[i].moving){
            ballsMoving = true;
            break;
        }
    }
    return ballsMoving;

}