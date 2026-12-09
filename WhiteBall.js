const BALL_ORIGIN = new Vector2(25, 25);
const BALL_diameter = 38;

function Ball(position,color){
    this.position = position;
    this.velocity = new Vector2();
    this.moving = false;
    this.color = color;
    this.sprite = getBallSpritebycolor(color);
}

Ball.prototype.update = function(DELTA){
    this.position.addTo(this.velocity.mult(DELTA));
    this.velocity = this.velocity.mult(0.984);
    if (this.velocity.length()<5){
        this.velocity = new Vector2();
        this.moving = false;
    }
}

Ball.prototype.draw = function(){
    Canvas.drawImage(this.sprite , this.position, BALL_ORIGIN);
}

Ball.prototype.shoot = function(power, rotation){
    this.velocity = new Vector2(power * Math.cos(rotation), power * Math.sin(rotation));
    this.moving =true;
}

Ball.prototype.collidewithBall = function(other){
       //find normal vector
    const n = this.position.subtract(other.position);

    //find distance 
    const dist = n.length();

    if(dist>BALL_diameter || dist===0){
        return;  //no collision
    }

    //finding minimum translation distance
    const mtd = n.mult((BALL_diameter-dist)/dist); 

    //push pull buttons apart
    this.position = this.position.add(mtd.mult(1/2));
    other.position = other.position.subtract(mtd.mult(1/2));


    // find unit vector
    const un = n.mult(1/dist); 

    //find tangent
    const ut = new Vector2(-un.y,un.x);


    //project velocities onto unit normal and unit tangent vector
    const v1n = un.dot(this.velocity);
    const v1t = ut.dot(this.velocity);
    const v2n = un.dot(other.velocity);
    const v2t = ut.dot(other.velocity);

    //find new normal velocities (elastic collision, equal mass: swap normal components)
    let v1ntag = v2n;
    let v2ntag = v1n; 

    //convert scalar normal and tangential velocities into vectors
    const v1nVec = un.mult(v1ntag);
    const v1ttag = ut.mult(v1t);
    const v2nVec = un.mult(v2ntag);
    const v2ttag = ut.mult(v2t);


    // update velocities
    this.velocity = v1nVec.add(v1ttag);
    other.velocity = v2nVec.add(v2ttag);

    this.moving = true;
    other.moving = true;


}

Ball.prototype.collidewithTable = function(table){
    const radius = BALL_diameter / 2;

    if(this.position.x - radius < table.LEFTX){
        this.position.x = table.LEFTX + radius;
        this.velocity.x = -this.velocity.x;
    }
    else if(this.position.x + radius > table.RIGHTX){
        this.position.x = table.RIGHTX - radius;
        this.velocity.x = -this.velocity.x;
    }

    if(this.position.y - radius < table.TOPY){
        this.position.y = table.TOPY + radius;
        this.velocity.y = -this.velocity.y;
    }
    else if(this.position.y + radius > table.BOTTOMY){
        this.position.y = table.BOTTOMY - radius;
        this.velocity.y = -this.velocity.y;
    }
}


Ball.prototype.collidewith = function(object){
    if (object instanceof Ball){
        this.collidewithBall(object);
    }
    else{
        this.collidewithTable(object); 
    }

}