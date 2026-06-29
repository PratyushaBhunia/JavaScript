function order(callprepare, callserve){
    console.log("1. ordered food.")
    callprepare();
    callserve();
}
function callprepare(){
    console.log("2. preparation started");
}
function callserve(){
    console.log("3. enjoy your food")
}
order(callprepare, callserve);