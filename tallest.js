//get the highest value from the array

const heights = [45,66,77,55,52,62,82,72];
function getMax(numbers){
    let max = numbers[0];
    for(const number of numbers){
        if(number>max){
            max = number;
        }
    }
    return max;
}

const max = getMax(heights);
console.log('max value is: ',max);


