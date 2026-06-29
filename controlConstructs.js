//if statement
let age=20;
if(age>=18){
    console.log("Eligible for vote");
}
//if else statement
let num=-30;
if(num<0){
    console.log("negetive num")
} else {
    console.log("positive num")
}
//else if statement
num=0;
if(num<0){
    console.log("negetive num")
} else if(num>0) {
    console.log("positive num")
} else {
    console.log("zero")
}
//nested if statement
let marks=68;
if(marks>=40){
    if(marks>=80){
        console.log("Distinction")
    } else {
        console.log("First class")
    }
    console.log("pass")
} else {
    console.log("not pass")
}
//switch case
let grade='C';
switch(grade){
    case 'A': console.log("Excellent")
    break;
    case 'B': console.log("Good")
    break;
    case 'C': console.log("Average")
    break;
    case 'D': console.log("Poor")
    break;
    default: console.log("Invalid grade")
    break;
}
let month=2;
switch(month){
    case 3:
    case 4:
    case 5:
        console.log("summer");
        break;
    case 11:
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 6:
    case 7:
    case 8:
    case 9:
        console.log("Rainy");
        break;
}
//for loop
for(let i=0; i<=10; i++){
    console.log(i);
}
//while loop
let i=0;
while(i<=5){
    console.log(i);
    i++;
}
//do while loop(do it in a separate html file)
//let pin;
//do{
//    pin=parseInt(prompt("Enter pin"))
//} while(pin !== 1234);
//document.write("Access Granted")
//for-of
let fruits=["apple", "banana", "cherry"];
for(let fruit of fruits){
    console.log(fruit);
}
//for-in
let student={ name: "Pratyusha", age: 22, grade: "A"};
for(let key in student){
    console.log(key + " is " + student[key]);
}
//forEach 
let numbers=[1, 2, 3, 4]
numbers.forEach(n => console.log(`Square of ${n} = ${n*n}`))
//break
for(let i=0; i<=5; i++){
    if(i==3){
    break;
    }
    console.log(i);
}
//continue
for(let i=0; i<=5; i++){
    if(i==3){
    continue;
    }
    console.log(i);
}
//return
function dis(a){
    return a*a;
}
console.log(dis(4));