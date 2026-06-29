class coffeeMaker {
    boilWater() {
        console.log("boiling");
    }
    addCoffee() {
        console.log("adding coffee");
    }
    addMilk() {
        console.log("adding milk");
    }
    makeCoffee() {
        this.boilWater();
        this.addCoffee();
        this.addMilk();
        console.log("Coffee is ready");
    }
}
let c=new coffeeMaker();
c.makeCoffee();