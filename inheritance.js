class parent {
    constructor(age, color) {
        this.age=age;
        this.color=color;
    }
    hair(){
        console.log("currly");
    }
    //inherited method for child class
    eat() {
        console.log("non-veg");
    }
}
class child extends parent{
    //child-specific method
    working() {
        console.log("Working");
    }
    //overriden method
    hair(){
        console.log("stright");
    }
}
let p=new parent(23, "white");
let c=new child();
c.hair()
c.working()
c.eat()