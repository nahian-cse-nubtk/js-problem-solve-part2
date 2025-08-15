const products = [
    {name: 'T-shirt', price: 300,Quantity: 2},
    {name: "shirt",price: 450, Quantity: 3},
    {name: 'pant', price: 500,Quantity: 4},
    {name: 'panjabi',price: 1500, Quantity: 5}
];

function cartTotal(numbers){
    let total = 0;
    for(const number of numbers){
        total = total + number.price*number.Quantity;
    }
    return total;
}
const shopingCost = cartTotal(products);
console.log('Total Price:',shopingCost);