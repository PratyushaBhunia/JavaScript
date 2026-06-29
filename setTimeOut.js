//Asynchronous
setTimeout (() => {
    console.log("1. Open BookMyShow");
}, 8000);
setTimeout (() => {
    console.log("2. Search movie & seats");
}, 3000);
setTimeout (() => {
    console.log("3. make payment");
}, 1000);
setTimeout (() => {
    console.log("4. booked");
}, 2000);
//synchronous with the help of callbacks (disAdv: callback hell: structure like this: >)

setTimeout (() => {
    console.log("1. Open BookMyShow");
        setTimeout (() => {
        console.log("2. Search movie & seats");
            setTimeout (() => {
                console.log("3. make payment");
                    setTimeout (() => {
                        console.log("4. booked");
            }, 2000);
        }, 1000);
    }, 3000);
}, 8000);