function multiply(num1,num2){
    if(typeof num1 ==='number'&& typeof num2 === 'number'){


    const mult = num1*num2;
    return mult;
    }
    else {
        return "invalid"
    }
}
const result = multiply(4,"5");
console.log(result);

function fullName(first , last){
    if(typeof first !== 'string' || typeof last !== 'string'){
        return "give the both part string";
    }
    const full = first+ " "+last;
    return full;

}
console.log(fullName('sojib',5));

function getPrice(product){
    if(typeof product !== 'object'){
        return "please provide an object";
    }
    return product.name;
}
console.log(getPrice({name: 'water bottle',price: 20, color: 'white'}));

function getSecondNumber(numbers){
    if(Array.isArray(numbers)===false){
        return "provide an array";
    }
    return numbers[1];
}
console.log(getSecondNumber([23,33,41,23,33,35,56,88]));