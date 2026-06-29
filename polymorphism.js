class animal {
    sound() {
        console.log("animal makes sound.")
    }
}
class dog extends animal {
    sound() {
        console.log("dog barks");
    }
}
class cat extends animal {
    sound() {
        console.log("cat meows");
    }
}
let a=new animal();
let d=new dog();
let c=new cat();

a.sound();
d.sound();
c.sound();