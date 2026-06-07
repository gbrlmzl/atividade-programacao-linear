# 🍕 PizzaRIA 😄

> **Otimização de lucro para pizzarias via Programação Linear Inteira**

Aplicação web desenvolvida como projeto prático para a disciplina de **Sistemas de Apoio à Gestão** na **Universidade Federal da Paraíba (UFPB)**. O sistema resolve um problema real de tomada de decisão em produção: *dado o estoque disponível de ingredientes, qual a combinação de pizzas que maximiza o lucro?*

---

## 📚 Contexto Acadêmico

O projeto foi proposto como estudo de caso aplicado de **Pesquisa Operacional** dentro da disciplina de Sistemas de Apoio à Gestão. O objetivo foi modelar um problema de otimização com restrições do mundo real utilizando **Programação Linear Inteira**, implementando o solver manualmente em JavaScript puro, sem uso de bibliotecas externas de otimização.

---

## 🎯 Funcionalidades

- **Entrada de estoque**: O usuário informa a quantidade disponível (em kg) de cada ingrediente — Massa, Queijo, Molho e Calabresa.
- **Otimização automática**: Ao clicar em "Calcular Lucro Máximo", o sistema resolve o modelo de programação linear e retorna a solução ótima.
- **Resultado detalhado**: Exibe quantas pizzas de Mussarela e de Calabresa devem ser produzidas, junto com o lucro total em reais.
- **Mensagem de inviabilidade**: Caso o estoque seja insuficiente para produzir qualquer pizza, uma mensagem amigável é exibida.
- **Painel explicativo**: Um accordion interativo ("Como calculamos?") apresenta o modelo matemático completo — função objetivo, restrições e justificativa da integralidade.
- **Validação de entrada**: Campos vazios ou negativos geram mensagem de erro antes de acionar o solver.
- **Interface responsiva**: Layout adaptado de 320 px até 1440 px de largura.

---

## 🧮 A Lógica — Programação Linear Inteira

### Variáveis de Decisão

| Variável | Significado |
|----------|-------------|
| `x` | Quantidade de pizzas de **Mussarela** a produzir |
| `y` | Quantidade de pizzas de **Calabresa** a produzir |

### Função Objetivo (Maximizar)

```
Lucro = 20x + 25y
```

Preço de venda: Mussarela = R$ 20 · Calabresa = R$ 25.

### Restrições de Estoque

```
0.5x + 0.5y  ≤ M    (Massa, em kg)
0.3x + 0.2y  ≤ Q    (Queijo, em kg)
0.2x + 0.2y  ≤ Mo   (Molho, em kg)
       0.15y ≤ C    (Calabresa, em kg)
x ≥ 0,  y ≥ 0
```

### Por que a solução precisa ser inteira?

A programação linear clássica (contínua) pode retornar soluções fracionárias, como "produzir 7,3 pizzas de calabresa". No contexto real de uma pizzaria, **não é possível produzir ou vender meia pizza** — a produção é discreta por natureza. Por isso, é necessário aplicar a **Programação Linear Inteira (PLI)**, que restringe as variáveis de decisão ao conjunto dos números inteiros não-negativos (ℤ⁺).

### Algoritmo de Solução

O solver implementado em JavaScript puro (`src/logic/solver.js`) utiliza uma **varredura de pontos inteiros candidatos**:

1. Calcula o limite superior de `x` a partir da restrição de massa: `x_max = floor(M / 0.5)`.
2. Para cada valor inteiro de `x` de `0` até `x_max`, calcula o maior `y` inteiro que satisfaz **todas** as quatro restrições simultaneamente.
3. Avalia o lucro `20x + 25y` para cada par `(x, y)` viável.
4. Retorna o par com maior lucro.

Esta abordagem é equivalente ao método de Branch & Bound simplificado e é eficiente dado o espaço de busca pequeno do problema.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Papel |
|---|---|---|
| [React](https://react.dev/) | 18.3 | UI declarativa por componentes |
| [Vite](https://vitejs.dev/) | 6.x | Bundler e servidor de desenvolvimento |
| CSS Puro | — | Estilização sem dependências externas |
| [Google Fonts](https://fonts.google.com/) | — | Playfair Display + Nunito |
| JavaScript (ES Modules) | — | Lógica do solver de PLI |

> **Sem backend, banco de dados ou bibliotecas de otimização.** O solver é implementado inteiramente em JS puro.

---

## 📁 Estrutura do Projeto

```
pizzaria/
├── index.html              ← Entrypoint HTML com SEO e Google Fonts
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            ← Montagem do React
    ├── App.jsx             ← Estado global, validação e orquestração
    ├── components/
    │   ├── Header.jsx      ← Logo e tagline
    │   ├── StockForm.jsx   ← Formulário de ingredientes
    │   ├── ResultCard.jsx  ← Exibição do resultado ótimo
    │   └── InfoBox.jsx     ← Accordion com modelo matemático
    ├── logic/
    │   └── solver.js       ← Algoritmo de PLI (varredura inteira)
    └── styles/
        └── global.css      ← Tokens de design, reset e componentes
```

---

## 🚀 Como Executar Localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/pizzaria.git
cd pizzaria

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173) no navegador.

---