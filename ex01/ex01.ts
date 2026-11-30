// Exercício 01: Situação do aluno no semestre
// Conteúdos: if / else if / else, operadores lógicos, ternário e funções.

const FREQUENCIA_MINIMA = 75;
const MEDIA_APROVACAO = 7;
const MEDIA_EXAME = 4;

// ---------- Regras de negócio (não tocam no document) ----------

/** Média aritmética das duas notas. */
function calcularMedia(n1: number, n2: number): number {
  return (n1 + n2) / 2;
}

/**
 * Notas de 0 a 10 e frequência de 0 a 100.
 * Campos vazios chegam como NaN e falham nas comparações, então também são inválidos.
 */
function dadosValidos(n1: number, n2: number, frequencia: number): boolean {
  return n1 >= 0 && n1 <= 10 && n2 >= 0 && n2 <= 10 && frequencia >= 0 && frequencia <= 100;
}

/**
 * Situação do aluno. A frequência é testada primeiro, porque reprova
 * qualquer que seja a média.
 */
function situacao(media: number, frequencia: number): string {
  if (frequencia < FREQUENCIA_MINIMA) {
    return 'Reprovado por falta';
  } else if (media >= MEDIA_APROVACAO) {
    return 'Aprovado';
  } else if (media >= MEDIA_EXAME) {
    const notaExame = 10 - media;
    return `Exame final (precisa tirar ${notaExame.toFixed(1)})`;
  } else {
    return 'Reprovado por nota';
  }
}

// ---------- Página ----------

const campoNome = document.getElementById('nome') as HTMLInputElement;
const campoN1 = document.getElementById('n1') as HTMLInputElement;
const campoN2 = document.getElementById('n2') as HTMLInputElement;
const campoFrequencia = document.getElementById('frequencia') as HTMLInputElement;
const botao = document.getElementById('calcular') as HTMLButtonElement;
const saida = document.getElementById('resultado') as HTMLElement;

botao.addEventListener('click', (): void => {
  const nome = campoNome.value.trim();
  const n1 = campoN1.valueAsNumber;
  const n2 = campoN2.valueAsNumber;
  const frequencia = campoFrequencia.valueAsNumber;

  if (!dadosValidos(n1, n2, frequencia)) {
    saida.textContent = 'Dados inválidos';
    saida.className = 'erro';
    return; // retorno antecipado
  }

  const media = calcularMedia(n1, n2);
  const resultado = situacao(media, frequencia);

  saida.textContent = `${nome}: média ${media.toFixed(1)}. ${resultado}`;
  saida.className = resultado === 'Aprovado' ? 'sucesso' : 'erro';
});
