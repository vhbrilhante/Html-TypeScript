// Exercício 05: Caixa do mercado (integrador)
// Conteúdos: parâmetros rest, sobrecarga de funções e todos os anteriores.
const MAX_ITENS = 20;
const COMPRA_MINIMA_MENOS15 = 100;
const PERCENTUAL_FIDELIDADE = 5;
const formatarReal = (valor) => `R$ ${valor.toFixed(2)}`;
// ---------- Regras de negócio ----------
/** Lê um preço por linha (aceita ponto ou vírgula), até 20 itens. */
function lerPrecos(texto) {
    const linhas = texto.split('\n');
    const precos = [];
    let ignorados = 0;
    for (let i = 0; i < linhas.length; i++) {
        const linha = linhas[i].trim();
        if (linha === '') {
            continue; // linha vazia: ignora sem contar
        }
        const preco = Number(linha.replace(',', '.'));
        if (!Number.isFinite(preco) || preco <= 0) {
            ignorados++;
            continue; // linha inválida: ignora e conta
        }
        precos.push(preco);
        if (precos.length === MAX_ITENS) {
            break; // limite de itens por compra
        }
    }
    return { precos, ignorados };
}
/** Soma os preços recebidos (parâmetro rest), arredondando para centavos. */
function somarItens(...precos) {
    let soma = 0;
    for (const preco of precos) {
        soma += preco;
    }
    return Math.round(soma * 100) / 100;
}
function calcularDesconto(total, regra) {
    if (typeof regra === 'number') {
        return (total * regra) / 100;
    }
    switch (regra.trim().toUpperCase()) {
        case 'BEMVINDO':
            return calcularDesconto(total, 10);
        case 'PROMO20':
            return calcularDesconto(total, 20);
        case 'MENOS15':
            return total >= COMPRA_MINIMA_MENOS15 ? 15 : 0;
        default:
            return 0;
    }
}
/** Monta uma linha de desconto: "Rótulo: - R$ 0.00". */
function linhaDesconto(rotulo, valor, formatar) {
    return `${rotulo}: - ${formatar(valor)}`;
}
// ---------- Página ----------
const campoItens = document.getElementById('itens');
const campoCupom = document.getElementById('cupom');
const campoFidelidade = document.getElementById('fidelidade');
const botao = document.getElementById('fechar');
const saida = document.getElementById('resultado');
botao.addEventListener('click', () => {
    const { precos, ignorados } = lerPrecos(campoItens.value);
    if (precos.length === 0) {
        saida.textContent = 'Nenhum item válido';
        saida.className = 'erro';
        return;
    }
    const subtotal = somarItens(...precos);
    const linhas = [];
    const textoIgnorados = ignorados > 0
        ? ` (${ignorados} ${ignorados === 1 ? 'linha ignorada' : 'linhas ignoradas'})`
        : '';
    linhas.push(`Itens: ${precos.length}${textoIgnorados}`);
    linhas.push(`Subtotal: ${formatarReal(subtotal)}`);
    let total = subtotal;
    const cupom = campoCupom.value.trim().toUpperCase();
    if (cupom !== '') {
        const descontoCupom = calcularDesconto(total, cupom);
        if (descontoCupom > 0) {
            linhas.push(linhaDesconto(`Cupom ${cupom}`, descontoCupom, formatarReal));
            total -= descontoCupom;
        }
        else {
            linhas.push('Cupom inválido ou não aplicável');
        }
    }
    if (campoFidelidade.checked) {
        const descontoFidelidade = calcularDesconto(total, PERCENTUAL_FIDELIDADE);
        linhas.push(linhaDesconto(`Fidelidade (${PERCENTUAL_FIDELIDADE}%)`, descontoFidelidade, formatarReal));
        total -= descontoFidelidade;
    }
    linhas.push(`Total a pagar: ${formatarReal(total)}`);
    saida.textContent = linhas.join('\n');
    saida.className = 'sucesso';
});
export {};
//# sourceMappingURL=ex05.js.map