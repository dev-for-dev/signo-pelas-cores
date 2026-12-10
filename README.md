<div align="center">

# ✦ Signo pelas Cores ✦

### Uma experiência interativa entre lógica, astrologia e psicologia

**Pense na sua data, selecione os cartões coloridos e descubra o signo.**

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222222)
![Status](https://img.shields.io/badge/status-projeto%20educativo-8A6BBE?style=for-the-badge)

</div>

---

## ✨ Sobre o projeto

**Signo pelas Cores** é um projeto de extensão universitária que apresenta uma brincadeira interativa baseada em cartões coloridos. A pessoa pensa no dia e no mês do aniversário e seleciona os cartões que contêm cada parte da data. O sistema decodifica as escolhas e revela o signo solar correspondente.

Após o resultado, é exibido **um card descritivo escolhido aleatoriamente**. Os textos são reflexões gerais inspiradas no efeito Forer e não são calculados a partir do signo nem representam uma avaliação psicológica.

> O projeto tem finalidade educativa e recreativa. Astrologia e descrições de personalidade não são apresentadas como resultados científicos.

## 🌙 Como funciona a lógica das tabelas

Cada cartão está associado internamente a um valor. Os números e meses são distribuídos entre os cartões conforme sua representação binária.

1. A pessoa pensa no dia do aniversário.
2. Seleciona os cartões nos quais esse dia aparece.
3. O programa soma os valores internos das cores selecionadas e recupera o dia.
4. O processo se repete para descobrir o mês.
5. Com dia e mês, o programa identifica o intervalo convencional do signo solar.

Por exemplo, o dia **23** aparece nos cartões cujos valores internos somam 23: **16 + 4 + 2 + 1**. Esses valores ficam na lógica do programa; a pessoa seleciona apenas os cartões inteiros.

## 🧠 Efeito Forer

O efeito Forer, também conhecido como validação pessoal, descreve como uma pessoa pode considerar uma descrição ampla e generalizada especialmente adequada a si mesma.

Em um experimento publicado em 1949, o psicólogo **Bertram R. Forer** entregou aos estudantes descrições generalizadas de personalidade que eram iguais para todos, apresentadas como se fossem individuais. O artigo relata que os participantes avaliaram as descrições como bastante precisas.

Neste projeto, o efeito é demonstrado com textos gerais sorteados ao final da brincadeira. A descrição é independente do signo revelado.

**Referência:** Forer, B. R. (1949). *The fallacy of personal validation: a classroom demonstration of gullibility*. *The Journal of Abnormal and Social Psychology, 44*(1), 118–123. [Consultar registro na APA PsycNet](https://psycnet.apa.org/record/1949-03749-001?draft=live#1).

## 🎨 Recursos

- Seleção dos cartões por clique ou teclado.
- Decodificação do dia e do mês a partir das cores escolhidas.
- Validação de datas possíveis, incluindo 29 de fevereiro.
- Revelação do signo solar com base em intervalos convencionais.
- Exibição de um único texto descritivo aleatório por rodada.
- Botão para reiniciar a experiência.
- Interface responsiva com estética esotérica.
- Área informativa sobre o projeto, a lógica das tabelas e o efeito Forer.

## 🛠️ Tecnologias

- **HTML5** para a estrutura da página.
- **CSS3** para layout, responsividade e identidade visual.
- **JavaScript** para cartões, estado da interação, validação e cálculo do resultado.

O projeto não precisa de bibliotecas ou frameworks externos.

## 📁 Estrutura de arquivos

```text
signo-pelas-cores/
├── index.html
├── style.css
├── script.js
└── README.md
```
## 📚 Objetivos educativos

- Demonstrar uma aplicação prática de representação binária.
- Exercitar a organização de HTML, CSS e JavaScript em arquivos separados.
- Criar uma interface interativa acessível e responsiva.
- Apresentar o efeito Forer de forma crítica e educativa.
- Incentivar o uso de fontes bibliográficas ao explicar conceitos psicológicos.

## 👤 Autoria

Desenvolvido por André Santos como projeto de extensão universitária.