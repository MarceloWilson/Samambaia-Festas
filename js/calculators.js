function InitCalculators() {
    const btnDisp = document.getElementById('btnCalcDisp');
    const btnBalloon = document.getElementById('btnCalcBalloon');

    if (btnDisp) {
        btnDisp.addEventListener('click', calculateDisposables);
    }

    if (btnBalloon) {
        btnBalloon.addEventListener('click', calculateBalloons);
    }
}

function calculateDisposables() {
    const guestsInput = document.getElementById('guestCount').value;
    const resultDiv = document.getElementById('disposablesResult');
    
    if (!guestsInput || guestsInput <= 0) {
        alert("Por favor, informe a quantidade de convidados.");
        return;
    }

    const guests = parseInt(guestsInput);
    
    // Cálculo Padrão + Margem de 10%
    const cups = Math.ceil((guests * 4) * 1.1); 
    const plates = Math.ceil((guests * 2) * 1.1);
    const napkins = Math.ceil((guests * 5) * 1.1);
    const cutlery = Math.ceil((guests * 2) * 1.1);

    resultDiv.innerHTML = `
        <h4 style="margin-bottom: 0.5rem; color: var(--color-text-dark);">Você precisará de:</h4>
        <ul style="margin-bottom: 1.5rem; font-size: 0.95rem;">
            <li><strong>Copos:</strong> ~${cups} un</li>
            <li><strong>Pratos:</strong> ~${plates} un</li>
            <li><strong>Guardanapos:</strong> ~${napkins} un</li>
            <li><strong>Talheres:</strong> ~${cutlery} jogos</li>
        </ul>
        <a href="https://wa.me/5561900000000?text=Olá, calculei descartáveis para ${guests} pessoas e gostaria de um orçamento." 
           class="btn btn-primary w-100" target="_blank" style="padding: 0.8rem; font-size: 0.9rem;">
           Orçar no WhatsApp
        </a>
    `;
    resultDiv.classList.remove('hidden');
}

function calculateBalloons() {
    const spaceInput = document.getElementById('balloonSpace').value;
    const type = document.getElementById('partyType').value;
    const resultDiv = document.getElementById('balloonsResult');

    if (!spaceInput || spaceInput <= 0) {
        alert("Por favor, informe o espaço ou a quantidade de convidados.");
        return;
    }

    const space = parseInt(spaceInput);
    let estimate = type === 'simples' ? space * 3 : space * 8;

    resultDiv.innerHTML = `
        <h4 style="margin-bottom: 0.5rem; color: var(--color-text-dark);">Estimativa:</h4>
        <p style="margin-bottom: 1.5rem; font-size: 0.95rem;">
            Aproximadamente <strong>${estimate} balões</strong> para um efeito visual adequado.
        </p>
        <a href="https://wa.me/5561900000000?text=Olá, gostaria de orçar uma decoração estilo ${type} para aproximadamente ${space} pessoas." 
           class="btn btn-primary w-100" target="_blank" style="padding: 0.8rem; font-size: 0.9rem;">
           Falar com Especialista
        </a>
    `;
    resultDiv.classList.remove('hidden');
}