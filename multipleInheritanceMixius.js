const fly= {
    fly(){
        console.log("Flying")
    }
};
const swim= {
    swim() {
        console.log("Swiming")
    }
};
class duck {}
Object.assign(duck.prototype, fly, swim);
let d=new duck();
d.fly();
d.swim();