function add(){
    console.log(10+10);
}
function add(a){
    console.log(a+20);
}
function add(a, b){
    console.log(a+b);
}
add();
add(10);
add(30, 10);
function dis(...numbers) {
    let sum = 0;
    for(let num of numbers) {
        sum = sum + num;
    }
    return sum;
}
console.log(dis(10));
console.log(dis(10, 30));
console.log(dis(10, 30, 40));