function InitCalculators() {
    const btnDisp = document.getElementById('btnCalcDisp');
    const btnBalloon = document.getElementById('btnCalcBalloon');
    const balloonDecoType = document.getElementById('balloonDecoType');

    if (btnDisp) btnDisp.addEventListener('click', calculateDisposables);
    if (btnBalloon) btnBalloon.addEventListener('click', calculateBalloons);
    
    if (balloonDecoType) {
        balloonDecoType.addEventListener('change', updateBalloonInputs);
    }
}

// Atualiza o Label dependendo do que o cliente quer calcular
function updateBalloonInputs() {
    const type = document.getElementById('balloonDecoType').value;
    const label = document.getElementById('balloonSizeLabel');
    const help = document.getElementById('balloonSizeHelp');
    
    if (type === 'convidados') {
        label.innerText = 'Número de Convidados:';
        help.innerText = 'Insira a quantidade estimada de convidados.';
    } else if (type === 'meio_arco_org') {
        label.innerText = 'Tamanho do Arco:';
        help.innerText = 'Digite 1 (Pequeno), 2 (Médio) ou 3 (Grande).';
    } else {
        label.innerText = 'Tamanho em Metros:';
        help.innerText = 'Ex: Para um arco de 3 metros, digite 3.';
    }
}

function calculateDisposables() {
    const guests = parseInt(document.getElementById('guestCount').value);
    const duration = document.getElementById('partyDuration').value;
    const hasFood = document.getElementById('hasFood').value;
    const resultDiv = document.getElementById('disposablesResult');
    
    if (!guests || guests <= 0) {
        alert("Por favor, informe uma quantidade válida de convidados.");
        return;
    }

    // Regras: 10% de sobra. Arredondar para cima pelo tamanho do pacote.
    const guestsWithBuffer = guests * 1.1;

    // Pratos (1 por pessoa + sobra). Plástico = 10 un. Isopor = 20 un.
    const platesTotal = Math.ceil(guestsWithBuffer);
    const pacotesPlastico = Math.ceil(platesTotal / 10);
    const pacotesIsopor = Math.ceil(platesTotal / 20);

    // Copos (Curta=1, Longa=2 + sobra). Pacote = 100 un.
    const cupFactor = duration === 'longa' ? 2 : 1;
    const cupsTotal = Math.ceil((guests * cupFactor) * 1.1);
    const pacotesCopos = Math.ceil(cupsTotal / 100);

    // Talheres (Pacote=50 un). Apenas se houver bolo/comida.
    let pacotesTalheres = 0;
    if (hasFood === 'sim') {
        pacotesTalheres = Math.ceil(Math.ceil(guestsWithBuffer) / 50);
    }

    resultDiv.innerHTML = `
        <h4 style="color: var(--color-text-headings);">Sugestão de Pacotes:</h4>
        <ul>
            <li><strong>Pratos:</strong> ${pacotesPlastico} pct de Plástico (10un) OU ${pacotesIsopor} pct de Isopor (20un)</li>
            <li><strong>Copos:</strong> ${pacotesCopos} pct (100un)</li>
            ${pacotesTalheres > 0 ? `<li><strong>Talheres:</strong> ${pacotesTalheres} pct (50un)</li>` : ''}
        </ul>
        <p class="calc-disclaimer">* Valores incluem ~10% de margem de segurança. Arredondados para pacotes inteiros fechados.</p>
        <a href="https://wa.me/5561900000000?text=Olá, calculei descartáveis para ${guests} pessoas e gostaria de separar meu pedido." 
           class="btn btn-primary w-100" target="_blank" style="margin-top: 1rem;">
           Separar Meu Pedido
        </a>
    `;
    resultDiv.classList.remove('hidden');
}

function calculateBalloons() {
    const type = document.getElementById('balloonDecoType').value;
    const inputValue = parseFloat(document.getElementById('balloonSizeInput').value);
    const resultDiv = document.getElementById('balloonsResult');

    if (!inputValue || inputValue <= 0) {
        alert("Por favor, preencha o campo de tamanho/convidados.");
        return;
    }

    let minTotal = 0;
    let maxTotal = 0;
    let isOrganic = false;

    // Lógica das Tabelas
    switch(type) {
        case 'convidados':
            // Tabela Completa (Simplificada para a lógica algorítmica baseada na tabela)
            let pacotesLiso = 1; let pacotesMetal = 1;
            if (inputValue >= 200) { pacotesLiso = 6; pacotesMetal = 4; }
            else if (inputValue >= 150) { pacotesLiso = 4; pacotesMetal = 3; }
            else if (inputValue >= 100) { pacotesLiso = 3; pacotesMetal = 2; }
            else if (inputValue >= 70) { pacotesLiso = 3; pacotesMetal = 2; }
            else if (inputValue >= 50) { pacotesLiso = 2; pacotesMetal = 1; }
            else if (inputValue >= 30) { pacotesLiso = 2; pacotesMetal = 1; }
            
            return renderBalloonResult(resultDiv, pacotesLiso, pacotesMetal, true);

        case 'arco_trad':
            minTotal = inputValue * 25; maxTotal = inputValue * 35;
            break;
        case 'arco_org':
            minTotal = inputValue * 45; maxTotal = inputValue * 70;
            isOrganic = true;
            break;
        case 'meio_arco_trad':
            if (inputValue <= 1.5) maxTotal = 60;
            else if (inputValue <= 2.0) maxTotal = 70;
            else if (inputValue <= 2.5) maxTotal = 90;
            else maxTotal = 110;
            break;
        case 'meio_arco_org':
            isOrganic = true;
            if (inputValue === 1) maxTotal = 90;       // P
            else if (inputValue === 2) maxTotal = 120; // M
            else maxTotal = 160;                       // G
            break;
    }

    // Calcula quantidade de pacotes considerando margem de 10% sobre o máximo
    const totalEstimado = Math.ceil(maxTotal * 1.1);
    let pacotesLiso = 0, pacotesMetal = 0;

    if (isOrganic) {
        // 70% Lisos (Pct 50), 30% Metalizados (Pct 25)
        pacotesLiso = Math.ceil((totalEstimado * 0.70) / 50);
        pacotesMetal = Math.ceil((totalEstimado * 0.30) / 25);
    } else {
        // 100% Lisos (Pct 50)
        pacotesLiso = Math.ceil(totalEstimado / 50);
    }

    renderBalloonResult(resultDiv, pacotesLiso, pacotesMetal, false);
}

function renderBalloonResult(div, liso, metal, isGuestBase) {
    let html = `<h4 style="color: var(--color-text-headings);">Sugestão de Pacotes:</h4><ul>`;
    html += `<li><strong>Balões Lisos:</strong> ${liso} pacote(s) c/ 50un</li>`;
    if (metal > 0) {
        html += `<li><strong>Balões Metalizados:</strong> ${metal} pacote(s) c/ 25un</li>`;
    }
    html += `</ul><p class="calc-disclaimer">* Quantidades estimadas, arredondadas para pacotes inteiros, contemplando quebras e sobras.</p>
    <a href="https://wa.me/5561900000000?text=Olá, fiz o cálculo de balões no site e quero comprar os pacotes indicados." 
       class="btn btn-primary w-100" target="_blank" style="margin-top: 1rem;">
       Falar com Consultor
    </a>`;
    
    div.innerHTML = html;
    div.classList.remove('hidden');
}