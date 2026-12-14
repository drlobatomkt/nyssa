/* TEXTOS DO RAIO-X. Para mudar uma frase, edite só o que está entre aspas. */
window.TEXTOS = {
  tipos: {
    pizzaria:     { nome: 'Pizzaria',                 da: 'da sua pizzaria',             sua: 'sua pizzaria' },
    hamburgueria: { nome: 'Hamburgueria',             da: 'da sua hamburgueria',         sua: 'sua hamburgueria' },
    japones:      { nome: 'Sushi / Japonês',          da: 'do seu restaurante japonês',  sua: 'seu restaurante japonês' },
    restaurante:  { nome: 'Restaurante',              da: 'do seu restaurante',          sua: 'seu restaurante' },
    steakhouse:   { nome: 'Steakhouse / Churrascaria',da: 'da sua steakhouse',           sua: 'sua steakhouse' },
    bar:          { nome: 'Bar / Choperia',           da: 'do seu bar',                  sua: 'seu bar' }
  },

  /* Frase extra abaixo da trava, conforme quem cuida do marketing */
  agravante: {
    eu:      'E hoje o marketing que resolveria isso depende do tempo que sobra do seu dia.',
    equipe:  'E quem cuida do marketing provavelmente também cuida de outras três coisas.',
    agencia: 'E você já paga pelo marketing, então a pergunta é o que ele está trazendo de volta.'
  },

  /* A escada. O formulário nunca coloca ninguém no estágio 8: ele é o destino do 7 */
  escada: ['Aparecer', 'Conquistar', 'Encher', 'Delegar', 'Direcionar', 'Expandir', 'Alinhar', 'Liderar'],

  /* n = número do estágio. pontos = o que a conversa vai resolver (só o título aparece na tela). passo = só para quem não se qualifica */
  travas: {
    alugada: {
      n: 2, nome: 'Conquistar',
      como: 'Os pedidos saem, a cozinha trabalha, mas o cliente é do aplicativo. Você não sabe o nome dele nem consegue chamá-lo de volta.',
      trava: 'O cliente não é seu',
      mirella: 'Você faz a comida, embala e entrega. Quem fica com o contato é o aplicativo. Se ele mudar a regra amanhã, com quantos clientes você consegue falar?',
      pontos: ['Como trazer o pedido para o seu canal', 'O que oferecer no pedido direto sem queimar margem', 'Como chamar de volta quem já comprou'],
      passo: 'Coloque em toda embalagem um cartão com o seu WhatsApp e uma vantagem para o próximo pedido direto. Em 30 dias, conte quantos voltaram por ele.',
      caso: 'sartoni',
      porTipo: {
        pizzaria: 'O cliente pede pizza toda semana e, para ele, quem entrega é o aplicativo.',
        hamburgueria: 'Seu hambúrguer disputa a mesma tela com dezenas de outros, e o cupom decide.',
        japones: 'Combinado tem custo alto, e cada cupom sai da sua parte.',
        restaurante: 'O almoço sai em marmita pelo aplicativo, e o salão fica esperando.',
        steakhouse: 'Carne nobre viaja mal, e no aplicativo você vira só mais um preço.',
        bar: 'No aplicativo você vende a porção, e perde a mesa e a rodada.'
      }
    },
    segredo: {
      n: 1, nome: 'Aparecer',
      como: 'Quem prova, elogia. Só que pouca gente prova. A comida está pronta para uma casa cheia, e a cidade ainda não sabe.',
      trava: 'Comida boa, marca invisível',
      mirella: 'Seu problema não está no prato. Pergunte a dez pessoas que moram perto onde comer hoje. Quantas falam o seu nome?',
      pontos: ['Como virar a primeira opção da sua região', 'Qual prato deve ser a cara da casa', 'Onde as pessoas perto de você procuram e não te encontram'],
      passo: 'Escolha um único prato para ser a cara da casa. Por 30 dias, ele abre o cardápio, o Instagram e a conversa no salão.',
      caso: 'barao',
      porTipo: {
        pizzaria: 'Sua massa é melhor que a da rede, mas é a rede que vem à cabeça.',
        hamburgueria: 'Toda semana abre uma hamburgueria nova, e é dela que estão falando.',
        japones: 'Quem não conhece a casa fica na dúvida sobre o peixe e pede onde já confia.',
        restaurante: 'Quem trabalha na rua ao lado almoça em outro lugar e nem sabe que você existe.',
        steakhouse: 'As pessoas acham que é caro antes de ver o cardápio.',
        bar: 'O grupo decide o bar no WhatsApp, e o seu nome não entra na conversa.'
      }
    },
    refem: {
      n: 3, nome: 'Encher',
      como: 'Sexta e sábado lotam. No resto da semana, a equipe espera cliente, e o aluguel é o mesmo todos os dias.',
      trava: 'Dois dias pagam a conta de sete',
      mirella: 'Desconto na terça não resolve terça. O que enche dia fraco é motivo fixo para sair de casa, repetido até virar hábito. Que motivo a sua terça tem hoje?',
      pontos: ['Qual dia fraco atacar primeiro', 'Que motivo tira o seu público de casa nesse dia', 'Como avisar antes, e não em cima da hora'],
      passo: 'Escolha só um dia fraco e dê um nome a ele. Repita o mesmo motivo por oito semanas e avise sempre dois dias antes.',
      caso: 'sartoni',
      porTipo: {
        pizzaria: 'Sábado falta forno. Na terça, o forno fica aceso esperando.',
        hamburgueria: 'Sexta tem fila. Segunda tem chapa parada.',
        japones: 'O peixe comprado para a semana não espera o sábado.',
        restaurante: 'Domingo tem espera. Na terça à noite, sobra garçom.',
        steakhouse: 'Corte nobre parado na câmara de segunda a quinta é dinheiro parado.',
        bar: 'Sexta falta mesa. Na quarta, o chope roda devagar.'
      }
    },
    dono: {
      n: 4, nome: 'Delegar',
      como: 'A casa anda bem porque você está nela. Compra, escala, cliente e, quando sobra tempo, o post do dia.',
      trava: 'O marketing depende da sua folga',
      mirella: 'Você posta quando dá, e quase nunca dá. Se você ficar duas semanas sem tocar no celular, quem lembra a cidade de que a sua casa existe?',
      pontos: ['O que só você pode fazer e o que sai das suas mãos', 'Que rotina mantém a casa aparecendo sem você', 'Como aprovar sem acompanhar cada passo'],
      passo: 'Reserve uma hora fixa por semana, fora do pico, para gravar tudo de uma vez. Uma hora marcada rende mais que sete tentativas.',
      caso: 'estacao', semAgravante: true,
      porTipo: {
        pizzaria: 'Você confere a massa, o motoboy e ainda responde o Instagram.',
        hamburgueria: 'Você cuida da chapa, do fornecedor e do vídeo do dia.',
        japones: 'Você confere o peixe de manhã e tenta postar à noite.',
        restaurante: 'Você abre, fecha, cobre falta e ainda pensa na promoção.',
        steakhouse: 'Você garante o ponto da carne, e ninguém garante a divulgação.',
        bar: 'Você fecha de madrugada e acorda devendo o post.'
      }
    },
    aposta: {
      n: 5, nome: 'Direcionar',
      como: 'Tem post, tem vídeo, tem gente cuidando. O que não tem é resposta quando você pergunta o que aquilo trouxe.',
      trava: 'Muito post, nenhuma direção',
      mirella: 'Abra o seu último post e responda: ele foi feito para encher qual dia, com qual público? Se ninguém sabe dizer, foi aposta.',
      pontos: ['O que cada post precisa vender, e para quem', 'Quais números mostram o que trouxe cliente', 'O que parar de fazer já'],
      passo: 'Antes do próximo post, escreva em uma linha: qual dia ele enche e quem ele chama. Se não souber, não poste.',
      caso: 'estacao', semAgravante: true,
      porTipo: {
        pizzaria: 'Foto de queijo puxando todo mundo tem. O que a sua vende?',
        hamburgueria: 'Vídeo de burger pingando dá curtida. Quantos viraram pedido?',
        japones: 'O prato é lindo na foto, mas a foto não diz por que ir hoje.',
        restaurante: 'Foto do prato do dia, todo dia, para as mesmas pessoas.',
        steakhouse: 'Vídeo de carne na brasa todo concorrente faz igual.',
        bar: 'Agenda da semana postada, e ninguém sabe quem veio por causa dela.'
      }
    },
    unidade: {
      n: 7, nome: 'Alinhar',
      como: 'Uma unidade voa, a outra puxa para baixo. A marca, o cardápio e a campanha são iguais, mas o público não é.',
      trava: 'Mesma receita para públicos diferentes',
      mirella: 'O que enche uma casa pode esvaziar a outra. No Sartoni, trocar o estilo da música ao vivo ajudou a virar uma unidade que estava perto de fechar. O que a sua segunda casa está pedindo que você ainda não ouviu?',
      pontos: ['Quem é o público de cada unidade', 'O que muda em cada casa e o que é da marca', 'Qual ação testar primeiro na unidade mais fraca'],
      passo: 'Passe uma noite na unidade mais fraca e pergunte a dez clientes por que vieram e o que falta. Compare com a unidade que vai bem.',
      caso: 'sartoni',
      porTipo: {
        pizzaria: 'Um bairro quer rodízio, o outro quer delivery, e a campanha é a mesma.',
        hamburgueria: 'Uma loja vive de jovem à noite, a outra de família, e o post é igual.',
        japones: 'Uma casa vende rodízio, a outra vende à la carte, com a mesma comunicação.',
        restaurante: 'Uma casa vive do almoço de escritório, a outra da família no domingo.',
        steakhouse: 'Um público quer experiência, o outro quer promoção.',
        bar: 'A música que enche uma casa afasta o público da outra.'
      }
    },
    teto: {
      n: 6, nome: 'Expandir',
      como: 'A casa enche quase todo dia. Para faturar mais, só sobra vender melhor para quem já vem ou abrir outra porta.',
      trava: 'Casa cheia sem próximo passo',
      mirella: 'Lotar é ótimo, e também é um limite. Hoje, quanto do seu crescimento depende de caber mais gente no mesmo salão?',
      pontos: ['Quais pratos vender mais para quem já vem', 'Em quais horários ainda cabe crescer', 'O que a marca precisa ter antes de abrir outra porta'],
      passo: 'Liste os três itens que mais deixam lucro e faça a equipe oferecer um deles em toda mesa durante 30 dias.',
      caso: 'estacao',
      porTipo: {
        pizzaria: 'O forno já está no limite na hora do pico.',
        hamburgueria: 'A chapa não faz mais do que já faz na sexta à noite.',
        japones: 'O balcão tem um número fixo de lugares e de mãos.',
        restaurante: 'No almoço, a mesa só gira até certo ponto.',
        steakhouse: 'Mesa de carne demora, e a casa já está cheia.',
        bar: 'Casa lotada, fila na porta e o mesmo ticket de sempre.'
      }
    }
  },

  /* Números iguais aos da página de captura que já está pronta */
  casos: {
    barao:   { num: 'R$ 73 → 165 mil', nome: 'Barão Pizzaria · Juiz de Fora', txt: 'Faturamento mensal estimado. A casa passou de 12 para 30 mesas depois do reposicionamento.' },
    sartoni: { num: '4 unidades',      nome: 'Sartoni Steakhouse · MG e ES',  txt: 'A Nyssa cuida de conteúdo, campanhas e produção de imagem em todas as praças.' },
    estacao: { num: '2 → 5 unidades',  nome: 'Estação Fogo Baixo · MG',       txt: 'Estratégia integrada online e offline com a Nyssa desde 2022.' }
  }
};
