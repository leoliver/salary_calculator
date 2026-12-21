const INSS_2026 = [
    { limit: 1621.00, rate: 0.075 },
    { limit: 2902.84, rate: 0.09 },
    { limit: 4354.27, rate: 0.12 },
    { limit: 8475.55, rate: 0.14 }
];

const IRRF_2026 = [
    { limit: 2428.80, rate: 0, deduction: 0 },
    { limit: 2826.65, rate: 0.075, deduction: 182.16 },
    { limit: 3751.05, rate: 0.15, deduction: 394.16 },
    { limit: 4664.68, rate: 0.225, deduction: 675.49 },
    { limit: Infinity, rate: 0.275, deduction: 908.73 }
];

function calculateINSS(salary) {
    let previousLimit = 0;
    let total = 0;

    for (const bracket of INSS_2026) {
        const taxableAmount = Math.max(
            0,
            Math.min(salary, bracket.limit) - previousLimit
        );

        total += taxableAmount * bracket.rate;
        previousLimit = bracket.limit;

        if (salary <= bracket.limit) {
            break;
        }
    }

    return Math.round(total * 100) / 100;
}

function calculateIRRF(salary, inss, dependents = 0) {
    const dependentDeduction = dependents * 189.59;

    // Compara as deduções legais com o desconto simplificado.
    const legalDeduction = inss + dependentDeduction;
    const simplifiedDeduction = 607.20;

    const deduction = Math.max(
        legalDeduction,
        simplifiedDeduction
    );

    const taxableBase = Math.max(0, salary - deduction);

    const bracket = IRRF_2026.find(
        item => taxableBase <= item.limit
    );

    let tax = taxableBase * bracket.rate - bracket.deduction;

    tax = Math.max(0, tax);

    // Redução adicional do IRRF vigente em 2026.
    let reduction = 0;

    if (salary <= 5000) {
        reduction = Math.min(tax, 312.89);
    } else if (salary <= 7350) {
        reduction = Math.min(
            tax,
            Math.max(0, 978.62 - (0.133145 * salary))
        );
    }

    tax = Math.max(0, tax - reduction);

    return {
        value: Math.round(tax * 100) / 100,
        taxableBase: Math.round(taxableBase * 100) / 100,
        deduction: Math.round(deduction * 100) / 100,
        reduction: Math.round(reduction * 100) / 100
    };
}

function calculateCLT(data) {
    const salary = Number(data.salary) || 0;
    const dependents = Number(data.dependents) || 0;

    const inss = calculateINSS(salary);

    const irrfResult = calculateIRRF(
        salary,
        inss,
        dependents
    );

    const deductions = {
        inss,
        irrf: irrfResult.value,
        transport: Number(data.transport) || 0,
        health: Number(data.health) || 0,
        meal: Number(data.meal) || 0
    };

    const totalDeductions = Object.values(deductions)
        .reduce((total, value) => total + value, 0);

    const netSalary = salary - totalDeductions;

    return {
        regime: 'CLT',
        grossSalary: salary,
        deductions,
        totalDeductions: Math.round(totalDeductions * 100) / 100,
        netSalary: Math.round(netSalary * 100) / 100,
        deductionPercentage: salary > 0
            ? Math.round((totalDeductions / salary) * 10000) / 100
            : 0,
        irrfDetails: irrfResult
    };
}

function calculatePJ(data) {
    const grossSalary = Number(data.salary) || 0;
    const taxRate = Number(data.taxRate) || 0;

    const taxes = grossSalary * (taxRate / 100);

    const deductions = {
        taxes,
        inss: Number(data.inss) || 0,
        transport: Number(data.transport) || 0,
        health: Number(data.health) || 0,
        meal: Number(data.meal) || 0,
        otherExpenses: Number(data.otherExpenses) || 0
    };

    const totalDeductions = Object.values(deductions)
        .reduce((total, value) => total + value, 0);

    const netSalary = grossSalary - totalDeductions;

    return {
        regime: 'PJ',
        grossSalary,
        taxRate,
        deductions,
        totalDeductions: Math.round(totalDeductions * 100) / 100,
        netSalary: Math.round(netSalary * 100) / 100,
        deductionPercentage: grossSalary > 0
            ? Math.round((totalDeductions / grossSalary) * 10000) / 100
            : 0
    };
}

module.exports = {
    calculateINSS,
    calculateIRRF,
    calculateCLT,
    calculatePJ
};
