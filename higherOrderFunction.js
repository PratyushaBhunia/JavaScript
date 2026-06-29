const nums=[1, 2, 3, 4, 5, 6];
const double=nums.map(num => num*2);

const filtered=double.filter(num => num>5);

const total=filtered.reduce((sum, num) => sum+num, 0);
console.log(double)
console.log(filtered)
console.log(total)
