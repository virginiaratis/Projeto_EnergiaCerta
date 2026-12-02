# ☀️ A Fábrica de Raios de Sol

> Projeto **Energia Certa**: consumo consciente e eficiência energética explicados de um jeito lúdico e interativo para crianças.

![Status](https://img.shields.io/badge/status-conclu%C3%ADdo-06D6A0)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

🔗 **Demonstração:**  https://virginiaratis.github.io/Projeto_EnergiaCerta/

<img width="1816" height="1018" alt="image" src="https://github.com/user-attachments/assets/0b2ac658-f0d5-48a4-bec9-13a3506b0247" />

## 📖 Sobre o projeto

A **Fábrica de Raios de Sol** é um site interativo que funciona como o interior mágico de um sistema de energia solar. Por tubos transparentes viajam bolinhas brilhantes de luz, e uma mascote chamada **Faísca** guia os "inspetores de energia" e reage ao que acontece na tela.

O conteúdo foi baseado na apresentação **Projeto Energia Certa**, que trata de:

- Modo standby (o consumo invisível)
- Medidores inteligentes (*smart meters*)
- Automações que economizam energia
- Consumo consciente e microgeração fotovoltaica
- Gestão inteligente de energia solar

O site foi pensado para ser **projetado na lousa ou tela de uma sala de aula**, com elementos grandes, textos curtos e linguagem simples para crianças de cerca de 9 anos (4º ano).

## ✨ Funcionalidades

O site é dividido em **4 etapas**, navegáveis por abas grandes no topo:

| Etapa | O que acontece |
|---|---|
| **1. Boas-vindas** | A Faísca recebe os "novos inspetores de energia" e o botão *Entrar na Fábrica* abre a próxima etapa. |
| **2. Da luz à casa** | Animação do caminho **Sol → Placa solar → Inversor + bateria → Casa**, com bolinhas de luz nos tubos. Botões alternam entre **dia ensolarado**, **dia nublado** e **noite**, mudando a produção de luz. |
| **3. Painel da casa** | Simulador em que se liga e desliga **ar-condicionado, chuveiro, TV, videogame, geladeira e luz**. Há escolha entre **dia** (Sol) e **noite** (bateria) e a opção **sala vazia**. A barra de energia sobe e desce, e as faíscas ficam felizes, preocupadas ou cansadas, com dicas do que desligar. |
| **4. Desafio dos Inspetores** | Quiz de 6 perguntas fáceis com ícones, confete, estrelas, leitura em voz alta e **Medalha de Inspetor Solar** (ouro, prata ou bronze) com o nome da criança. |

## 🛠️ Tecnologias

- **HTML5**, **CSS3** e **JavaScript** puro (*vanilla*), sem frameworks nem bibliotecas
- **SVG inline** e **animações em CSS** para mascotes, tubos de luz, engrenagens e ícones dos aparelhos, sem imagens externas
- **Google Fonts** (Fredoka) para a tipografia arredondada
- **Web Speech API** para o botão 🔊 *Ouvir* do quiz

## 📁 Estrutura do projeto

```text
fabrica-de-raios-de-sol/
├── index.html   # estrutura das 4 etapas e os SVGs
├── style.css    # tema, cores, layout responsivo e animações
├── app.js       # navegação, mascote, fluxo da luz, painel e quiz
└── README.md
```

## ▶️ Como executar

Não precisa instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/[seu-usuario]/[nome-do-repositorio].git
   ```
2. Abra a pasta no **VS Code** e execute o `index.html` com a extensão **Live Server** (botão *Go Live*), ou dê dois cliques no arquivo para abrir no navegador.

> 💡 É preciso ter internet apenas para carregar a fonte Fredoka. Sem conexão, o site funciona com uma fonte padrão do sistema.

Para apresentar em sala, use o navegador em **tela cheia** (`F11`).

## 🎨 Identidade visual

Inspirada no estilo lúdico e colorido de *Divertida Mente* e *Detona Ralph*.

| Cor | Código | Uso |
|---|---|---|
| Amarelo-sol | `#FFD166` | Sol, bolinhas de luz, destaques |
| Laranja-energia | `#F77F00` | Botões e detalhes |
| Verde-sustentável | `#06D6A0` | Bateria cheia, acertos |
| Azul-elétrico | `#118AB2` | Placas solares, tubos |
| Vermelho-coral | `#EF476F` | Alertas, bateria baixa |

## ⚙️ Como personalizar

No `app.js`:

- **Aparelhos e gasto de energia:** lista `AP` (nome e valor de cada aparelho).
- **Dificuldade do painel:** variável `cap` na função `upd` (energia disponível de dia e de noite).
- **Perguntas do quiz:** lista `Q`. A **primeira resposta** de cada pergunta é a correta, e a ordem é embaralhada na tela.

## ⚠️ Observações

- Os valores de consumo dos aparelhos e da bateria no simulador são **ilustrativos**, feitos para ensinar a ideia de economia, e não medições reais.
- O conteúdo educativo segue o material do **Projeto Energia Certa**.

## 📚 Fontes de pesquisa

Fontes citadas na apresentação do projeto:

- TS Shara. *Modo Stand By: Saiba sobre Consumo Invisível* (22/09/2025)
- ENEL. *Medidores inteligentes* (enel.com/pt/learning-hub)
- M2Works. *Automações que economizam energia* (31/08/2026)
- ABSOLAR, ANEEL, Descarbonize Soluções, Neoenergia e Portal Solar
- Canal Solar e EPE, *Balanço Energético Nacional 2026*

## 👩‍💻 Autoria

Projeto acadêmico de **Sistemas de Informação**: [Atividades Práticas Interdisciplinares de Extensão I] · [Centro Universitário Maurício de Nassau de Olinda (UNINASSAU)] · [2 semestre/2026]

Desenvolvido por [Virginia Ratis]
