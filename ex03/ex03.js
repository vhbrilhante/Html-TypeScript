// Exercício 03: Simulador de parcelamento
// Conteúdos: for, break, continue e parâmetro opcional.
const MAX_PARCELAS = 12;
const PARCELAS_SEM_JUROS = 3;
const JUROS_AO_MES = 0.02;
const PARCELA_MINIMA = 50;
// ---------- Regras de negócio ----------
/** Total a pagar: até 3 parcelas sem juros; depois, juros compostos de 2% a.m. */
function calcularTotal(valor, parcelas) {
    if (parcelas <= PARCELAS_SEM_JUROS) {
        return valor;
    }
    return valor * (1 + JUROS_AO_MES) ** parcelas;
}
/** A loja não oferece 7, 8, 9 e 11 parcelas. */
function parcelaOferecida(parcelas) {
    return !((parcelas >= 7 && parcelas <= 9) || parcelas === 11);
}
/** Valor financiado: preço menos a entrada, se ela foi informada. */
function valorFinanciado(preco, entrada) {
    return typeof entrada !== 'undefined' ? preco - entrada : preco;
}
/** Monta as linhas <tr> da tabela com as opções de parcelamento. */
function simularParcelamento(preco, entrada) {
    const financiado = valorFinanciado(preco, entrada);
    let linhas = '';
    for (let parcelas = 1; parcelas <= MAX_PARCELAS; parcelas++) {
        if (!parcelaOferecida(parcelas)) {
            continue; // pula 7, 8, 9 e 11
        }
        const total = calcularTotal(financiado, parcelas);
        const valorParcela = total / parcelas;
        if (valorParcela < PARCELA_MINIMA) {
            break; // daqui em diante as parcelas só diminuem
        }
        const juros = parcelas <= PARCELAS_SEM_JUROS ? 'sem juros' : '2% a.m.';
        linhas +=
            `<tr><td>${parcelas}x</td><td>R$ ${valorParcela.toFixed(2)}</td>` +
                `<td>R$ ${total.toFixed(2)}</td><td>${juros}</td></tr>`;
    }
    return linhas;
}
// ---------- Página ----------
const campoPreco = document.getElementById('preco');
const campoEntrada = document.getElementById('entrada');
const botao = document.getElementById('simular');
const saida = document.getElementById('resultado');
const corpoTabela = document.getElementById('parcelas');
botao.addEventListener('click', () => {
    const preco = campoPreco.valueAsNumber;
    corpoTabela.innerHTML = '';
    if (Number.isNaN(preco) || preco <= 0) {
        saida.textContent = 'Informe um preço válido';
        saida.className = 'erro';
        return;
    }
    let linhas;
    let entrada;
    if (campoEntrada.value === '') {
        linhas = simularParcelamento(preco); // sem o segundo argumento
    }
    else {
        entrada = campoEntrada.valueAsNumber;
        if (entrada < 0) {
            saida.textContent = 'Informe uma entrada válida';
            saida.className = 'erro';
            return;
        }
        if (entrada >= preco) {
            saida.textContent = 'A entrada cobre o valor total. Não há parcelas.';
            saida.className = 'sucesso';
            return;
        }
        linhas = simularParcelamento(preco, entrada);
    }
    const financiado = valorFinanciado(preco, entrada);
    saida.textContent = `Valor financiado: R$ ${financiado.toFixed(2)}`;
    saida.className = '';
    if (linhas === '') {
        saida.textContent += `\nNenhuma opção disponível (parcela mínima de R$ ${PARCELA_MINIMA.toFixed(2)}).`;
        saida.className = 'alerta';
    }
    corpoTabela.innerHTML = linhas;
});
export {};
//# sourceMappingURL=ex03.js.map