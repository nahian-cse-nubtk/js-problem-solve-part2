function layeredDiscountPrice(quantity){
    const first100PicesPerPrice = 100;
    const second100PicesPerPrice = 90;
    const above200PicesPerPrice = 70;

    if(quantity<=100){
        const total = first100PicesPerPrice*quantity;
        return total;
    }
    else if(quantity<=200){
        const first100PicesTotal = first100PicesPerPrice*100;
        const remainingQuantity = quantity - 100;
        const remainingTotal = second100PicesPerPrice*remainingQuantity;
        const total = first100PicesTotal + remainingTotal;
        return total;
    }
    else{
        const first100picesTotal = first100PicesPerPrice*100;
        const second100PicesTotal = second100PicesPerPrice*100;
        const remainingQuantity = quantity-200;
        const remainingTotal = remainingQuantity*above200PicesPerPrice;
        const total = first100picesTotal + second100PicesTotal + remainingTotal;
        return total;
    }
}
const totalPrice = layeredDiscountPrice(400);
console.log(totalPrice);