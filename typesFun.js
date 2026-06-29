//function declaration
function greet(){
    console.log("Hello everyone after function declaration");
}
greet();
//function Expression
let greet1 = function(){
    console.log("Hello Everyone after function Expression");
}
greet1();
//arrow function
let greet2 = () => console.log("Hello Everyone after arrow function");
greet2();
const add = (a, b) => console.log(a+b);
add(20, 30); 
//IIFE: Immediately invoked function Expression (Anonymous function)
(function(){
    console.log("Hello Everyone from IIFE")
})();