class bank{
    #balance;//private variable
    constructor(balance) {
        this.#balance=balance;
    }
    getBalance() {
        return this.#balance;
    }
    deposit(amt) {
        this.#balance += amt;
        console.log(`Deposited : ${amt}`)
    }
}
let b=new bank(30000);
b.deposit(20000);
console.log("available balance is: ",b.getBalance());