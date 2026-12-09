function canvas2d(){
    this._canvas = document.getElementById('canvas');
    this._canvasContext = this._canvas.getContext('2d');
}

canvas2d.prototype.clear = function(){
    this._canvasContext.clearRect(0, 0, this._canvas.width, this._canvas.height);
}

canvas2d.prototype.drawImage = function(image, position, origin, rotation = 0){
    if(!position){
        position = new Vector2();
    }
    if(!origin){
        origin = new Vector2();
    }

    this._canvasContext.save();
    this._canvasContext.translate(position.x, position.y);
    this._canvasContext.rotate(rotation);
    this._canvasContext.drawImage(image, -origin.x, -origin.y);
    this._canvasContext.restore();
}

canvas2d.prototype.drawText = function(text, position, options){
    options = options || {};
    const font = options.font || '28px Arial';
    const color = options.color || '#ffffff';
    const align = options.align || 'left';

    this._canvasContext.save();
    this._canvasContext.font = font;
    this._canvasContext.fillStyle = color;
    this._canvasContext.textAlign = align;
    this._canvasContext.fillText(text, position.x, position.y);
    this._canvasContext.restore();
}

let Canvas = new canvas2d();