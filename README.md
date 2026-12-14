# ✈️ Exchange Program Game

Jogo educativo de inglês para turmas do 6º ao 9º ano. O aluno faz um **intercâmbio**: anda pelo aeroporto e pela cidade, conversa em inglês, ouve a pronúncia das palavras, guarda o vocabulário na **mochila**, ganha **carimbos** no passaporte e revisa no final.

Link do jogo: `https://fab1471.github.io/exchange-program-game/`

## ▶️ Como jogar

| Ação | Computador | Celular |
|---|---|---|
| Andar | A / D ou setas | ◀ ▶ |
| Pular | Espaço, W ou seta para cima | ⬆ |
| Correr | Shift | ⚡ |
| Agachar | S, C ou seta para baixo | ⬇ |
| Falar com a pessoa | E | 💬 |
| Mochila | I | 🎒 |
| Som ligado/desligado | M | 🔊 |
| Menu / Cancelar | Esc / Q | ☰ |

Pegue as palavras (o jogo fala cada uma), pule as caixas, agache sob as placas baixas e converse com a pessoa no fim da fase. Depois de chegar ao país, o aluno **escolhe a ordem** dos lugares.

## 🌍 Destinos

Londres (aeroporto + cidade), Austrália, Nova York, Canadá, Filipinas, Irlanda e Nova Zelândia. Cada lugar tem cenário, obstáculos e música próprios, e os pontos turísticos têm um cartão com texto em inglês e português.

## 📁 Arquivos

- `index.html`: o jogo
- `dados.js`: destinos, palavras, perguntas e cartões (edite aqui)
- `img/`: fotos opcionais dos pontos turísticos

### Fotos dos pontos turísticos

Salve a foto em `img/` com o nome do lugar em minúsculas, sem espaços ou símbolos, em `.jpg`. Exemplos: `img/bigben.jpg`, `img/towerbridge.jpg`, `img/londonunderground.jpg`, `img/cntower.jpg`. Se não houver foto, o jogo mostra uma ilustração em emoji. Prefira imagens do Wikimedia Commons com licença livre e guarde o crédito.

## 🛠️ Como criar ou editar fases

Em `dados.js`, cada fase tem `l` (lugar), `sign` (placa), `npc`, `w` (4 palavras `["inglês","português"]`), `q` (pergunta), `o` (opções, **a primeira é a correta**). Opcionais: `out:1` e `bg:"🗼"` (ao ar livre, com desenho de fundo), `th` (cenário e música: air, tube, city, river, park, beach, market, cafe, hotel), `free:1` (aluno escolhe a ordem) e `cd` (cartão do ponto turístico).

## 🎯 Conexão com a BNCC (Língua Inglesa)

Vocabulário em contexto (EF06LI16 e EF06LI17), interação em situações de intercâmbio (EF06LI01), alcance da língua inglesa no mundo (EF06LI24 e EF07LI21) e repertório cultural (EF08LI18). Os 8º e 9º anos podem ganhar missões com futuro, comparativos e verbos modais.

## 🚀 Publicar no GitHub Pages

Envie todos os arquivos (e a pasta `img/`, se usar) ao repositório. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
