// Now we will findout maximum number from three numbers

const jim = 48;
const mim = 67;
const kim = 88;

function maxOfThree(num1,num2,num3){
    if(num1>num2&&num1>num3){
        return num1;
    }
    else if(num2>num1&&num2>num3){
        return num2;
    }
    else{
        return num3;
    }
}

console.log('the max number is:',maxOfThree(jim,mim,kim));

//find max using js build in max function

const max = Math.max(75,44,32,85,98,22,32,11);
console.log('the max number is: ',max);