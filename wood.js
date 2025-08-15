//wood calculator

function woodQuantity(chair,table,bed){
    const perChairWood = 3;
    const perTableWood = 10;
    const perBedWood = 50;
    const tableTotalWood = table*perTableWood;
    const chairTotalWood = chair*perChairWood;
    const bedTotalWood = bed*perBedWood;

    const totalWood = tableTotalWood + chairTotalWood + bedTotalWood;

    return totalWood;
}
const wood = woodQuantity(3,4,5);
console.log('Required Wood: ',wood);