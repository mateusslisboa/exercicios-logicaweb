// 1. Cálculo de média aritmética e estrutura condicional
document.getElementById("btn-media").addEventListener("click", function () {
    const n1 = parseFloat(document.getElementById("nota1").value);
    const n2 = parseFloat(document.getElementById("nota2").value);
    const saida = document.getElementById("resultado-media");

    if (isNaN(n1) || isNaN(n2) || n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10) {
        saida.textContent = "Informe duas notas válidas entre 0 e 10.";
        return;
    }

    const media = (n1 + n2) / 2;
    const situacao = media >= 7 ? "Aprovado" : "Em exame";
    saida.textContent = `Média: ${media.toFixed(1)} — Situação: ${situacao}.`;
});

// 2. Estrutura de repetição (for) para gerar tabuada
document.getElementById("btn-tabuada").addEventListener("click", function () {
    const numero = parseInt(document.getElementById("num-tabuada").value, 10);
    const lista = document.getElementById("lista-tabuada");
    lista.innerHTML = "";

    if (isNaN(numero)) {
        lista.innerHTML = "<li>Digite um número inteiro válido.</li>";
        return;
    }

    for (let i = 1; i <= 10; i++) {
        const item = document.createElement("li");
        item.textContent = `${numero} x ${i} = ${numero * i}`;
        lista.appendChild(item);
    }
});

// 3. Verificação matemática de número primo
document.getElementById("btn-primo").addEventListener("click", function () {
    const num = parseInt(document.getElementById("num-primo").value, 10);
    const saida = document.getElementById("resultado-primo");

    if (isNaN(num) || num < 2) {
        saida.textContent = "Digite um número inteiro maior que 1.";
        return;
    }

    let ehPrimo = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            ehPrimo = false;
            break;
        }
    }

    saida.textContent = ehPrimo
        ? `${num} é um número primo.`
        : `${num} não é um número primo.`;
});