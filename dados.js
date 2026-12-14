/* ===== DESTINOS: edite este arquivo para criar ou trocar lugares, palavras e perguntas =====
 n: nome | sky: cor do céu | fases: lugares
 fase: l=lugar, sign=placa, npc=personagem, w=[[inglês,português]...] (4 palavras),
 q=pergunta, o=opções (a primeira é a correta, o jogo embaralha) */
const DEST=[
{n:"Londres 🇬🇧",sky:"#b5d3f0",fases:[
{l:"Check-in",sign:"CHECK-IN  FLIGHT BA249",npc:"🧑‍✈️",w:[["suitcase","mala"],["ticket","passagem"],["luggage","bagagem"],["passport","passaporte"]],q:"Atendente: “Good morning! May I see your passport and ticket, please?” O que ela quer ver?",o:["Passaporte e passagem","Mala e casaco","Celular e carteira"]},
{l:"Painel de embarque",sign:"DEPARTURES  LONDON  BA249  GATE 12  ON TIME",npc:"🧑‍💼",w:[["departure","partida"],["flight","voo"],["delayed","atrasado"],["boarding","embarque"]],q:"Passageiro: “Excuse me, which gate is the flight to London?” Olhando o painel, responda:",o:["It’s Gate 12.","It’s Gate 21.","It’s Gate 2."]},
{l:"Portão",sign:"GATE 12  BOARDING NOW",npc:"💁",w:[["gate","portão"],["seat","assento"],["boarding pass","cartão de embarque"],["window","janela"]],q:"Atendente: “Boarding pass, please. Your seat is 14A, by the window.” Onde você vai sentar?",o:["Perto da janela","No corredor","Na saída de emergência"]},
{l:"Chegada e alfândega",sign:"WELCOME TO LONDON  CUSTOMS",npc:"👮",w:[["arrival","chegada"],["customs","alfândega"],["visit","visita"],["exchange","intercâmbio"]],q:"Oficial: “What is the purpose of your visit?” Qual é a melhor resposta?",o:["I’m here for an exchange program.","I’m hungry.","I like blue."]},
{l:"Metrô de Londres",sign:"LONDON UNDERGROUND  MIND THE GAP",npc:"🧑‍🔧",out:1,bg:"🚇",w:[["tube","metrô"],["line","linha"],["Oyster card","cartão de transporte"],["mind the gap","cuidado com o vão"]],q:"Funcionário: “Mind the gap!” O que isso significa?",o:["Cuidado com o vão entre o trem e a plataforma","Pegue o trem azul","Compre um bilhete"]},
{l:"Big Ben",sign:"WESTMINSTER  BIG BEN",npc:"🧑‍🎨",out:1,bg:"🕰️",w:[["clock","relógio"],["tower","torre"],["bridge","ponte"],["river","rio"]],q:"Turista: “How do I get to Big Ben?” — “Go straight and turn left at the river.” O que fazer?",o:["Seguir reto e virar à esquerda no rio","Virar à direita no metrô","Voltar ao aeroporto"]},
{l:"London Eye",sign:"LONDON EYE  RIVER THAMES",npc:"🧑‍💼",out:1,bg:"🎡",w:[["wheel","roda"],["view","vista"],["ticket office","bilheteria"],["queue","fila"]],q:"“How much is a ticket?” — “It’s thirty pounds.” Quanto custa?",o:["30 libras","13 libras","3 libras"]},
{l:"Palácio de Buckingham",sign:"BUCKINGHAM PALACE  CHANGING OF THE GUARD",npc:"💂",out:1,bg:"🏰",w:[["palace","palácio"],["guard","guarda"],["fence","grade"],["crowd","multidão"]],q:"Guarda: “Please stand behind the fence.” O que ele pede?",o:["Ficar atrás da grade","Entrar no palácio","Tirar foto de perto"]},
{l:"Tower Bridge",sign:"TOWER BRIDGE  END OF THE TOUR",npc:"🧑‍🎤",out:1,bg:"🌉",w:[["souvenir","lembrança"],["photo","foto"],["postcard","cartão-postal"],["goodbye","tchau"]],q:"Turista: “Could you take a photo of us, please?” O que ele pede?",o:["Que você tire uma foto deles","Que você compre um cartão-postal","Que você mostre o caminho"]}]},
{n:"Austrália 🇦🇺",sky:"#ffd89b",fases:[
{l:"Chegada",sign:"WELCOME TO SYDNEY",npc:"🧑‍✈️",w:[["welcome","bem-vindo"],["airport","aeroporto"],["shuttle","transfer"],["map","mapa"]],q:"“Excuse me, where is the shuttle bus?” — “It’s outside, next to the exit.” Onde fica?",o:["Do lado de fora, perto da saída","No banheiro","No avião"]},
{l:"Estação de trem",sign:"TRAIN  CITY CENTRE  PLATFORM 3",npc:"🧑‍🔧",w:[["train","trem"],["platform","plataforma"],["ticket machine","máquina de bilhetes"],["left","esquerda"]],q:"“The train to the city is on platform 3.” Em qual plataforma?",o:["Plataforma 3","Plataforma 13","Plataforma 30"]},
{l:"Café na praia",sign:"BEACH CAFÉ  MENU",npc:"🧑‍🍳",w:[["menu","cardápio"],["order","pedido"],["juice","suco"],["bill","conta"]],q:"Garçom: “Can I take your order?” Qual é a melhor resposta?",o:["I’d like a juice, please.","I’m a juice.","Yes, the bill is blue."]}]},
{n:"Nova York 🇺🇸",sky:"#c9b6e8",fases:[
{l:"Táxi",sign:"TAXI  MANHATTAN",npc:"🧑‍✈️",w:[["taxi","táxi"],["driver","motorista"],["street","rua"],["corner","esquina"]],q:"Motorista: “Where to?” Qual é a melhor resposta?",o:["To the Hotel Central, please.","I like taxis.","Two juices."]},
{l:"Hotel",sign:"HOTEL CENTRAL  RECEPTION",npc:"🧑‍💼",w:[["reservation","reserva"],["key","chave"],["floor","andar"],["elevator","elevador"]],q:"“Your room is on the fifth floor. The elevator is on your right.” O que fazer?",o:["Pegar o elevador à direita","Descer a escada à esquerda","Sair do hotel"]},
{l:"Metrô",sign:"SUBWAY  DOWNTOWN",npc:"🧑‍🎤",w:[["subway","metrô"],["station","estação"],["stop","parada"],["downtown","centro"]],q:"“Take the train to the next stop.” O que isso quer dizer?",o:["Ir até a próxima parada","Voltar à estação anterior","Ficar no mesmo lugar"]}]},
{n:"Canadá 🇨🇦",sky:"#bfe3f5",fases:[
{l:"Imigração",sign:"WELCOME TO TORONTO  IMMIGRATION",npc:"👮",w:[["immigration","imigração"],["visa","visto"],["stay","ficar"],["week","semana"]],q:"Oficial: “How long will you stay?” — “Two weeks.” Quanto tempo?",o:["Duas semanas","Dois dias","Dois anos"]},
{l:"CN Tower",sign:"CN TOWER  TORONTO",npc:"🧑‍💼",out:1,bg:"🗼",w:[["tower","torre"],["elevator","elevador"],["top","topo"],["city","cidade"]],q:"“The elevator goes to the top in one minute.” Quanto tempo leva?",o:["Um minuto","Uma hora","Dez minutos"]},
{l:"Café",sign:"COFFEE SHOP  HOT CHOCOLATE",npc:"🧑‍🍳",bg:"☕",w:[["coffee","café"],["hot chocolate","chocolate quente"],["cold","frio"],["thanks","obrigado"]],q:"Atendente: “It’s very cold today! Would you like a hot drink?” Melhor resposta:",o:["Yes, a hot chocolate, please.","No, I’m a cold.","The tower is big."]},
{l:"Cataratas do Niágara",sign:"NIAGARA FALLS  VIEWPOINT",npc:"🧑‍🎤",out:1,bg:"🌊",w:[["waterfall","cachoeira"],["boat","barco"],["raincoat","capa de chuva"],["wet","molhado"]],q:"Guia: “Put on your raincoat. You will get wet!” O que fazer?",o:["Vestir a capa de chuva","Tirar o casaco","Ficar em casa"]}]},
{n:"Filipinas 🇵🇭",sky:"#9fe3d4",fases:[
{l:"Chegada",sign:"WELCOME TO MANILA",npc:"🧑‍✈️",w:[["welcome","bem-vindo"],["arrival","chegada"],["exit","saída"],["bag","bolsa"]],q:"“Welcome to the Philippines! The exit is on your left.” Onde é a saída?",o:["À esquerda","À direita","Atrás de você"]},
{l:"Jeepney",sign:"JEEPNEY  MANILA STREETS",npc:"🧑‍🔧",out:1,bg:"🚌",w:[["jeepney","jipe típico"],["fare","tarifa"],["driver","motorista"],["pay","pagar"]],q:"Motorista: “Pay the fare, please. It is twenty pesos.” O que ele pede?",o:["Pagar a tarifa de 20 pesos","Descer do jeepney","Pegar um táxi"]},
{l:"Mercado",sign:"FRESH MARKET  MANGOES",npc:"🧑‍🍳",out:1,bg:"🥭",w:[["mango","manga"],["fresh","fresco"],["cheap","barato"],["market","mercado"]],q:"Vendedor: “Fresh mangoes! Only fifty pesos.” O que ele diz?",o:["As mangas são frescas e custam 50 pesos","As mangas estão estragadas","As mangas são de graça"]},
{l:"Praia de Palawan",sign:"PALAWAN  ISLAND HOPPING",npc:"🧑‍🎤",out:1,bg:"🏝️",w:[["island","ilha"],["beach","praia"],["sunscreen","protetor solar"],["swim","nadar"]],q:"Guia: “Use sunscreen before you swim.” O que fazer antes de nadar?",o:["Passar protetor solar","Comer manga","Pegar o jeepney"]}]}
];

/* Extras por fase (chave = texto da placa): th = cenário/música, free = pode escolher a ordem, cd = cartão do ponto turístico [nome, inglês, português] */
const EX={
"CHECK-IN  FLIGHT BA249":{th:"air"},
"DEPARTURES  LONDON  BA249  GATE 12  ON TIME":{th:"air"},
"GATE 12  BOARDING NOW":{th:"air"},
"WELCOME TO LONDON  CUSTOMS":{th:"air"},
"LONDON UNDERGROUND  MIND THE GAP":{th:"tube",free:1,cd:["London Underground","The Tube is the metro system of London. It is one of the oldest underground railways in the world.","O Tube é o metrô de Londres e um dos metrôs subterrâneos mais antigos do mundo."]},
"WESTMINSTER  BIG BEN":{th:"city",free:1,cd:["Big Ben","Big Ben is the famous bell inside the clock tower of the Palace of Westminster.","O Big Ben é o famoso sino dentro da torre do relógio do Palácio de Westminster."]},
"LONDON EYE  RIVER THAMES":{th:"river",free:1,cd:["London Eye","A giant wheel next to the River Thames. Visitors ride in glass capsules and see the whole city.","Uma roda-gigante ao lado do rio Tâmisa. Os visitantes andam em cápsulas de vidro e veem a cidade toda."]},
"BUCKINGHAM PALACE  CHANGING OF THE GUARD":{th:"park",free:1,cd:["Buckingham Palace","Buckingham Palace is the official London home of the British monarch. The Changing of the Guard is a famous ceremony.","O Palácio de Buckingham é a residência oficial em Londres do monarca britânico. A Troca da Guarda é uma cerimônia famosa."]},
"TOWER BRIDGE  END OF THE TOUR":{th:"river",free:1,cd:["Tower Bridge","Tower Bridge is a famous bridge over the River Thames. It can open to let tall ships pass.","A Tower Bridge é uma famosa ponte sobre o rio Tâmisa. Ela pode abrir para deixar passar navios altos."]},
"WELCOME TO SYDNEY":{th:"air"},
"TRAIN  CITY CENTRE  PLATFORM 3":{th:"tube",free:1},
"BEACH CAFÉ  MENU":{th:"beach",free:1},
"TAXI  MANHATTAN":{th:"city"},
"HOTEL CENTRAL  RECEPTION":{th:"hotel",free:1},
"SUBWAY  DOWNTOWN":{th:"tube",free:1},
"WELCOME TO TORONTO  IMMIGRATION":{th:"air"},
"CN TOWER  TORONTO":{th:"city",free:1,cd:["CN Tower","The CN Tower is a very tall tower in Toronto. Visitors go to the top to see the city and the lake.","A CN Tower é uma torre muito alta em Toronto. Os visitantes sobem para ver a cidade e o lago."]},
"COFFEE SHOP  HOT CHOCOLATE":{th:"cafe",free:1},
"NIAGARA FALLS  VIEWPOINT":{th:"park",free:1,cd:["Niagara Falls","Niagara Falls are huge waterfalls on the border between Canada and the United States.","As Cataratas do Niágara são enormes quedas-d’água na fronteira entre o Canadá e os Estados Unidos."]},
"WELCOME TO MANILA":{th:"air"},
"JEEPNEY  MANILA STREETS":{th:"city",free:1,cd:["Jeepney","A jeepney is a colorful bus-jeep. It is a very popular way to travel in the Philippines.","O jeepney é um tipo de ônibus-jipe colorido, muito popular para se locomover nas Filipinas."]},
"FRESH MARKET  MANGOES":{th:"market",free:1},
"PALAWAN  ISLAND HOPPING":{th:"beach",free:1,cd:["Palawan","Palawan is an island in the Philippines. It is famous for beautiful beaches and clear water.","Palawan é uma ilha das Filipinas, famosa por praias lindas e água cristalina."]}
};
DEST.push(
{n:"Irlanda 🇮🇪",sky:"#bfe8c8",fases:[
{l:"Chegada",sign:"WELCOME TO DUBLIN  ARRIVALS",npc:"🧑‍✈️",th:"air",w:[["baggage claim","retirada de bagagem"],["belt","esteira"],["wait","esperar"],["green","verde"]],q:"Funcionário: “Your bags are on belt number five.” Onde estão as malas?",o:["Na esteira 5","No portão 5","No táxi 5"]},
{l:"Penhascos de Moher",sign:"CLIFFS OF MOHER  COUNTY CLARE",npc:"🧑‍🎤",out:1,bg:"⛰️",th:"park",free:1,w:[["cliff","penhasco"],["sea","mar"],["wind","vento"],["careful","cuidado"]],q:"Guia: “Be careful! The wind is strong near the cliff.” O que ele avisa?",o:["Cuidado: o vento é forte perto do penhasco","O mar está calmo","O penhasco está fechado"],cd:["Cliffs of Moher","The Cliffs of Moher are huge sea cliffs on the west coast of Ireland. People visit to see the ocean from above.","Os Penhascos de Moher são enormes penhascos no litoral oeste da Irlanda. As pessoas vão ver o oceano lá de cima."]},
{l:"Pub irlandês",sign:"IRISH PUB  STEW AND MUSIC",npc:"🧑‍🍳",bg:"🍀",th:"cafe",free:1,w:[["stew","ensopado"],["live music","música ao vivo"],["table","mesa"],["for two","para dois"]],q:"Garçom: “A table for two?” Qual é a melhor resposta?",o:["Yes, a table for two, please.","No, I’m a table.","The stew is green."]},
{l:"Castelo de Dublin",sign:"DUBLIN CASTLE  HISTORY TOUR",npc:"💂",out:1,bg:"🏰",th:"city",free:1,w:[["castle","castelo"],["history","história"],["guide","guia"],["tour","passeio"]],q:"Guia: “The tour starts at ten o’clock.” Quando começa?",o:["Às dez horas","Às duas horas","Às nove e meia"],cd:["Dublin Castle","Dublin Castle is a historic castle in the center of Dublin. For centuries it was a center of government in Ireland.","O Castelo de Dublin é um castelo histórico no centro da cidade. Por séculos foi um centro de governo na Irlanda."]}]},
{n:"Nova Zelândia 🇳🇿",sky:"#a8e0f0",fases:[
{l:"Chegada",sign:"WELCOME TO AUCKLAND  BIOSECURITY",npc:"👮",th:"air",w:[["declare","declarar"],["food","comida"],["boots","botas"],["clean","limpo"]],q:"Oficial: “Do you have any food or hiking boots to declare?” O que ela pergunta?",o:["Se você tem comida ou botas de trilha para declarar","Se você quer um táxi","Qual é o seu nome"]},
{l:"Milford Sound",sign:"MILFORD SOUND  FIORDLAND",npc:"🧑‍🎤",out:1,bg:"🏔️",th:"park",free:1,w:[["mountain","montanha"],["boat","barco"],["rain","chuva"],["dolphin","golfinho"]],q:"Guia: “Look! A dolphin is next to the boat.” O que ele mostra?",o:["Um golfinho ao lado do barco","Uma montanha atrás do barco","Uma chuva forte"],cd:["Milford Sound","Milford Sound is a beautiful fjord in the South Island of New Zealand, with steep mountains and waterfalls.","Milford Sound é um belo fiorde na Ilha Sul da Nova Zelândia, com montanhas íngremes e cachoeiras."]},
{l:"Fazenda de ovelhas",sign:"SHEEP FARM  WELCOME",npc:"🧑‍🌾",out:1,bg:"🐑",th:"market",free:1,w:[["sheep","ovelha"],["farm","fazenda"],["wool","lã"],["farmer","fazendeiro"]],q:"Fazendeiro: “Sheep give us wool.” O que as ovelhas nos dão?",o:["Lã","Leite de coco","Madeira"]},
{l:"Sky Tower",sign:"SKY TOWER  AUCKLAND",npc:"🧑‍💼",out:1,bg:"🗼",th:"city",free:1,w:[["sky","céu"],["view","vista"],["height","altura"],["brave","corajoso"]],q:"“Are you brave? You can jump from the tower with a safety cable!” O que sugerem?",o:["Pular da torre com cabo de segurança","Descer de elevador","Comprar um bilhete de trem"],cd:["Sky Tower","The Sky Tower is a very tall tower in Auckland. From the top you can see the whole city.","A Sky Tower é uma torre muito alta em Auckland. Do alto, dá para ver a cidade inteira."]}]}
);
DEST.forEach(d=>d.fases.forEach(f=>Object.assign(f,EX[f.sign]||{})));
