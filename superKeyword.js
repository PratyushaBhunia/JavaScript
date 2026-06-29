class perent {
    constructor(name){
        this.name=name;
    }
    marry() {
        console.log("Married at 28 years old")
    }
}
class child extends perent {
    constructor(name, age){
        super(name);
        this.age=age;
    }
    marry() {
        super.marry();
        console.log("Married at 30 years old")
    }
}
let c=new child("akash", 23);
console.log(c.name);
console.log(c.age);
c.marry();
