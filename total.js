const products = [
    {name: 'shmapo',price: 300},
    {name: 'chiruni',price: 50},
    {name: 'shirt', price: 250},
    {name: 'pant', price: 300}
];
function getShoppingTotal(numbers){
    let sum = 0;
    for(const number of numbers){
        sum = sum + number.price;
    }
    return sum;
}
const total = getShoppingTotal(products);
console.log('Total price is:',total);