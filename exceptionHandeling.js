console.log("program started");
try {
    let a=10/b;
} catch(e){
    console.log("Error handeled &",e.message);
} finally {
    console.log("program ended")
}

//or

try {
    let a=10/b;
    throw new Error("please define b!")
    console.log(a);
} catch(e) {
    console.log(e.message);
} finally {
    console.log("Thanks")
}
//throw
let age=17;
try{
    if(age<18){
        throw new Error("age should be greater than 18, not eligible");
    }
} catch(e) {
    console.log(e.message);
} finally {
    console.log("Thank u!")
}