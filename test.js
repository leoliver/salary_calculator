
const {
    calculateCLT,
    calculatePJ
} = require('./src/services/salaryCalculator');

const clt = calculateCLT({
    salary: 6000,
    dependents: 0,
    transport: 100,
    health: 150,
    meal: 50
});

console.log('RESULTADO CLT');
console.log(clt);

const pj = calculatePJ({
    salary: 8000,
    taxRate: 6,
    inss: 300,
    transport: 100,
    health: 150,
    meal: 50,
    otherExpenses: 200
});

console.log('RESULTADO PJ');
console.log(pj);
