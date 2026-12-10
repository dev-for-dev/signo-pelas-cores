"use strict";

const ProjetoSigno = (() => {
  const meses = [
    { numero: 1, nome: "Janeiro" },
    { numero: 2, nome: "Fevereiro" },
    { numero: 3, nome: "Março" },
    { numero: 4, nome: "Abril" },
    { numero: 5, nome: "Maio" },
    { numero: 6, nome: "Junho" },
    { numero: 7, nome: "Julho" },
    { numero: 8, nome: "Agosto" },
    { numero: 9, nome: "Setembro" },
    { numero: 10, nome: "Outubro" },
    { numero: 11, nome: "Novembro" },
    { numero: 12, nome: "Dezembro" }
  ];

  const cores = [
    { nome: "Azul", classe: "cor-azul", valorInterno: 1 },
    { nome: "Vermelho", classe: "cor-vermelho", valorInterno: 2 },
    { nome: "Verde", classe: "cor-verde", valorInterno: 4 },
    { nome: "Roxo", classe: "cor-roxo", valorInterno: 8 },
    { nome: "Preto", classe: "cor-preto", valorInterno: 16 }
  ];

  const signos = [
    { nome: "Capricórnio", inicio: 1222, fim: 119 },
    { nome: "Aquário", inicio: 120, fim: 218 },
    { nome: "Peixes", inicio: 219, fim: 320 },
    { nome: "Áries", inicio: 321, fim: 419 },
    { nome: "Touro", inicio: 420, fim: 520 },
    { nome: "Gêmeos", inicio: 521, fim: 620 },
    { nome: "Câncer", inicio: 621, fim: 722 },
    { nome: "Leão", inicio: 723, fim: 822 },
    { nome: "Virgem", inicio: 823, fim: 922 },
    { nome: "Libra", inicio: 923, fim: 1022 },
    { nome: "Escorpião", inicio: 1023, fim: 1121 },
    { nome: "Sagitário", inicio: 1122, fim: 1221 }
  ];

  const descricoes = [
    "Você pode gostar de ser reconhecido pelo que faz e, ao mesmo tempo, ser mais exigente consigo do que seria com outras pessoas.",
    "Talvez você perceba que tem qualidades importantes, embora ainda esteja aprendendo a lidar com algumas inseguranças.",
    "Há momentos em que você transmite firmeza por fora, mesmo que por dentro esteja avaliando se tomou a decisão certa.",
    "Você pode valorizar a liberdade para mudar de ideia e experimentar caminhos diferentes, especialmente quando se sente limitado.",
    "É possível que você prefira formar suas próprias opiniões e só aceitar uma ideia depois de encontrar bons motivos para isso.",
    "Em algumas situações, você se sente à vontade para conversar; em outras, prefere observar antes de se abrir.",
    "Você talvez tenha planos ambiciosos e idealistas, mas também procure construir uma base segura para realizá-los.",
    "Pode haver habilidades suas que ainda não encontraram a oportunidade certa para aparecer plenamente.",
    "Você pode ser sociável em certos ambientes e mais reservado em outros, dependendo da confiança que sente no momento.",
    "Às vezes, a vontade de fazer tudo bem pode vir acompanhada de autocrítica e preocupação com pequenos detalhes.",
    "Você talvez se adapte bem a mudanças quando participa das escolhas, mas se incomode quando sente que perdeu autonomia.",
    "Mesmo quando parece decidido, pode ser natural reconsiderar suas escolhas antes de seguir em frente."
  ];

  const estado = {
    dia: null,
    mes: null,
    diasSelecionados: new Set(),
    mesesSelecionados: new Set()
  };

  const elementos = {
    etapaDia: document.querySelector("#etapa-dia"),
    etapaMes: document.querySelector("#etapa-mes"),
    resultado: document.querySelector("#resultado"),
    cartoesDia: document.querySelector("#cartoes-dia"),
    cartoesMes: document.querySelector("#cartoes-mes"),
    erroDia: document.querySelector("#erro-dia"),
    erroMes: document.querySelector("#erro-mes"),
    nomeSigno: document.querySelector("#nome-signo"),
    dataAniversario: document.querySelector("#data-aniversario"),
    textoDescricao: document.querySelector("#texto-descricao")
  };

  function obterDiasDaCor(valor) {
    return Array.from({ length: 31 }, (_, indice) => indice + 1)
      .filter((dia) => (dia & valor) !== 0);
  }

  function obterMesesDaCor(valor) {
    return meses.filter((mes) => (mes.numero & valor) !== 0);
  }

	function criarCartao(container, cor, itens, selecionados, formatarItem) {
	  const botao = document.createElement("button");
	  botao.type = "button";
	  botao.className = `cartao-cor ${cor.classe}`;
	  botao.setAttribute("aria-pressed", "false");

	  const titulo = document.createElement("strong");
	  titulo.textContent = cor.nome;

	  const lista = document.createElement("span");
	  lista.className = "lista-cartao";

	  itens.forEach((item) => {
		const elemento = document.createElement("span");
		const ehNumero = typeof item === "number";

		elemento.className = ehNumero
		  ? "item-tabela item-numero"
		  : "item-tabela item-mes";

		elemento.textContent = formatarItem(item);
		lista.appendChild(elemento);
	  });

	  botao.append(titulo, lista);

	  botao.addEventListener("click", () => {
		const estaSelecionado = botao.getAttribute("aria-pressed") === "true";

		if (estaSelecionado) {
		  selecionados.delete(cor.valorInterno);
		  botao.setAttribute("aria-pressed", "false");
		} else {
		  selecionados.add(cor.valorInterno);
		  botao.setAttribute("aria-pressed", "true");
		}
	  });

	  container.appendChild(botao);
	}

  function renderizarCartoes() {
    elementos.cartoesDia.replaceChildren();
    elementos.cartoesMes.replaceChildren();

    cores.forEach((cor) => {
      criarCartao(
        elementos.cartoesDia,
        cor,
        obterDiasDaCor(cor.valorInterno),
        estado.diasSelecionados,
        String
      );
    });

    // O cartão preto de mês seria vazio, pois os meses vão de 1 a 12.
    cores
      .filter((cor) => obterMesesDaCor(cor.valorInterno).length > 0)
      .forEach((cor) => {
        criarCartao(
          elementos.cartoesMes,
          cor,
          obterMesesDaCor(cor.valorInterno),
          estado.mesesSelecionados,
          (mes) => mes.nome
        );
      });
  }

  function somarValores(selecionados) {
    return [...selecionados].reduce((total, valor) => total + valor, 0);
  }

  function dataValida(dia, mes) {
    if (!Number.isInteger(dia) || !Number.isInteger(mes)) {
      return false;
    }

    if (mes < 1 || mes > 12 || dia < 1) {
      return false;
    }

    // O ano bissexto de referência permite a data 29 de fevereiro.
    const limite = new Date(2000, mes, 0).getDate();
    return dia <= limite;
  }

  function encontrarSigno(dia, mes) {
    const data = mes * 100 + dia;

    return signos.find((signo) => {
      if (signo.inicio > signo.fim) {
        return data >= signo.inicio || data <= signo.fim;
      }

      return data >= signo.inicio && data <= signo.fim;
    });
  }

  function sortearDescricao() {
    const indice = Math.floor(Math.random() * descricoes.length);
    return descricoes[indice];
  }

  function revelarResultado() {
    const signo = encontrarSigno(estado.dia, estado.mes);

    if (!signo) {
      elementos.erroMes.textContent =
        "Não foi possível calcular o signo. Confira os cartões e tente novamente.";
      return;
    }

    elementos.nomeSigno.textContent = signo.nome;
    elementos.dataAniversario.textContent =
      `Data decodificada: ${String(estado.dia).padStart(2, "0")}/` +
      `${String(estado.mes).padStart(2, "0")}`;

    // Exibe um único card aleatório, sem relacioná-lo ao signo.
    elementos.textoDescricao.textContent = sortearDescricao();

    elementos.etapaDia.hidden = true;
    elementos.etapaMes.hidden = true;
    elementos.resultado.hidden = false;
  }

  function avancarParaMes() {
    elementos.erroDia.textContent = "";
    const dia = somarValores(estado.diasSelecionados);

    if (dia < 1 || dia > 31) {
      elementos.erroDia.textContent =
        "Selecione os cartões correspondentes ao dia pensado.";
      return;
    }

    estado.dia = dia;
    elementos.etapaDia.hidden = true;
    elementos.etapaMes.hidden = false;
    document.querySelector("#titulo-mes").focus?.();
  }

  function voltarParaDia() {
    elementos.erroMes.textContent = "";
    elementos.etapaMes.hidden = true;
    elementos.etapaDia.hidden = false;
  }

  function revelarSigno() {
    elementos.erroMes.textContent = "";
    const mes = somarValores(estado.mesesSelecionados);

    if (mes < 1 || mes > 12) {
      elementos.erroMes.textContent =
        "Selecione os cartões correspondentes ao mês pensado.";
      return;
    }

    estado.mes = mes;

    if (!dataValida(estado.dia, estado.mes)) {
      elementos.erroMes.textContent =
        "Essa combinação não forma uma data válida. Volte e confira suas escolhas.";
      return;
    }

    revelarResultado();
  }

  function reiniciar() {
    estado.dia = null;
    estado.mes = null;
    estado.diasSelecionados.clear();
    estado.mesesSelecionados.clear();

    elementos.erroDia.textContent = "";
    elementos.erroMes.textContent = "";
    elementos.resultado.hidden = true;
    elementos.etapaMes.hidden = true;
    elementos.etapaDia.hidden = false;

    renderizarCartoes();
  }

  function iniciar() {
    renderizarCartoes();

    document
      .querySelector("#avancar-mes")
      .addEventListener("click", avancarParaMes);

    document
      .querySelector("#voltar-dia")
      .addEventListener("click", voltarParaDia);

    document
      .querySelector("#revelar-signo")
      .addEventListener("click", revelarSigno);

    document
      .querySelector("#reiniciar")
      .addEventListener("click", reiniciar);
  }

  return { iniciar };
})();

ProjetoSigno.iniciar();