const p=new Promise((resolve, reject) => {
    //let app="BookMyShow"
    let app="instagram"
    if(app==="BookMyShow") {
        resolve();
    } else {
        reject(new Error("The app is not found"));
    }
})

p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Opening the app");
            resolve();
        }, 8000)
    })
})

p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select Seats & movies")
            resolve()
        }, 3000)
    })
})

p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Make payment")
            resolve()
        }, 1000)
    })
})

p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Booked!")
        }, 2000)
    })
})

p.catch((e) => {
    console.log(e.message)
})

p.finally(() => {
    console.log("closing the app")
})