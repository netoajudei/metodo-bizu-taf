export interface Testimonial {
  name: string;
  corporation: string;
  quote: string;
}

/** Trocar por depoimentos reais quando disponíveis */
export const testimonials: Testimonial[] = [
  {
    name: "Camila R.",
    corporation: "PM-SP",
    quote:
      "Comecei sem conseguir correr 5 minutos. Em 10 semanas fiz o Cooper inteiro e passei com folga. O método funciona de verdade.",
  },
  {
    name: "Juliana M.",
    corporation: "PC-RJ",
    quote:
      "Tinha reprovado duas vezes na barra. Com o treino individual focado na isometria, aguentei 20 segundos no dia da prova. Hoje sou policial civil.",
  },
  {
    name: "Priscila S.",
    corporation: "PM-MG",
    quote:
      "As vídeo aulas e a planilha fizeram toda a diferença. Treinava no meu horário, pelo celular, e cada exercício tinha o passo a passo certinho.",
  },
  {
    name: "Rafael T.",
    corporation: "PM-SP",
    quote:
      "Achava que já treinava certo, mas estava executando tudo errado. O método corrigiu minha técnica e em 8 semanas já estava APTO.",
  },
  {
    name: "Fernanda L.",
    corporation: "PC-SP",
    quote:
      "Comecei sem fazer uma flexão sequer. No dia do TAF, fiz 25. A progressão semana a semana é real.",
  },
  {
    name: "Diego S.",
    corporation: "PM-RJ",
    quote:
      "O treino individual de corrida mudou meu jogo. Saí de 1.800m no Cooper pra 2.600m em 12 semanas. Bizurado e aprovado.",
  },
];
