export type ErrosComida = {
  titulo?: string;
  quantidade?: string;
  preco?: string;
};

export const validarComida = (
  titulo: string,
  quantidade: string,
  preco: string,
) => {
  const erros: ErrosComida = {};

  if (!titulo.trim()) {
    erros.titulo = "Escreve um título";
  } else if (titulo.trim().length < 2) {
    erros.titulo = "O título tem de ter pelo menos 2 letras";
  }

  if (!quantidade.trim()) {
    erros.quantidade = "Escreve uma quantidade";
  } else if (!/^\d+$/.test(quantidade.trim()) || Number(quantidade) <= 0) {
    erros.quantidade = "A quantidade tem de ser um número inteiro maior que 0";
  }

  if (!preco.trim()) {
    erros.preco = "Escreve um preço";
  } else if (!/^\d+([.,]\d{1,2})?$/.test(preco.trim()) || Number(preco.replace(",", ".")) <= 0) {
    erros.preco = "O preço tem de ser um número maior que 0 (ex: 1,29)";
  }

  return erros;
};

export const temErros = (erros: ErrosComida) => Object.keys(erros).length > 0;
