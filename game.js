function Game(){
}

Game.prototype.init = function(){
    this.gameWorld = new GameWorld();
}

Game.prototype.start = function(){
    Poolgame.init();
    Poolgame.mainloop();
}

Game.prototype.mainloop = function(){
    Canvas.clear();

    Poolgame.gameWorld.update();
    Poolgame.gameWorld.draw();
    Mouse.reset();

    requestAnimationFrame(Poolgame.mainloop);
}

let Poolgame = new Game();