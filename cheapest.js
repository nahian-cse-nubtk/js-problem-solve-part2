const mobiles = [
    {name: 'Samsung',price: 20000,camera: '12MP'},
    {name: 'opppo',price: 30000,camera: '14MP'},
    {name: 'Itel',price: 25000,camera: '16MP'},
    {name: 'HTC',price: 40000,camera: '17MP'}
];

function getChepestPhone(phones){
    let min = phones[0];
    for(const phone of phones){
        if(phone.price<min.price){
            min = phone;
        }
    }
    return min;
}
const cheap = getChepestPhone(mobiles);
console.log("cheapest Phone :",cheap);
