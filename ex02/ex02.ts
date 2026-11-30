// Exercício 02: Conta de luz
// Conteúdos: switch (com cases agrupados), parâmetro padrão e tipos literais.

type TipoCliente = 'residencial' | 'rural' | 'comercial' | 'industrial';
type Bandeira = 'verde' | 'amarela' | 'vermelha1' | 'vermelha2';

// ---------- Regras de negócio ----------

/** Tarifa em R$ por kWh conforme o tipo de cliente. */
function tarifaPorKwh(tipo: TipoCliente): number {
  switch (tipo) {
    case 'residencial':
    case 'rural':
      return 0.8;
    case 'comercial':
    case 'industrial':
      return 0.95;
  }
}

/** Valor do adicional da bandeira para o consumo informado. Sem bandeira, usa 'verde'. */
function adicionalBandeira(consumo: number, bandeira: Bandeira = 'verde'): number {
  let adicionalPorKwh: number;
  switch (bandeira) {
    case 'verde':
      adicionalPorKwh = 0;
      break;
    case 'amarela':
      adicionalPorKwh = 0.02;
      break;
    case 'vermelha1':
      adicionalPorKwh = 0.04;
      break;
    case 'vermelha2':
      adicionalPorKwh = 0.08;
      break;
  }
  return consumo * adicionalPorKwh;
}

/** Mensagem exibida ao cliente para cada bandeira. */
function mensagemBandeira(bandeira: Bandeira): string {
  switch (bandeira) {
    case 'verde':
      return 'Condições favoráveis de geração de energia.';
    case 'amarela':
      return 'Condições de geração menos favoráveis.';
    case 'vermelha1':
    case 'vermelha2':
      return 'Condições mais caras de geração. Economize!';
    default:
      return 'Bandeira desconhecida.';
  }
}

// Teste do parâmetro padrão:
console.log('adicionalBandeira(100) =', adicionalBandeira(100));
// Resultado: 0. Como a bandeira não foi informada, o parâmetro assume o valor
// padrão 'verde', cujo adicional é R$ 0,00 por kWh (100 * 0 = 0).

// ---------- Página ----------

const campoConsumo = document.getElementById('consumo') as HTMLInputElement;
const campoTipo = document.getElementById('tipo') as HTMLSelectElement;
const campoBandeira = document.getElementById('bandeira') as HTMLSelectElement;
const botao = document.getElementById('calcular') as HTMLButtonElement;
const saida = document.getElementById('resultado') as HTMLElement;

botao.addEventListener('click', (): void => {
  const consumo = campoConsumo.valueAsNumber;

  if (Number.isNaN(consumo) || consumo <= 0) {
    saida.textContent = 'Informe um consumo válido';
    saida.className = 'erro';
    return;
  }

  const tipo = campoTipo.value as TipoCliente;
  const bandeira = campoBandeira.value as Bandeira;
  const nomeBandeira = campoBandeira.options[campoBandeira.selectedIndex].text.toLowerCase();

  const energia = consumo * tarifaPorKwh(tipo);
  const adicional = adicionalBandeira(consumo, bandeira);
  const total = energia + adicional;

  saida.textContent =
    `Energia: R$ ${energia.toFixed(2)}\n` +
    `Bandeira ${nomeBandeira}: R$ ${adicional.toFixed(2)}\n` +
    `Total: R$ ${total.toFixed(2)}\n` +
    mensagemBandeira(bandeira);
  saida.className = bandeira !== 'verde' ? 'alerta' : '';
});
