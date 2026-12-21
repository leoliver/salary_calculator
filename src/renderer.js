const elements = {
    salary: document.getElementById('salary'),
    dependents: document.getElementById('dependents'),
    taxRate: document.getElementById('tax-rate'),
    pjInss: document.getElementById('pj-inss'),
    otherExpenses: document.getElementById('other-expenses'),

    transport: document.getElementById('transport'),
    health: document.getElementById('health'),
    meal: document.getElementById('meal'),

    cltFields: document.getElementById('clt-fields'),
    pjFields: document.getElementById('pj-fields'),
    salaryLabel: document.getElementById('salary-label'),

    calculateButton: document.getElementById('calculate-button'),

    netSalary: document.getElementById('net-salary'),
    grossSalary: document.getElementById('gross-salary'),
    totalDeductions: document.getElementById('total-deductions'),
    deductionPercentage: document.getElementById('deduction-percentage'),
    deductionList: document.getElementById('deduction-list')
};

let currentRegime = 'CLT';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

function formatCurrency(value) {
    return currencyFormatter.format(value);
}

function getValue(element) {
    return Number(element.value) || 0;
}


// Alterna entre CLT e PJ.
function changeRegime(regime) {
    currentRegime = regime;

    elements.cltFields.classList.toggle(
        'hidden',
        regime !== 'CLT'
    );

    elements.pjFields.classList.toggle(
        'hidden',
        regime !== 'PJ'
    );

    elements.salaryLabel.textContent =
        regime === 'CLT'
            ? 'Salário bruto mensal'
            : 'Faturamento bruto mensal';

    document.querySelectorAll('.regime-option').forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.regime === regime
        );
    });

    clearResults();
}


// Limpa os resultados anteriores.
function clearResults() {
    elements.netSalary.textContent = formatCurrency(0);
    elements.grossSalary.textContent = formatCurrency(0);
    elements.totalDeductions.textContent = formatCurrency(0);
    elements.deductionPercentage.textContent = '0%';

    elements.deductionList.innerHTML = `
        <div class="empty-result">
            Realize uma simulação para visualizar os descontos.
        </div>
    `;
}


// Captura os dados do formulário.
function collectData() {
    const data = {
        regime: currentRegime,
        salary: getValue(elements.salary),

        transport: getValue(elements.transport),
        health: getValue(elements.health),
        meal: getValue(elements.meal)
    };

    if (currentRegime === 'CLT') {
        data.dependents = getValue(elements.dependents);
    } else {
        data.taxRate = getValue(elements.taxRate);
        data.inss = getValue(elements.pjInss);
        data.otherExpenses = getValue(elements.otherExpenses);
    }

    return data;
}


// Atualiza os resultados na tela.
function renderResults(result) {
    elements.netSalary.textContent =
        formatCurrency(result.netSalary);

    elements.grossSalary.textContent =
        formatCurrency(result.grossSalary);

    elements.totalDeductions.textContent =
        formatCurrency(result.totalDeductions);

    elements.deductionPercentage.textContent =
        `${result.deductionPercentage.toFixed(2)}%`;

    const labels = {
        inss: 'INSS',
        irrf: 'Imposto de Renda (IRRF)',
        taxes: 'Impostos PJ',
        transport: 'Transporte',
        health: 'Plano de saúde',
        meal: 'Alimentação',
        otherExpenses: 'Outras despesas'
    };

    elements.deductionList.innerHTML = '';

    Object.entries(result.deductions).forEach(([key, value]) => {
        const item = document.createElement('div');
        item.className = 'deduction-item';

        const label = document.createElement('span');
        label.textContent = labels[key] || key;

        const amount = document.createElement('strong');
        amount.textContent = formatCurrency(value);

        item.append(label, amount);
        elements.deductionList.appendChild(item);
    });
}


// Executa o cálculo.
async function calculateSalary() {
    try {
        const data = collectData();

        if (!Number.isFinite(data.salary) || data.salary <= 0) {
            alert('Informe um salário bruto válido.');
            return;
        }

        const numericFields = Object.entries(data)
            .filter(([key]) => key !== 'regime');

        for (const [key, value] of numericFields) {
            if (!Number.isFinite(value) || value < 0) {
                alert(`O campo "${key}" possui um valor inválido.`);
                return;
            }
        }

        if (
            currentRegime === 'CLT' &&
            !Number.isInteger(data.dependents)
        ) {
            alert('Informe uma quantidade inteira de dependentes.');
            return;
        }

        if (
            currentRegime === 'PJ' &&
            data.taxRate > 100
        ) {
            alert('A alíquota de impostos não pode ultrapassar 100%.');
            return;
        }

        elements.calculateButton.disabled = true;
        elements.calculateButton.textContent = 'Calculando...';

        const result = await window.salaryAPI.calculate(data);

        renderResults(result);

    } catch (error) {
        console.error('Erro ao calcular salário:', error);
        alert(error.message || 'Não foi possível realizar o cálculo.');

    } finally {
        elements.calculateButton.disabled = false;
        elements.calculateButton.textContent = 'Calcular salário líquido';
    }
}


// Eventos dos botões de regime.
document.querySelectorAll('.regime-option').forEach(button => {
    button.addEventListener('click', () => {
        changeRegime(button.dataset.regime);
    });
});

// Evento de cálculo.
elements.calculateButton.addEventListener('click', calculateSalary);

// Estado inicial.
clearResults();
