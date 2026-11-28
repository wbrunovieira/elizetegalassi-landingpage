export type Faq = { q: string; a: string[] };

/** Conteúdo informativo (Provimento 205/2021). Sem promessa de resultado. */
export const faqs: Faq[] = [
  {
    q: "Alguém da minha família foi preso em flagrante. O que fazer agora?",
    a: [
      "Descubra para qual delegacia a pessoa foi levada e entre em contato com um advogado o quanto antes. A pessoa presa tem direito de permanecer em silêncio, de comunicar a família e de ser assistida por advogado.",
      "Em regra, ela deve ser apresentada a um juiz em até 24 horas, na audiência de custódia. Esse é um momento importante para a defesa, por isso o acompanhamento desde o início faz diferença.",
    ],
  },
  {
    q: "Fui intimado para depor na delegacia. Preciso ir com advogado?",
    a: [
      "Não é obrigatório, mas é recomendável. A lei garante ao advogado o direito de acompanhar o depoimento e de ter acesso aos autos da investigação.",
      "Antes de depor, vale entender em qual condição você foi chamado (testemunha ou investigado) e o que já consta no inquérito. O investigado também tem o direito de permanecer em silêncio.",
    ],
  },
  {
    q: "O que é a audiência de custódia?",
    a: [
      "É a apresentação da pessoa presa a um juiz, em regra em até 24 horas após a prisão. Nela o juiz verifica se a prisão foi legal e se houve algum abuso.",
      "Também é decidido se a pessoa responde em liberdade, com ou sem medidas cautelares (como comparecimento periódico em juízo), ou se a prisão é mantida.",
    ],
  },
  {
    q: "Estou sendo acusado de algo que não fiz. Como devo agir?",
    a: [
      "Evite procurar ou confrontar quem fez a acusação e não comente o caso em redes sociais. Guarde tudo o que possa ajudar a esclarecer os fatos: mensagens, fotos, registros de localização e nomes de possíveis testemunhas.",
      "Procure orientação antes de prestar qualquer depoimento. Cada caso tem detalhes próprios e precisa ser analisado com cuidado.",
    ],
  },
  {
    q: "Quem já cumpre pena pode ter direito a progressão de regime?",
    a: [
      "Sim, a progressão para um regime menos rigoroso é prevista na Lei de Execução Penal. Ela depende do cumprimento de uma fração da pena, que varia conforme o tipo de crime e outros fatores, e do bom comportamento.",
      "Também existem outros direitos na execução, como a remição de pena por trabalho ou estudo e o livramento condicional. Acompanhar os prazos é parte essencial da defesa nessa fase.",
    ],
  },
];
