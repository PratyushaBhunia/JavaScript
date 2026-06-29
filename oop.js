//creating obj directly
let student={
    name:"Rahul",
    age:23,
    email:"rahul@gamil.com",
    study(){
        console.log("Rahul studies");
    }
};
console.log(student.name);
console.log(student.age);
console.log(student.email);
student.study();
//creating obj by declaring inside the calss
class stu{
    name="Abhi";
    age=25;
    study1(){
        console.log("Abhi studies");
    } 
}
let s=new stu();
console.log(s.name);
console.log(s.age);
s.study1();
//constructor
class animal{
    constructor(name, color){
        this.name=name;
        this.color=color;
    }
    bite(){
        console.log(this.name, "biting");
    }
}
let a1=new animal("cat", "white");
let a2=new animal("dog", "black");
let a3=new animal("tiger", "yellow");
console.log(a1.name);
console.log(a1.color);
a1.bite();
console.log(a2.name);
console.log(a2.color);
a2.bite();
console.log(a3.name);
console.log(a3.color);
a3.bite();