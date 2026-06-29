function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

async function bookTicket() {
    await wait(8000);
    console.log("Opening the app")
    await wait(3000);
    console.log("Select Seats & movies")
    await wait(1000);
    console.log("Make payment")
    await wait(2000);
    console.log("Booked!")
}
bookTicket();