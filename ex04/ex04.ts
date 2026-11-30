// Exercício 04: Meta de economia
// Conteúdos: while, break, tipo de função e parâmetro padrão.

type Formatador = (valor: number) => string;

interface ResultadoMeta {
  meses: number;
  saldo: number;
  depositado: number;
  atingida: boolean;
}

const LIMITE_MESES = 600; // 50 anos

// ---------- Formatação ----------

const formatarReal: Formatador = (valor: number): string => `R$ ${valor.toFixed(2)}`;

/** 8 -> "8 meses"; 19 -> "1 ano e 7 meses"; 25 -> "2 anos e 1 mês"; 24 -> "2 anos". */
const formatarMeses: (meses: number) => string = (meses: number): string => {
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  const textoAnos = `${anos} ${anos === 1 ? 'ano' : 'anos'}`;
  const textoMeses = `${resto} ${resto === 1 ? 'mês' : 'meses'}`;

  if (anos === 0) return textoMeses;
  if (resto === 0) return textoAnos;
  return `${textoAnos} e ${textoMeses}`;
};

/** Monta uma linha "Rótulo: valor" usando a função de formatação recebida. */
function exibirValor(rotulo: string, valor: number, formatar: Formatador): string {
  return `${rotulo}: ${formatar(valor)}`;
}

// ---------- Regras de negócio ----------

/**
 * Simula mês a mês: primeiro o saldo rende, depois entra o depósito.
 * Todo mês 12, 24, 36... (13º salário) o depósito é dobrado.
 * Para em 600 meses se a meta não for atingida.
 */
function calcularMeses(meta: number, deposito: number, taxa: number = 0.5): ResultadoMeta {
  let saldo = 0;
  let depositado = 0;
  let meses = 0;
  let atingida = true;

  while (saldo < meta) {
    if (meses === LIMITE_MESES) {
      atingida = false;
      break;
    }
    meses++;
    const valorDeposito = meses % 12 === 0 ? deposito * 2 : deposito;
    saldo = saldo * (1 + taxa / 100) + valorDeposito;
    depositado += valorDeposito;
  }

  return { meses, saldo, depositado, atingida };
}

// ---------- Página ----------

const campoMeta = document.getElementById('meta') as HTMLInputElement;
const campoDeposito = document.getElementById('deposito') as HTMLInputElement;
const campoTaxa = document.getElementById('taxa') as HTMLInputElement;
const botao = document.getElementById('calcular') as HTMLButtonElement;
const saida = document.getElementById('resultado') as HTMLElement;

botao.addEventListener('click', (): void => {
  const meta = campoMeta.valueAsNumber;
  const deposito = campoDeposito.valueAsNumber;

  if (!(meta > 0) || !(deposito > 0)) { // também rejeita campos vazios (NaN)
    saida.textContent = 'Informe valores positivos';
    saida.className = 'erro';
    return;
  }

  const r = campoTaxa.value === ''
    ? calcularMeses(meta, deposito) // usa a taxa padrão de 0,5%
    : calcularMeses(meta, deposito, campoTaxa.valueAsNumber);

  const linhasValores = [
    exibirValor('Total depositado', r.depositado, formatarReal),
    exibirValor('Rendimento', r.saldo - r.depositado, formatarReal),
  ];

  if (r.atingida) {
    const tempo = r.meses >= 12 ? ` (${formatarMeses(r.meses)})` : '';
    saida.textContent = [
      `Você atinge a meta em ${r.meses} ${r.meses === 1 ? 'mês' : 'meses'}${tempo}.`,
      exibirValor('Saldo final', r.saldo, formatarReal),
      ...linhasValores,
    ].join('\n');
    saida.className = 'sucesso';
  } else {
    saida.textContent = [
      `Meta inalcançável em ${formatarMeses(LIMITE_MESES)}.`,
      exibirValor(`Saldo após ${LIMITE_MESES} meses`, r.saldo, formatarReal),
      ...linhasValores,
    ].join('\n');
    saida.className = 'erro';
  }
});
