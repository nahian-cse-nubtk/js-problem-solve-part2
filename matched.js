const products= [
    {id: 1, name: 'xiami phone',price: 20000},
    {id: 2, name: 'Nokia Phone',price: 2000},
    {id: 3, name: 'Oppo phone',price: 19000},
    {id: 4, name: 'iphone',price: 200000},
    {id: 5, name: 'lenovo laptop',price: 40000},
    {id: 6, name: 'assus Laptop',price: 60000},
    {id: 7, name: 'walton laptop',price: 30000},
    {id: 8, name: 'dell laptop',price: 500000},
    {id: 9, name: 'oppo phone',price: 20000},
];

function matchedProducts(products, search){
    const matched = [];
    for(const product of products){
        if(product.name.toUpperCase().includes(search.toUpperCase()))
        {
            matched.push(product);
        }
    }
    return matched;
}
console.log(matchedProducts(products,"phone"));