function add(num1,num2){
    return num1 + num2;
}
function subtraction(num1,num2){
    return num1 - num2;
}
function multiply(num1,num2){
    return num1*num2;
}
function divide(num1,num2){
    return num1/num2;
}
function calculator(a,b,operation){
    if(operation==='add'){
        const result = add(a,b);
        return result;
    }
    else if(operation==='subtraction'){
        const result = subtraction(a,b);
        return result;
    }
    else if(operation==='multiply'){
        const result = multiply(a,b);
        return result;
    }
    else if(operation==='divide'){
        const result = divide(a,b);
        return result;
    }
    else{
        return "only 'add','subtraction','multiply','divide' operations are allowed";
    }
}

const result = calculator(5,10,'add');
const result2 = calculator(5,10,'multiply');
console.log(result);
console.log(result2);