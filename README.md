# ✈️ Exchange Program Game

Jogo educativo de inglês para turmas do 6º ao 9º ano. O aluno faz um **intercâmbio**: anda pelo aeroporto, explora a cidade, conversa com as pessoas em inglês e guarda as palavras novas na **mochila**. No final, revisa o vocabulário em um quiz.

Feito só com HTML, CSS e JavaScript, em um único arquivo. Não precisa instalar nada.

## ▶️ Como jogar

Abra o link do jogo no navegador (computador ou celular):

`https://fab1471.github.io/exchange-program-game/`

| Ação | Computador | Celular |
|---|---|---|
| Andar | A / D ou setas | botões ◀ ▶ |
| Pular | Espaço, W ou seta para cima | ⬆ |
| Correr | Shift | ⚡ |
| Agachar | S, C ou seta para baixo | ⬇ |
| Falar com a pessoa | E | 💬 |
| Mochila | I | 🎒 |
| Menu | Esc | ☰ |
| Cancelar | Q | — |

**Objetivo:** pegue as palavras que flutuam pelo caminho, pule as malas, agache sob as placas baixas e converse com a pessoa no fim da fase. Acertando a missão, você segue para o próximo lugar.

## 🌍 Destinos

- 🇬🇧 **Londres:** aeroporto (parte 1) e cidade com metrô, Big Ben, London Eye, Palácio de Buckingham e Tower Bridge (parte 2)
- 🇦🇺 **Austrália:** chegada, trem e café na praia
- 🇺🇸 **Nova York:** táxi, hotel e metrô
- 🇨🇦 **Canadá:** imigração, CN Tower, café e Cataratas do Niágara
- 🇵🇭 **Filipinas:** chegada, jeepney, mercado e praia de Palawan

## 🛠️ Como criar novos destinos

No começo do arquivo `index.html`, a lista `DEST` guarda todos os destinos. Cada fase tem:

- `l`: nome do lugar
- `sign`: texto da placa
- `npc`: emoji da pessoa com quem o aluno conversa
- `w`: 4 palavras, no formato `["inglês","português"]`
- `q`: pergunta da missão
- `o`: opções de resposta (**a primeira é sempre a correta**, o jogo embaralha)
- `out:1` e `bg:"🗼"` (opcionais): deixam a fase ao ar livre, com um desenho grande ao fundo

Copie uma fase existente, troque os textos e salve.

## 🚀 Como publicar no GitHub Pages

1. Envie `index.html` e `README.md` para o repositório.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
4. Clique em **Save** e aguarde cerca de 1 minuto. O link do jogo aparece no topo da página.

## 📚 Uso em sala

- Projete o jogo e jogue em grupos, alternando a vez de cada equipe.
- Peça que os alunos registrem no caderno as palavras da mochila.
- Use a revisão final como avaliação rápida de vocabulário.
