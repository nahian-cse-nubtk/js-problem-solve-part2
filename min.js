const prices = [20000,13000,100000,50000,20000,30000];
function getMin(numbers){
    let min  = numbers[0];
    for(const number of numbers){
        if(number<min){
            min = number;
        }
    }
    return min;
}

const cheap = getMin(prices);
console.log("chepest price : ",cheap);