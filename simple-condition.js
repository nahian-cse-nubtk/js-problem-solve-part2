const disha = 56;
const salman = 66;
if(disha>salman)
{
    console.log('disha we will get the strawbery');
}
else
{
    console.log('salman will get the strawbery');
}

//now we will make a function or machine that will get who will get the strawbery for the getting more mark compare to other

function getMax(num1,num2)
{
    if(num1>num2)
    {
        return num1;

    }
    else
    {
        return num2;
    }
}
const max = getMax(56,77);
console.log(max);
const max1 = getMax(77,99);
const max2 = getMax(88,98);
const ultimateMax =getMax(max1,max2);

console.log(ultimateMax);