let a=10;
function outer() {
    let b=20;
    function inner() {
        if(true) {
            let c=30;
            console.log(a);//10
            console.log(b);//20
            console.log(c);//30
        }
            console.log(a);//10
            console.log(b);//20
        //  console.log(c);//undefined c
    }
    inner();
            console.log(a);//10
            //console.log(b);//undefined b
            //console.log(c);//undefined c
}
outer();
            console.log(a);//10
            //console.log(b);//undefined b
            //console.log(c);//undefined c