class shoppingCard{
    constructor() {
        this.items = [];
    }
    addingItem(item){
        this.items.push(item);
        console.log(item,"added to the card");
    }
    viewCard() {
        console.log("Your card contains:", this.items.join(", "));
    }
}
let s=new shoppingCard();
s.addingItem("laptop");
s.addingItem("bed");
s.viewCard();