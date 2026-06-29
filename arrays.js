let stu_info=[102, "abhi", 8.9, true]
console.log(stu_info);
console.log(stu_info[1]);
let arr=new Array(1, 2, 3, 4);
console.log(arr);
arr.push(5);
console.log(arr);
arr.unshift(100);
console.log(arr);
arr.pop();
console.log(arr);
arr.shift();
console.log(arr);
let num=[10, 20, 30, 40];
console.log(num);
num.splice(2, 1);
console.log(num);
num.splice(1, 0, 100, 200);
console.log(num);
num.splice(3, 1, -2);
console.log(num);
let num2=[1, 2, 3, 4];
console.log(num2.slice(1, 3));
console.log(num2);
let fruits=["banana", "mango", "apple"];
console.log(fruits.indexOf("mango"));
console.log(fruits.includes("Mango"));
console.log(fruits.sort());
console.log(fruits.reverse());
console.log(fruits)
fruits.forEach(fruit => console.log(fruit));
fruits.forEach(fruit => process.stdout.write(fruit + " "))
console.log();
num2.forEach(i => console.log(`Number is ${i*5}`))
let num3=[1, 2, 3];
let square=num3.map(nums => nums*nums)
console.log(square)
console.log(num3);//which means it does not modify the original array
console.log(num3.filter(nums => nums%2===0))
console.log(num3)