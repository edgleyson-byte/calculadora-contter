// ================================
// CALCULADORA CONTTER
// ================================

const FIO_B = 0.21;

// Campos
const compensacao = document.getElementById("compensacao");
const ip = document.getElementById("ip");

// Resultado
const fioB = document.getElementById("fioB");
const valorIP = document.getElementById("valorIP");
const total = document.getElementById("total");

// Botões
const copiar = document.getElementById("copiar");
const limpar = document.getElementById("limpar");

// ================================

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ================================

function calcular() {

    const kw = parseFloat(compensacao.value.replace(",", ".")) || 0;
    const percentual = parseFloat(ip.value.replace(",", ".")) || 0;

    // Fio B
    const valorFio = kw * FIO_B;

    // Iluminação Pública
    const iluminacao = kw * (percentual / 100);

    // Total
    const valorTotal = valorFio + iluminacao;

    fioB.textContent = formatarMoeda(valorFio);
    valorIP.textContent = formatarMoeda(iluminacao);
    total.textContent = formatarMoeda(valorTotal);

}

// ================================

compensacao.addEventListener("input", calcular);
ip.addEventListener("input", calcular);

// ================================

limpar.addEventListener("click", () => {

    compensacao.value = "";
    ip.value = "";

    calcular();

});

// ================================

copiar.addEventListener("click", async () => {

    const texto = `📋 Simulação das Taxas da Fatura

⚡ Compensação: ${compensacao.value || 0} kWh

💰 Fio B: ${fioB.textContent}

💡 Iluminação Pública: ${valorIP.textContent}

✅ Total da Fatura: ${total.textContent}

Calculado pela Contter`;

    try {

        await navigator.clipboard.writeText(texto);

        copiar.textContent = "✔ Copiado!";

        setTimeout(() => {
            copiar.textContent = "Copiar Resultado";
        }, 1800);

    } catch (erro) {

        alert("Não foi possível copiar o resultado.");

    }

});

// ================================

// Calcula ao abrir a página
calcular();