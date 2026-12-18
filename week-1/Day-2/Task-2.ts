type circle={
    radius:number;
};
type triangle={
    base:number;
    height:number;
};
type square={
    side:number;
};
type rectangle={
    length:number;
    breadth:number;
};
type Shape=circle | triangle | square | rectangle;
function areas(shape:Shape):number{
    if("radius" in shape){
        return Math.PI *shape.radius*shape.radius;
    }
    else if("base" in shape){
        return 0.5*shape.base*shape.height;
    }
    else if("side" in shape){
        return shape.side**0.5;
    }
    else{
        return shape.length*shape.breadth;
    }
    }

const Circle:circle={
    radius:5
};
const Triangle:triangle={
    base:3,
    height:4
};
const Square:square={
    side:5
    
};
const Rectangle:rectangle={
    length:12,
    breadth:5
};

console.log(areas(Circle));
console.log(areas(Triangle));
console.log(areas(Square));
console.log(areas(Rectangle));
